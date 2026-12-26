import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { StudioCanvas } from "../components/StudioLayers";
import { Entrance, GeminiPrismMark, WordReveal } from "../components/MotionPrimitives";

const PLATFORMS = [
  "Google AI Studio",
  "Gemini API",
  "Google Antigravity",
  "Gemini App (Pro & Ultra)",
];

export const Scene08Finale: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 30), Math.max(1, durationInFrames - 2)],
    [0, 1],
    {
      easing: theme.ease.inCubic,
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  return (
    <StudioCanvas accentPosition="center" cameraZoom={[1.03, 1.0]} disableExit>
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 16, marginBottom: 42 }}>
          {PLATFORMS.map((name, i) => (
            <Entrance key={name} delay={8 + i * 6} distance={20} preset="snappy">
              <div
                style={{
                  padding: "11px 22px",
                  borderRadius: 999,
                  background: "rgba(255, 255, 255, 0.045)",
                  border: `1px solid ${theme.colors.borderHighlight}`,
                  fontFamily: theme.fonts.mono,
                  fontSize: 16,
                  fontWeight: 600,
                  color: theme.colors.textSecondary,
                }}
              >
                {name}
              </div>
            </Entrance>
          ))}
        </div>

        <div style={{ marginBottom: 30 }}>
          <GeminiPrismMark size={196} delay={20} />
        </div>

        <WordReveal
          text="Gemini 4 Neon"
          highlightWord="Neon"
          delay={36}
          stagger={6}
          fontSize={106}
          align="center"
        />

        <Entrance delay={68} distance={24} preset="smooth" style={{ marginTop: 22 }}>
          <div
            style={{
              fontFamily: theme.fonts.body,
              fontSize: 34,
              fontWeight: 500,
              letterSpacing: "-0.01em",
              color: theme.colors.textSecondary,
            }}
          >
            Build at the speed of thought.
          </div>
        </Entrance>

        <Entrance delay={94} distance={20} preset="snappy" style={{ marginTop: 34 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              padding: "14px 28px",
              borderRadius: 14,
              background: "rgba(0, 229, 255, 0.09)",
              border: "1.5px solid rgba(0, 229, 255, 0.45)",
              fontFamily: theme.fonts.mono,
              fontSize: 22,
              fontWeight: 700,
              color: theme.colors.hero,
              boxShadow: `0 0 36px -8px ${theme.colors.heroGlow}`,
            }}
          >
            <span style={{ color: theme.colors.textMuted }}>model:</span>
            <span>&quot;gemini-4-neon&quot;</span>
          </div>
        </Entrance>
      </div>

      {fadeOut > 0.005 ? (
        <AbsoluteFill
          style={{
            backgroundColor: "#000000",
            opacity: fadeOut,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </StudioCanvas>
  );
};
