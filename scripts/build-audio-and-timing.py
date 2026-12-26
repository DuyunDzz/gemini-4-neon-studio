#!/usr/bin/env python3
"""
Studio Audio & Dynamic Timing Pipeline for Gemini 4 Neon Keynote.
1. Generates 8 keynote voiceover clips via edge-tts (with retry + voice fallback + gTTS fallback).
2. Measures real audio duration of every scene via ffprobe.
3. Computes exact TransitionSeries frame math and writes src/timing.json.
4. Synthesizes studio-grade stereo ambient electronic BGM + frame-accurate SFX track.
5. Mixes voiceover + SFX + sidechain-ducked BGM and masters with 2-pass EBU R128 loudnorm (-14 LUFS / -1 dBTP).
"""

import argparse
import asyncio
import json
import math
import re
import subprocess
import wave
from pathlib import Path
import numpy as np

FPS = 60
TRANSITION_FRAMES = 20
SAMPLE_RATE = 48000

VOICES = [
    ("en-US-AndrewMultilingualNeural", "-2%", "-2Hz"),
    ("en-US-ChristopherNeural", "-2%", "-1Hz"),
    ("en-US-GuyNeural", "-2%", "-1Hz"),
]

SCENES = [
    {
        "id": "scene-01",
        "lead_sec": 0.45,
        "tail_sec": 0.70,
        "min_sec": 6.0,
        "script": "Frontier intelligence used to force a trade-off. Deep reasoning, or real-time speed. Meet Gemini 4 Neon.",
        "sfx_hits": [0.15, 2.8, 4.6],
    },
    {
        "id": "scene-02",
        "lead_sec": 0.35,
        "tail_sec": 0.65,
        "min_sec": 6.2,
        "script": "Positioned right between Hydrogen and Carbon, Gemini 4 Neon brings frontier-level intelligence to complex, high-frequency workflows.",
        "sfx_hits": [0.55, 1.85],
    },
    {
        "id": "scene-03",
        "lead_sec": 0.35,
        "tail_sec": 0.70,
        "min_sec": 7.5,
        "script": "One million unified tokens shared across input, thinking, and output. With background long decode up to one million tokens, and ninety-five point two percent on GraphWalks.",
        "sfx_hits": [0.45, 2.4, 5.2],
    },
    {
        "id": "scene-04",
        "lead_sec": 0.35,
        "tail_sec": 0.65,
        "min_sec": 6.8,
        "script": "Dial in the exact reasoning depth you need, from low to extra high. Delivering one hundred twenty-seven tokens per second, without sacrificing depth.",
        "sfx_hits": [0.5, 1.4, 2.3, 3.2, 4.4],
    },
    {
        "id": "scene-05",
        "lead_sec": 0.35,
        "tail_sec": 0.70,
        "min_sec": 7.0,
        "script": "Engineered for real-world software engineering and long-running agents. Reaching thirty-nine percent on SWE-sweep, and sixty-five point four percent on CursorBench.",
        "sfx_hits": [0.5, 1.8, 3.4, 4.8],
    },
    {
        "id": "scene-06",
        "lead_sec": 0.35,
        "tail_sec": 0.70,
        "min_sec": 7.4,
        "script": "Number one on the Artificial Analysis Index at sixty-one. Eighty-four percent on RiemannBench math, eighty-nine percent on video understanding, and ninety point five percent in cybersecurity.",
        "sfx_hits": [0.45, 1.4, 2.8, 4.2, 5.6],
    },
    {
        "id": "scene-07",
        "lead_sec": 0.35,
        "tail_sec": 0.65,
        "min_sec": 6.5,
        "script": "Three dollars per million input tokens, fifteen for output, and ninety-five percent off automatic context caching. Flat pricing across the entire one million token window.",
        "sfx_hits": [0.45, 2.5, 4.5],
    },
    {
        "id": "scene-08",
        "lead_sec": 0.40,
        "tail_sec": 1.80,
        "min_sec": 6.8,
        "script": "Available now in Google AI Studio, the Gemini API, Antigravity, and the Gemini app. Gemini 4 Neon. Build at the speed of thought.",
        "sfx_hits": [0.45, 3.4],
    },
]


def run(cmd: list[str], capture: bool = False) -> subprocess.CompletedProcess:
    return subprocess.run(
        cmd,
        check=True,
        text=True,
        stdout=subprocess.PIPE if capture else None,
        stderr=subprocess.PIPE if capture else None,
    )


def probe_duration(path: Path) -> float:
    out = run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture=True,
    ).stdout.strip()
    return float(out)


def write_wav_stereo(path: Path, left: np.ndarray, right: np.ndarray) -> None:
    n = min(len(left), len(right))
    stereo = np.stack([left[:n], right[:n]], axis=1)
    stereo = np.clip(stereo, -0.98, 0.98)
    pcm = (stereo * 32767.0).astype(np.int16)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SAMPLE_RATE)
        wf.writeframes(pcm.tobytes())


async def generate_single_scene_tts(scene: dict, out_mp3: Path) -> None:
    import edge_tts

    for attempt in range(4):
        voice, rate, pitch = VOICES[min(attempt, len(VOICES) - 1)]
        try:
            communicate = edge_tts.Communicate(
                text=scene["script"],
                voice=voice,
                rate=rate,
                pitch=pitch,
            )
            await communicate.save(str(out_mp3))
            if out_mp3.exists() and out_mp3.stat().st_size > 1000:
                print(f"[TTS] Generated {out_mp3.name} via edge-tts ({voice})")
                return
        except Exception as exc:
            wait_s = 1.5 * (attempt + 1)
            print(f"[TTS] Retry {attempt + 1} for {scene['id']} ({voice}) after error: {exc}; sleeping {wait_s:.1f}s")
            await asyncio.sleep(wait_s)

    # Reliable fallback to gTTS if edge-tts rate-limits runner IP
    from gtts import gTTS

    print(f"[TTS] Falling back to gTTS for {scene['id']}")
    tts = gTTS(text=scene["script"], lang="en", tld="com", slow=False)
    tts.save(str(out_mp3))


async def generate_tts_all(audio_dir: Path) -> None:
    for idx, scene in enumerate(SCENES):
        out_mp3 = audio_dir / f"{scene['id']}.mp3"
        await generate_single_scene_tts(scene, out_mp3)
        if idx < len(SCENES) - 1:
            await asyncio.sleep(1.2)


def generate_tts_dummy(audio_dir: Path) -> None:
    for scene in SCENES:
        words = len(scene["script"].split())
        dur = max(4.2, words / 2.6)
        t = np.linspace(0, dur, int(dur * SAMPLE_RATE), endpoint=False)
        sig = 0.08 * np.sin(2 * np.pi * 190 * t) * (0.5 + 0.5 * np.sin(2 * np.pi * 3.5 * t))
        wav_path = audio_dir / f"{scene['id']}.wav"
        write_wav_stereo(wav_path, sig, sig)
        mp3_path = audio_dir / f"{scene['id']}.mp3"
        run(["ffmpeg", "-y", "-v", "error", "-i", str(wav_path), "-b:a", "192k", str(mp3_path)])
        wav_path.unlink()


def synth_bgm(total_sec: float, out_wav: Path) -> None:
    n_samples = int(math.ceil((total_sec + 1.0) * SAMPLE_RATE))
    t = np.arange(n_samples, dtype=np.float64) / SAMPLE_RATE

    bpm = 116.0
    beat_sec = 60.0 / bpm
    bar_sec = beat_sec * 4.0

    chords = [
        [146.83, 220.00, 261.63, 329.63, 349.23],
        [116.54, 174.61, 220.00, 293.66, 349.23],
        [174.61, 220.00, 261.63, 329.63, 392.00],
        [130.81, 174.61, 196.00, 261.63, 293.66],
    ]
    bass_notes = [73.42, 58.27, 87.31, 65.41]

    left = np.zeros(n_samples, dtype=np.float64)
    right = np.zeros(n_samples, dtype=np.float64)

    n_bars = int(math.ceil(total_sec / bar_sec)) + 1
    for bar_idx in range(n_bars):
        c_idx = bar_idx % len(chords)
        start_s = bar_idx * bar_sec
        end_s = min(total_sec + 0.5, (bar_idx + 1) * bar_sec)
        s0 = int(start_s * SAMPLE_RATE)
        s1 = int(end_s * SAMPLE_RATE)
        if s0 >= n_samples or s1 <= s0:
            continue

        seg_t = t[s0:s1] - start_s
        seg_len = s1 - s0

        env = np.ones(seg_len, dtype=np.float64)
        fade_n = min(int(0.18 * SAMPLE_RATE), seg_len // 3)
        if fade_n > 0:
            env[:fade_n] = np.sin(np.linspace(0, np.pi / 2, fade_n)) ** 2
            env[-fade_n:] = np.cos(np.linspace(0, np.pi / 2, fade_n)) ** 2

        pad_l = np.zeros(seg_len, dtype=np.float64)
        pad_r = np.zeros(seg_len, dtype=np.float64)
        for j, freq in enumerate(chords[c_idx]):
            detune = 1.0 + (0.0022 if j % 2 == 0 else -0.0022)
            lfo = 1.0 + 0.0012 * np.sin(2 * np.pi * (0.25 + j * 0.07) * seg_t)
            w1 = np.sin(2 * np.pi * freq * lfo * seg_t)
            w2 = 0.22 * np.sin(2 * np.pi * freq * 2.0 * detune * seg_t + j)
            pan = 0.35 + 0.30 * (j / max(1, len(chords[c_idx]) - 1))
            pad_l += (w1 + w2) * (1.0 - pan)
            pad_r += (w1 + w2) * pan

        left[s0:s1] += pad_l * env * 0.065
        right[s0:s1] += pad_r * env * 0.065

        b_freq = bass_notes[c_idx]
        eighth_phase = (seg_t / (beat_sec / 2.0)) % 1.0
        pulse_env = np.exp(-eighth_phase * 4.2) * (0.55 + 0.45 * np.sin(2 * np.pi * seg_t / (beat_sec * 2.0)) ** 2)
        sub = (np.sin(2 * np.pi * b_freq * seg_t) + 0.25 * np.sin(2 * np.pi * b_freq * 2.0 * seg_t)) * pulse_env
        left[s0:s1] += sub * env * 0.14
        right[s0:s1] += sub * env * 0.14

        arp_freqs = [f * 2.0 for f in chords[c_idx][:4]]
        step_sec = beat_sec / 2.0
        n_steps = int(math.ceil((end_s - start_s) / step_sec))
        for st in range(n_steps):
            a0 = s0 + int(st * step_sec * SAMPLE_RATE)
            a1 = min(s1, a0 + int(0.32 * SAMPLE_RATE))
            if a1 <= a0:
                continue
            at = np.arange(a1 - a0, dtype=np.float64) / SAMPLE_RATE
            af = arp_freqs[(st + bar_idx) % len(arp_freqs)]
            a_env = np.exp(-at * 11.0) * (1.0 - np.exp(-at * 220.0))
            bell = (np.sin(2 * np.pi * af * at) + 0.18 * np.sin(2 * np.pi * af * 3.0 * at)) * a_env
            pan_a = 0.25 if st % 2 == 0 else 0.75
            left[a0:a1] += bell * (1.0 - pan_a) * 0.032
            right[a0:a1] += bell * pan_a * 0.032

    arc = 0.78 + 0.22 * np.sin(np.clip(t / max(1.0, total_sec), 0.0, 1.0) * np.pi)
    fade_in = np.clip(t / 1.2, 0.0, 1.0) ** 1.5
    fade_out = np.clip((total_sec - t) / 2.4, 0.0, 1.0) ** 1.5
    env_all = arc * fade_in * fade_out

    write_wav_stereo(out_wav, left * env_all, right * env_all)


def add_sfx(buf_l: np.ndarray, buf_r: np.ndarray, start_sec: float, sig_l: np.ndarray, sig_r: np.ndarray, gain: float) -> None:
    s0 = int(round(start_sec * SAMPLE_RATE))
    if s0 < 0:
        sig_l = sig_l[-s0:]
        sig_r = sig_r[-s0:]
        s0 = 0
    s1 = min(len(buf_l), s0 + len(sig_l))
    if s1 <= s0:
        return
    n = s1 - s0
    buf_l[s0:s1] += sig_l[:n] * gain
    buf_r[s0:s1] += sig_r[:n] * gain


def make_whoosh(rng: np.random.Generator, dur: float = 0.42) -> tuple[np.ndarray, np.ndarray]:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0, dur, n, endpoint=False)
    noise = rng.standard_normal(n)
    kernel = np.hanning(45)
    kernel /= kernel.sum()
    filtered = np.convolve(noise, kernel, mode="same")
    env = np.sin(np.pi * (t / dur)) ** 1.8
    sweep = np.sin(2 * np.pi * (120 + 480 * (t / dur) ** 2) * t) * 0.25
    sig = (filtered * 1.4 + sweep) * env
    return sig * 0.9, sig * 1.0


def make_sub_impact(dur: float = 0.65) -> tuple[np.ndarray, np.ndarray]:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0, dur, n, endpoint=False)
    freq = 92.0 * np.exp(-t * 4.5) + 38.0
    phase = 2 * np.pi * np.cumsum(freq) / SAMPLE_RATE
    env = np.exp(-t * 5.2) * (1.0 - np.exp(-t * 350.0))
    sig = np.sin(phase) * env
    return sig, sig


def make_glass_ping(freq: float = 1174.66, dur: float = 0.36) -> tuple[np.ndarray, np.ndarray]:
    n = int(dur * SAMPLE_RATE)
    t = np.linspace(0, dur, n, endpoint=False)
    env = np.exp(-t * 10.5) * (1.0 - np.exp(-t * 400.0))
    s1 = np.sin(2 * np.pi * freq * t)
    s2 = 0.30 * np.sin(2 * np.pi * freq * 2.003 * t)
    sig = (s1 + s2) * env
    return sig * 0.85, sig * 1.0


def synth_sfx_track(timing_scenes: dict, total_sec: float, out_wav: Path) -> None:
    n_samples = int(math.ceil((total_sec + 1.0) * SAMPLE_RATE))
    buf_l = np.zeros(n_samples, dtype=np.float64)
    buf_r = np.zeros(n_samples, dtype=np.float64)
    rng = np.random.default_rng(42)

    whoosh_l, whoosh_r = make_whoosh(rng)
    impact_l, impact_r = make_sub_impact()
    ping_freqs = [880.0, 1046.5, 1174.66, 1318.51, 1567.98]

    for idx, scene in enumerate(SCENES):
        st_frame = timing_scenes[scene["id"]]["startFrame"]
        st_sec = st_frame / FPS

        if idx > 0:
            add_sfx(buf_l, buf_r, max(0.0, st_sec - 0.14), whoosh_l, whoosh_r, 0.24)
            add_sfx(buf_l, buf_r, st_sec, impact_l, impact_r, 0.28)
        else:
            add_sfx(buf_l, buf_r, 0.08, impact_l, impact_r, 0.26)

        for h_i, offset_sec in enumerate(scene["sfx_hits"]):
            pl, pr = make_glass_ping(ping_freqs[(idx + h_i) % len(ping_freqs)])
            add_sfx(buf_l, buf_r, st_sec + offset_sec, pl, pr, 0.11)

    write_wav_stereo(out_wav, buf_l, buf_r)


def mix_and_master(audio_dir: Path, timing_scenes: dict, total_sec: float, out_m4a: Path) -> None:
    bgm_wav = audio_dir / "bgm.wav"
    sfx_wav = audio_dir / "sfx_track.wav"
    voice_wav = audio_dir / "voice_track.wav"
    raw_mix = audio_dir / "raw_mix.wav"
    master_wav = audio_dir / "master_14lufs.wav"

    synth_bgm(total_sec, bgm_wav)
    synth_sfx_track(timing_scenes, total_sec, sfx_wav)

    inputs = []
    filter_parts = []
    labels = []
    for i, scene in enumerate(SCENES):
        sid = scene["id"]
        mp3 = audio_dir / f"{sid}.mp3"
        inputs.extend(["-i", str(mp3)])
        start_ms = int(round(((timing_scenes[sid]["startFrame"] + timing_scenes[sid]["leadFrames"]) / FPS) * 1000.0))
        lbl = f"v{i}"
        filter_parts.append(
            f"[{i}:a]aformat=sample_rates={SAMPLE_RATE}:channel_layouts=stereo,"
            f"highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=1.5,"
            f"adelay={start_ms}|{start_ms}[{lbl}]"
        )
        labels.append(f"[{lbl}]")

    voice_fc = ";".join(filter_parts) + f";{''.join(labels)}amix=inputs={len(SCENES)}:duration=longest:normalize=0,apad=whole_dur={total_sec:.3f},atrim=0:{total_sec:.3f}[vout]"
    run(
        ["ffmpeg", "-y", "-v", "error"]
        + inputs
        + ["-filter_complex", voice_fc, "-map", "[vout]", "-c:a", "pcm_s16le", str(voice_wav)]
    )

    mix_fc = (
        f"[0:a]volume=1.15[vo];"
        f"[vo]asplit=2[vo_main][vo_sc];"
        f"[1:a]atrim=0:{total_sec:.3f},volume=0.34[bgm_lvl];"
        f"[bgm_lvl][vo_sc]sidechaincompress=threshold=0.018:ratio=5.5:attack=25:release=380:makeup=1[bgm_ducked];"
        f"[2:a]atrim=0:{total_sec:.3f},volume=0.85[sfx_lvl];"
        f"[vo_main][bgm_ducked][sfx_lvl]amix=inputs=3:duration=first:normalize=0,alimiter=limit=0.95[mix]"
    )
    run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(voice_wav),
            "-i",
            str(bgm_wav),
            "-i",
            str(sfx_wav),
            "-filter_complex",
            mix_fc,
            "-map",
            "[mix]",
            "-c:a",
            "pcm_s16le",
            str(raw_mix),
        ]
    )

    p1 = subprocess.run(
        [
            "ffmpeg",
            "-i",
            str(raw_mix),
            "-af",
            "loudnorm=I=-14:TP=-1:LRA=11:print_format=json",
            "-f",
            "null",
            "-",
        ],
        check=True,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    if not m:
        raise RuntimeError("Failed to parse loudnorm pass 1 JSON")
    stats = json.loads(m.group(0))
    print(f"[Audio] Pass 1 measured: I={stats['input_i']} LUFS, TP={stats['input_tp']} dBTP")

    ln_filter = (
        f"loudnorm=I=-14:TP=-1:LRA=11:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true:print_format=summary"
    )
    run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(raw_mix),
            "-af",
            ln_filter,
            "-ar",
            str(SAMPLE_RATE),
            "-ac",
            "2",
            "-c:a",
            "pcm_s16le",
            str(master_wav),
        ]
    )

    run(
        [
            "ffmpeg",
            "-y",
            "-v",
            "error",
            "-i",
            str(master_wav),
            "-c:a",
            "aac",
            "-b:a",
            "256k",
            "-movflags",
            "+faststart",
            str(out_m4a),
        ]
    )

    check = subprocess.run(
        ["ffmpeg", "-i", str(out_m4a), "-af", "ebur128=peak=true", "-f", "null", "-"],
        check=True,
        text=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
    )
    for line in check.stderr.splitlines():
        if "I:" in line or "Peak:" in line:
            print(f"[Audio QA] {line.strip()}")


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--dry-run-local", action="store_true")
    args = parser.parse_args()

    root = Path(__file__).resolve().parent.parent
    audio_dir = root / "public" / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    if args.dry_run_local:
        generate_tts_dummy(audio_dir)
    else:
        print("[Pipeline] Generating keynote voiceover with retry & fallback...")
        asyncio.run(generate_tts_all(audio_dir))

    timing_scenes = {}
    cursor = 0
    for idx, scene in enumerate(SCENES):
        sid = scene["id"]
        mp3_path = audio_dir / f"{sid}.mp3"
        audio_sec = probe_duration(mp3_path)
        lead_frames = int(round(scene["lead_sec"] * FPS))
        tail_frames = int(round(scene["tail_sec"] * FPS))
        raw_frames = lead_frames + math.ceil(audio_sec * FPS) + tail_frames
        if idx < len(SCENES) - 1:
            raw_frames += TRANSITION_FRAMES
        dur_frames = max(int(round(scene["min_sec"] * FPS)), raw_frames)
        if dur_frames % 2 != 0:
            dur_frames += 1

        start_frame = cursor
        timing_scenes[sid] = {
            "index": idx,
            "audioDurationSec": round(audio_sec, 3),
            "leadFrames": lead_frames,
            "durationInFrames": dur_frames,
            "startFrame": start_frame,
        }
        if idx < len(SCENES) - 1:
            cursor += dur_frames - TRANSITION_FRAMES
        else:
            cursor += dur_frames

    total_frames = cursor
    total_sec = total_frames / FPS
    manifest = {
        "fps": FPS,
        "transitionFrames": TRANSITION_FRAMES,
        "totalFrames": total_frames,
        "totalDurationSec": round(total_sec, 3),
        "scenes": timing_scenes,
    }
    timing_path = root / "src" / "timing.json"
    timing_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"[Timing] Wrote {timing_path} -> totalFrames={total_frames} ({total_sec:.2f}s @ {FPS}fps)")

    out_m4a = audio_dir / "master_audio.m4a"
    mix_and_master(audio_dir, timing_scenes, total_sec, out_m4a)
    print(f"[Pipeline] Master audio ready: {out_m4a} ({probe_duration(out_m4a):.2f}s)")


if __name__ == "__main__":
    main()
