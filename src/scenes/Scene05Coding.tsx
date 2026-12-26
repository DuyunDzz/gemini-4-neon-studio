import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { theme } from "../theme";
import { StudioCanvas, KickerBadge, GlassCard } from "../components/StudioLayers";
import { Entrance, WordReveal } from "../components/MotionPrimitives";

interface BenchGroup {
  title: string;
  subtitle: string;
  badge?: string;
  rows: { label: string; value: number; isHero?: boolean }[];
}

const CODING_GROUPS: BenchGroup[] = [
  {
    title: "SWE-sweep",
    subtitle: "Provider harness · multi-repo bug sweeping",
    badge: "3.9× LEAD",
    rows: [
      { label: "Gemini 4 Neon", value: 39.0, isHero: true },
      { label: "Claude Opus 5.5", value: 10.1 },
      { label: "GPT-6.2 Sol", value: 8.3 },
    ],
  },
  {
    title: "CursorBench 4.1",
    subtitle: "Iterative repository coding & debugging",
    badge: "+7.3 PT",
    rows: [
      { label: "Gemini 4 Neon", value: 65.4, isHero: true },
      { label: "Claude Opus 5.5", value: 58.1 },
    ],
  },
  {
    title: "AutomationBench",
    subtitle: "Tool-heavy enterprise agent workflows",
    badge: "+13.8 PT",
    rows: [
      { label: "Gemini 4 Neon", value: 56.3, isHero: true },
      { label: "Claude Opus 5.5", value: 42.5 },
      { label: "GPT-6.2 Sol", value: 41.3 },
    ],
  },
];

export const Scene05Coding: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <StudioCanvas accentPosition="top-right" cameraZoom={[1.0, 1.03]}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <KickerBadge label="AGENTIC SOFTWARE ENGINEERING" sublabel="DEEPMIND MODEL CARD" delay={4} />
            <div style={{ marginTop: 18 }}>
              <WordReveal
                text="Built to ship real code."
                highlightWord="ship"
                delay={10}
                stagger={4}
                fontSize={72}
              />
            </div>
          </div>

          <Entrance delay={26} distance={20}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                fontFamily: theme.fonts.mono,
                fontSize: 15,
                color: theme.colors.textSecondary,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, background: theme.colors.hero }} />
                <span>Gemini 4 Neon</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, background: theme.colors.competitorBar }} />
                <span>Frontier Peers</span>
              </div>
            </div>
          </Entrance>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
          {CODING_GROUPS.map((group, gIdx) => {
            const cardDelay = 28 + gIdx * 10;
            const maxVal = Math.max(...group.rows.map((r) => r.value));
            const scaleMax = maxVal < 45 ? 45 : 75;

            return (
              <Entrance key={group.title} delay={cardDelay} distance={34} preset="smooth">
                <GlassCard
                  isHero={gIdx === 0}
                  style={{
                    padding: "32px 30px",
                    height: 495,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div
                        style={{
                          fontFamily: theme.fonts.display,
                          fontSize: 32,
                          fontWeight: 700,
                          letterSpacing: "-0.02em",
                          color: theme.colors.text,
                        }}
                      >
                        {group.title}
                      </div>
                      {group.badge ? (
                        <div
                          style={{
                            padding: "5px 12px",
                            borderRadius: 999,
                            background: gIdx === 0 ? theme.colors.heroSoft : "rgba(52, 211, 153, 0.14)",
                            border: gIdx === 0
                              ? "1px solid rgba(0, 229, 255, 0.45)"
                              : "1px solid rgba(52, 211, 153, 0.35)",
                            fontFamily: theme.fonts.mono,
                            fontSize: 13,
                            fontWeight: 700,
                            color: gIdx === 0 ? theme.colors.hero : theme.colors.emerald,
                          }}
                        >
                          {group.badge}
                        </div>
                      ) : null}
                    </div>
                    <div style={{ marginTop: 8, fontSize: 17, color: theme.colors.textMuted }}>
                      {group.subtitle}
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                    {group.rows.map((row, rIdx) => {
                      const barP = interpolate(frame - (cardDelay + 18 + rIdx * 8), [0, 44], [0, 1], {
                        easing: theme.ease.outExpo,
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                      });
                      const widthPct = Math.min(100, (row.value / scaleMax) * 100 * barP);

                      return (
                        <div key={row.label}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "baseline",
                              marginBottom: 8,
                            }}
                          >
                            <span
                              style={{
                                fontSize: 19,
                                fontWeight: row.isHero ? 700 : 500,
                                color: row.isHero ? theme.colors.text : theme.colors.textSecondary,
                              }}
                            >
                              {row.label}
                            </span>
                            <span
                              style={{
                                fontFamily: theme.fonts.mono,
                                fontSize: row.isHero ? 26 : 20,
                                fontWeight: 700,
                                fontVariantNumeric: "tabular-nums",
                                color: row.isHero ? theme.colors.hero : theme.colors.textMuted,
                              }}
                            >
                              {(row.value * barP).toFixed(1)}%
                            </span>
                          </div>
                          <div
                            style={{
                              height: row.isHero ? 18 : 12,
                              borderRadius: 999,
                              background: "rgba(255,255,255,0.06)",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                height: "100%",
                                width: `${widthPct}%`,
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
            );
          })}
        </div>
      </div>
    </StudioCanvas>
  );
};
