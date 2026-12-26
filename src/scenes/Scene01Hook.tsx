import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { StudioCanvas, KickerBadge } from "../components/StudioLayers";
import { Entrance, GeminiPrismMark, WordReveal } from "../components/MotionPrimitives";

export const Scene01Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const beamWidth = interpolate(frame, [2, 38], [0, 1120], {
    easing: theme.ease.outExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamOpacity = interpolate(frame, [2, 24, 90], [0, 0.85, 0.32], {
    easing: theme.ease.outQuart,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pillars = [
    { label: "UNIFIED CONTEXT", value: "1M TOKENS" },
    { label: "OUTPUT SPEED", value: "127 TOK/S" },
    { label: "THINKING DEPTH", value: "4 LEVELS · XHIGH" },
  ];

  return (
    <StudioCanvas accentPosition="center" cameraZoom={[1.0, 1.045]}>
      <div
        style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "33%",
            width: beamWidth,
            height: 2,
            background: `linear-gradient(90deg, transparent, ${theme.colors.hero}, #FFFFFF, ${theme.colors.hero}, transparent)`,
            opacity: beamOpacity,
            boxShadow: `0 0 28px ${theme.colors.heroGlow}`,
          }}
        />

        <div style={{ marginBottom: 34 }}>
          <KickerBadge label="GOOGLE DEEPMIND" sublabel="NOVEMBER 18, 2026" delay={6} />
        </div>

        <div style={{ marginBottom: 34 }}>
          <GeminiPrismMark size={172} delay={8} />
        </div>

        <WordReveal
          text="Frontier intelligence. Engineered for speed."
          highlightWord="speed"
          delay={26}
          stagger={5}
          fontSize={86}
          align="center"
          maxWidth={1360}
        />

        <Entrance delay={68} distance={26} preset="smooth" style={{ marginTop: 28 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 20,
              fontFamily: theme.fonts.display,
              fontSize: 34,
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: theme.colors.textSecondary,
            }}
          >
            <span>Introducing</span>
            <span
              style={{
                color: theme.colors.text,
                padding: "6px 20px",
                borderRadius: 12,
                background: "rgba(0, 229, 255, 0.12)",
                border: "1px solid rgba(0, 229, 255, 0.45)",
              }}
            >
              Gemini 4 Neon
            </span>
          </div>
        </Entrance>

        <div
          style={{
            position: "absolute",
            bottom: 8,
            display: "flex",
            alignItems: "center",
            gap: 48,
          }}
        >
          {pillars.map((item, i) => (
            <Entrance key={item.label} delay={92 + i * 7} distance={20} preset="snappy">
              <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                <span
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 14,
                    letterSpacing: "0.14em",
                    color: theme.colors.textMuted,
                  }}
                >
                  {item.label}
                </span>
                <span
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: theme.colors.text,
                  }}
                >
                  {item.value}
                </span>
              </div>
            </Entrance>
          ))}
        </div>
      </div>
    </StudioCanvas>
  );
};
