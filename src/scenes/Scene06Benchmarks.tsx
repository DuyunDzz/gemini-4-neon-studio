import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { StudioCanvas, KickerBadge, GlassCard } from "../components/StudioLayers";
import { AnimatedCounter, Entrance, WordReveal } from "../components/MotionPrimitives";

const METRICS = [
  {
    kicker: "OVERALL INTELLIGENCE",
    title: "AA Index v5.0.1",
    value: 61,
    decimals: 0,
    suffix: "",
    pct: 0.92,
    note: "#1 · Ahead of Opus 5.5 (59) & GPT-6.2 Sol (57)",
    isHero: true,
  },
  {
    kicker: "FRONTIER MATH",
    title: "RiemannBench",
    value: 84.0,
    decimals: 1,
    suffix: "%",
    pct: 0.84,
    note: "Leads Claude Opus 5.5 & GPT-6.2 Sol (80.0%)",
    isHero: false,
  },
  {
    kicker: "MULTIMODAL VIDEO",
    title: "LVBench",
    value: 89.0,
    decimals: 1,
    suffix: "%",
    pct: 0.89,
    note: "Native video, audio, PDF & Office understanding",
    isHero: false,
  },
  {
    kicker: "CYBER DEFENSE",
    title: "SEC-bench Pro",
    value: 90.5,
    decimals: 1,
    suffix: "%",
    pct: 0.905,
    note: "Vulnerability finding, validation & safe patching",
    isHero: false,
  },
];

export const Scene06Benchmarks: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <StudioCanvas accentPosition="bottom-left" cameraZoom={[1.03, 1.0]}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <KickerBadge label="FRONTIER BENCHMARKS" sublabel="REASONING · MATH · MULTIMODAL · SECURITY" delay={4} />
          <div style={{ marginTop: 18 }}>
            <WordReveal
              text="Frontier across every domain."
              highlightWord="every"
              delay={10}
              stagger={4}
              fontSize={72}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 26 }}>
          {METRICS.map((m, idx) => {
            const delay = 26 + idx * 8;
            const ringP = interpolate(frame - (delay + 12), [0, 52], [0, 1], {
              easing: theme.ease.outExpo,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            const radius = 72;
            const circumference = 2 * Math.PI * radius;
            const dashOffset = circumference * (1 - m.pct * ringP);

            return (
              <Entrance key={m.title} delay={delay} distance={34} preset="smooth">
                <GlassCard
                  isHero={m.isHero}
                  style={{
                    padding: "28px 26px",
                    height: 446,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: theme.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: m.isHero ? theme.colors.hero : theme.colors.textMuted,
                      }}
                    >
                      {m.kicker}
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: theme.fonts.display,
                        fontSize: 28,
                        fontWeight: 700,
                        color: theme.colors.text,
                      }}
                    >
                      {m.title}
                    </div>
                  </div>

                  <div
                    style={{
                      position: "relative",
                      width: 180,
                      height: 180,
                      margin: "4px auto",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="180" height="180" viewBox="0 0 180 180" style={{ transform: "rotate(-90deg)" }}>
                      <circle
                        cx="90"
                        cy="90"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="10"
                      />
                      <circle
                        cx="90"
                        cy="90"
                        r={radius}
                        fill="none"
                        stroke={m.isHero ? theme.colors.hero : theme.colors.violet}
                        strokeWidth="10"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                      />
                    </svg>
                    <div
                      style={{
                        position: "absolute",
                        fontFamily: theme.fonts.mono,
                        fontSize: m.suffix ? 31 : 46,
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        color: m.isHero ? theme.colors.hero : theme.colors.text,
                      }}
                    >
                      <AnimatedCounter
                        target={m.value}
                        delay={delay + 10}
                        durationFrames={50}
                        decimals={m.decimals}
                        suffix={m.suffix}
                      />
                    </div>
                  </div>

                  <div style={{ fontSize: 17, lineHeight: 1.4, color: theme.colors.textSecondary }}>
                    {m.note}
                  </div>
                </GlassCard>
              </Entrance>
            );
          })}
        </div>

        <Entrance delay={72} distance={18}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "18px 28px",
              borderRadius: 16,
              background: "rgba(255,255,255,0.03)",
              border: `1px solid ${theme.colors.border}`,
              fontFamily: theme.fonts.mono,
              fontSize: 16,
              color: theme.colors.textSecondary,
            }}
          >
            <span>
              HLE-Diamond <strong style={{ color: theme.colors.text }}>71.3%</strong>
            </span>
            <span style={{ color: theme.colors.textMuted }}>·</span>
            <span>
              Vals Index v2.2 <strong style={{ color: theme.colors.text }}>70.9%</strong>
            </span>
            <span style={{ color: theme.colors.textMuted }}>·</span>
            <span>
              Agents&apos; Last Exam v1.1 <strong style={{ color: theme.colors.text }}>75.8%</strong>
            </span>
            <span style={{ color: theme.colors.textMuted }}>·</span>
            <span>
              Terminal-Bench Science <strong style={{ color: theme.colors.text }}>70.5%</strong>
            </span>
          </div>
        </Entrance>
      </div>
    </StudioCanvas>
  );
};
