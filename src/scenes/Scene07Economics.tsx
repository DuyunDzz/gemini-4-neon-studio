import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { StudioCanvas, KickerBadge, GlassCard } from "../components/StudioLayers";
import { AnimatedCounter, Entrance, WordReveal } from "../components/MotionPrimitives";

export const Scene07Economics: React.FC = () => {
  const frame = useCurrentFrame();

  const lineDraw = interpolate(frame, [68, 128], [0, 1], {
    easing: theme.ease.outExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <StudioCanvas accentPosition="top-left" cameraZoom={[1.0, 1.03]}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <KickerBadge label="PRODUCTION ECONOMICS" sublabel="GEMINI API PRICING" delay={4} />
          <div style={{ marginTop: 18 }}>
            <WordReveal
              text="Frontier power. Flat economics."
              highlightWord="Flat"
              delay={10}
              stagger={4}
              fontSize={72}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.12fr 1fr", gap: 32, alignItems: "stretch" }}>
          <Entrance delay={24} distance={34} preset="cinematic">
            <GlassCard
              isHero
              style={{
                padding: "46px 44px",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 15,
                    letterSpacing: "0.14em",
                    color: theme.colors.hero,
                    fontWeight: 700,
                  }}
                >
                  PER 1 MILLION TOKENS · GEMINI-4-NEON
                </div>

                <div style={{ marginTop: 34, display: "flex", alignItems: "baseline", gap: 40 }}>
                  <div>
                    <div
                      style={{
                        fontFamily: theme.fonts.display,
                        fontSize: 112,
                        fontWeight: 700,
                        lineHeight: 0.95,
                        color: theme.colors.text,
                      }}
                    >
                      <AnimatedCounter target={3} delay={32} durationFrames={38} prefix="$" />
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        fontFamily: theme.fonts.mono,
                        fontSize: 18,
                        color: theme.colors.textSecondary,
                      }}
                    >
                      INPUT / 1M TOKENS
                    </div>
                  </div>

                  <div style={{ width: 1, height: 110, background: theme.colors.borderHighlight }} />

                  <div>
                    <div
                      style={{
                        fontFamily: theme.fonts.display,
                        fontSize: 112,
                        fontWeight: 700,
                        lineHeight: 0.95,
                        color: theme.colors.hero,
                        textShadow: `0 0 42px ${theme.colors.heroGlow}`,
                      }}
                    >
                      <AnimatedCounter target={15} delay={38} durationFrames={42} prefix="$" />
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        fontFamily: theme.fonts.mono,
                        fontSize: 18,
                        color: theme.colors.textSecondary,
                      }}
                    >
                      OUTPUT / 1M TOKENS
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 36,
                  paddingTop: 24,
                  borderTop: `1px solid ${theme.colors.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: 21, color: theme.colors.textSecondary }}>
                  25% lower token rate than Gemini 4 Carbon ($4 / $20)
                </span>
                <span
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    background: "rgba(52, 211, 153, 0.14)",
                    border: "1px solid rgba(52, 211, 153, 0.35)",
                    fontFamily: theme.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: theme.colors.emerald,
                  }}
                >
                  -25% COST
                </span>
              </div>
            </GlassCard>
          </Entrance>

          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <Entrance delay={42} distance={30}>
              <GlassCard style={{ padding: "34px 36px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 14,
                      letterSpacing: "0.14em",
                      color: theme.colors.textMuted,
                    }}
                  >
                    IMPLICIT CONTEXT CACHING
                  </span>
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: theme.colors.emerald,
                    }}
                  >
                    AUTOMATIC ≥ 4K TOKENS
                  </span>
                </div>

                <div style={{ marginTop: 16, display: "flex", alignItems: "baseline", gap: 22 }}>
                  <span
                    style={{
                      fontFamily: theme.fonts.display,
                      fontSize: 64,
                      fontWeight: 700,
                      color: theme.colors.text,
                      lineHeight: 1,
                    }}
                  >
                    95% OFF
                  </span>
                  <span
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 26,
                      fontWeight: 700,
                      color: theme.colors.hero,
                    }}
                  >
                    $0.15 / 1M cached
                  </span>
                </div>

                <div style={{ marginTop: 14, fontSize: 19, color: theme.colors.textSecondary }}>
                  Zero manual cache management — automatic savings on repeated repository & agent context.
                </div>
              </GlassCard>
            </Entrance>

            <Entrance delay={58} distance={30}>
              <GlassCard style={{ padding: "32px 36px", flex: 1 }}>
                <div
                  style={{
                    fontFamily: theme.fonts.mono,
                    fontSize: 14,
                    letterSpacing: "0.14em",
                    color: theme.colors.textMuted,
                  }}
                >
                  ZERO LONG-CONTEXT PRICE CLIFF
                </div>

                <svg width="100%" height="118" viewBox="0 0 640 118" style={{ marginTop: 14 }}>
                  <line x1="16" y1="98" x2="620" y2="98" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                  <path
                    d="M 16 74 L 220 74 L 220 30 L 620 30"
                    fill="none"
                    stroke="rgba(148,163,184,0.40)"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />
                  <text x="234" y="20" fill="#94A3B8" fontSize="15" fontFamily={theme.fonts.mono}>
                    Typical 272K+ surcharge cliff
                  </text>
                  <line
                    x1="16"
                    y1="74"
                    x2={16 + 604 * lineDraw}
                    y2="74"
                    stroke={theme.colors.hero}
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <text x="368" y="62" fill={theme.colors.hero} fontSize="16" fontWeight="700" fontFamily={theme.fonts.mono}>
                    Gemini 4 Neon · Flat to 1M
                  </text>
                </svg>
              </GlassCard>
            </Entrance>
          </div>
        </div>
      </div>
    </StudioCanvas>
  );
};
