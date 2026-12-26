import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { StudioCanvas, KickerBadge, GlassCard } from "../components/StudioLayers";
import { Entrance, WordReveal } from "../components/MotionPrimitives";

const TIERS = [
  {
    name: "Gemini 4 Hydrogen",
    role: "EVERYDAY EXECUTION",
    price: "$1.50 / $7.50",
    detail: "High-throughput subagents and rapid everyday coding.",
    isHero: false,
  },
  {
    name: "Gemini 4 Neon",
    role: "THE SWEET SPOT",
    price: "$3.00 / $15.00",
    detail: "Frontier reasoning + 127 tok/s speed for complex software, science & agent workflows.",
    isHero: true,
  },
  {
    name: "Gemini 4 Carbon",
    role: "HEAVYWEIGHT FLAGSHIP",
    price: "$4.00 / $20.00",
    detail: "Deepest long-horizon architecture & security audits.",
    isHero: false,
  },
];

export const Scene02SweetSpot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProgress = interpolate(frame, [28, 86], [0, 1], {
    easing: theme.ease.outExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatNeon = Math.sin(frame / 30) * 5;

  return (
    <StudioCanvas accentPosition="top-right" cameraZoom={[1.03, 1.0]}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <KickerBadge label="GEMINI 4 LINEUP" sublabel="ARCHITECTURE POSITIONING" delay={4} />
          <div style={{ marginTop: 22 }}>
            <WordReveal
              text="The frontier sweet spot."
              highlightWord="sweet"
              delay={12}
              stagger={4}
              fontSize={74}
            />
          </div>
          <Entrance delay={32} distance={20}>
            <div
              style={{
                marginTop: 14,
                fontSize: 26,
                color: theme.colors.textSecondary,
                maxWidth: 980,
                lineHeight: 1.4,
              }}
            >
              Bridging Hydrogen&apos;s agility and Carbon&apos;s depth — without the heavyweight latency or cost.
            </div>
          </Entrance>
        </div>

        <div style={{ position: "relative", marginBottom: 24 }}>
          <svg
            width="1680"
            height="120"
            viewBox="0 0 1680 120"
            style={{
              position: "absolute",
              top: "50%",
              left: 0,
              transform: "translateY(-50%)",
              zIndex: 0,
              pointerEvents: "none",
            }}
          >
            <line
              x1="120"
              y1="60"
              x2={120 + 1440 * lineProgress}
              y2="60"
              stroke={theme.colors.hero}
              strokeWidth="2"
              strokeOpacity="0.45"
              strokeDasharray="8 8"
            />
          </svg>

          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 1.18fr 1fr",
              gap: 32,
              alignItems: "center",
            }}
          >
            {TIERS.map((tier, idx) => {
              const cardDelay = 34 + idx * 10;
              const p = spring({
                frame: Math.max(0, frame - cardDelay),
                fps,
                config: tier.isHero ? theme.spring.cinematic : theme.spring.smooth,
              });
              const op = interpolate(frame - cardDelay, [0, 14], [0, 1], {
                easing: theme.ease.outQuart,
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              const liftY = tier.isHero ? -18 + floatNeon : 10;

              return (
                <div
                  key={tier.name}
                  style={{
                    opacity: op,
                    transform: `translateY(${interpolate(p, [0, 1], [54, liftY])}px) scale(${interpolate(
                      p,
                      [0, 1],
                      [0.94, 1]
                    )})`,
                  }}
                >
                  <GlassCard
                    isHero={tier.isHero}
                    style={{
                      padding: tier.isHero ? "42px 38px" : "34px 32px",
                      minHeight: tier.isHero ? 410 : 350,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "inline-block",
                          fontFamily: theme.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: "0.14em",
                          padding: "6px 14px",
                          borderRadius: 999,
                          background: tier.isHero ? theme.colors.heroSoft : "rgba(255,255,255,0.05)",
                          color: tier.isHero ? theme.colors.hero : theme.colors.textMuted,
                          border: tier.isHero
                            ? "1px solid rgba(0, 229, 255, 0.45)"
                            : `1px solid ${theme.colors.border}`,
                        }}
                      >
                        {tier.role}
                      </div>

                      <div
                        style={{
                          marginTop: 22,
                          fontFamily: theme.fonts.display,
                          fontSize: tier.isHero ? 44 : 34,
                          fontWeight: 700,
                          letterSpacing: "-0.03em",
                          color: theme.colors.text,
                        }}
                      >
                        {tier.name}
                      </div>

                      <div
                        style={{
                          marginTop: 14,
                          fontSize: tier.isHero ? 22 : 19,
                          lineHeight: 1.48,
                          color: tier.isHero ? theme.colors.textSecondary : theme.colors.textMuted,
                        }}
                      >
                        {tier.detail}
                      </div>
                    </div>

                    <div
                      style={{
                        marginTop: 28,
                        paddingTop: 22,
                        borderTop: `1px solid ${theme.colors.border}`,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: theme.fonts.mono,
                          fontSize: tier.isHero ? 28 : 22,
                          fontWeight: 700,
                          color: tier.isHero ? theme.colors.hero : theme.colors.text,
                        }}
                      >
                        {tier.price}
                      </span>
                      <span
                        style={{
                          fontFamily: theme.fonts.mono,
                          fontSize: 14,
                          color: theme.colors.textMuted,
                        }}
                      >
                        / 1M IN · OUT
                      </span>
                    </div>
                  </GlassCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </StudioCanvas>
  );
};
