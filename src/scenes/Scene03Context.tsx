import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { StudioCanvas, KickerBadge, GlassCard } from "../components/StudioLayers";
import { AnimatedCounter, Entrance, WordReveal } from "../components/MotionPrimitives";

const GRAPHWALKS = [
  { name: "Gemini 4 Neon", score: 95.2, isHero: true },
  { name: "GPT-6.2 Sol", score: 80.1, isHero: false },
  { name: "Claude Opus 5.5", score: 66.8, isHero: false },
];

export const Scene03Context: React.FC = () => {
  const frame = useCurrentFrame();

  const ribbonFill = interpolate(frame, [26, 95], [0, 1], {
    easing: theme.ease.outExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const longDecodeFill = interpolate(frame, [110, 185], [0.064, 1], {
    easing: theme.ease.inOutQuint,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas accentPosition="bottom-left" cameraZoom={[1.0, 1.03]}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <KickerBadge label="UNIFIED MEMORY ARCHITECTURE" sublabel="ZERO CONTEXT CLIFF" delay={4} />
            <div style={{ marginTop: 20 }}>
              <WordReveal
                text="One million unified tokens."
                highlightWord="unified"
                delay={10}
                stagger={4}
                fontSize={72}
              />
            </div>
          </div>

          <Entrance delay={18} distance={24} style={{ textAlign: "right" }}>
            <div
              style={{
                fontFamily: theme.fonts.mono,
                fontSize: 64,
                fontWeight: 700,
                color: theme.colors.hero,
                textShadow: `0 0 36px ${theme.colors.heroGlow}`,
                lineHeight: 1,
              }}
            >
              <AnimatedCounter target={1048576} delay={18} durationFrames={58} formatCommas />
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: theme.fonts.mono,
                fontSize: 16,
                letterSpacing: "0.14em",
                color: theme.colors.textMuted,
              }}
            >
              SHARED INPUT · THINKING · OUTPUT WINDOW
            </div>
          </Entrance>
        </div>

        <Entrance delay={24} distance={28}>
          <GlassCard style={{ padding: "28px 32px" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 16,
                fontFamily: theme.fonts.mono,
                fontSize: 15,
                letterSpacing: "0.1em",
                color: theme.colors.textSecondary,
              }}
            >
              <span>SINGLE CONTIGUOUS 1M TOKEN BUDGET</span>
              <span style={{ color: theme.colors.hero }}>FLAT PRICING · NO 272K SURCHARGE</span>
            </div>

            <div
              style={{
                height: 54,
                borderRadius: 14,
                background: "rgba(255,255,255,0.04)",
                border: `1px solid ${theme.colors.border}`,
                padding: 5,
                display: "flex",
                gap: 6,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${52 * ribbonFill}%`,
                  borderRadius: 10,
                  background: "linear-gradient(90deg, rgba(79,70,229,0.55), rgba(99,102,241,0.75))",
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 18,
                  fontFamily: theme.fonts.mono,
                  fontSize: 15,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                INPUT · CODEBASES, VIDEO, PDF, OFFICE
              </div>
              <div
                style={{
                  width: `${24 * ribbonFill}%`,
                  borderRadius: 10,
                  background: "linear-gradient(90deg, rgba(129,140,248,0.65), rgba(56,189,248,0.75))",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: theme.fonts.mono,
                  fontSize: 15,
                  fontWeight: 600,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                THINKING
              </div>
              <div
                style={{
                  width: `${24 * ribbonFill}%`,
                  borderRadius: 10,
                  background: `linear-gradient(90deg, ${theme.colors.hero}AA, ${theme.colors.hero})`,
                  color: "#041016",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: theme.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                }}
              >
                OUTPUT / LONG DECODE
              </div>
            </div>
          </GlassCard>
        </Entrance>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.15fr", gap: 32 }}>
          <Entrance delay={56} distance={30}>
            <GlassCard style={{ padding: "32px 34px", height: "100%" }}>
              <div
                style={{
                  fontFamily: theme.fonts.mono,
                  fontSize: 15,
                  letterSpacing: "0.14em",
                  color: theme.colors.textMuted,
                }}
              >
                BACKGROUND LONG DECODE
              </div>
              <div
                style={{
                  marginTop: 14,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: 54,
                    fontWeight: 700,
                    color: theme.colors.textSecondary,
                  }}
                >
                  64K
                </span>
                <span style={{ fontSize: 32, color: theme.colors.hero }}>→</span>
                <span
                  style={{
                    fontFamily: theme.fonts.display,
                    fontSize: 64,
                    fontWeight: 700,
                    color: theme.colors.hero,
                  }}
                >
                  1M
                </span>
                <span style={{ fontSize: 20, color: theme.colors.textMuted }}>output tokens</span>
              </div>
              <div
                style={{
                  marginTop: 18,
                  height: 16,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.06)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${longDecodeFill * 100}%`,
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${theme.colors.indigo}, ${theme.colors.hero})`,
                    boxShadow: `0 0 20px ${theme.colors.heroGlow}`,
                  }}
                />
              </div>
              <div style={{ marginTop: 16, fontSize: 19, color: theme.colors.textSecondary, lineHeight: 1.45 }}>
                65,536 synchronous output by default — scaling seamlessly up to 1M tokens via background execution.
              </div>
            </GlassCard>
          </Entrance>

          <Entrance delay={72} distance={30}>
            <GlassCard isHero style={{ padding: "32px 34px", height: "100%" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 15,
                    letterSpacing: "0.14em",
                    color: theme.colors.hero,
                    fontWeight: 700,
                  }}
                >
                  GRAPHWALKS · 256K–1M LONG CONTEXT (BFS F1)
                </span>
                <span
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 14,
                    color: theme.colors.textMuted,
                  }}
                >
                  DEEPMIND MODEL CARD
                </span>
              </div>

              <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 18 }}>
                {GRAPHWALKS.map((row, idx) => {
                  const barP = interpolate(frame - (92 + idx * 10), [0, 42], [0, 1], {
                    easing: theme.ease.outExpo,
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  return (
                    <div key={row.name}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginBottom: 8,
                          fontSize: 20,
                          fontWeight: row.isHero ? 700 : 500,
                          color: row.isHero ? theme.colors.text : theme.colors.textSecondary,
                        }}
                      >
                        <span>{row.name}</span>
                        <span
                          style={{
                            fontFamily: theme.fonts.mono,
                            color: row.isHero ? theme.colors.hero : theme.colors.textMuted,
                            fontVariantNumeric: "tabular-nums",
                          }}
                        >
                          {(row.score * barP).toFixed(1)}%
                        </span>
                      </div>
                      <div
                        style={{
                          height: row.isHero ? 16 : 12,
                          borderRadius: 999,
                          background: "rgba(255,255,255,0.06)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            height: "100%",
                            width: `${row.score * barP}%`,
                            borderRadius: 999,
                            background: row.isHero
                              ? `linear-gradient(90deg, ${theme.colors.indigo}, ${theme.colors.hero})`
                              : theme.colors.competitorBar,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
          </Entrance>
        </div>
      </div>
    </StudioCanvas>
  );
};
