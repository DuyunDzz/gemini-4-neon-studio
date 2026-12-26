import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";
import { StudioCanvas, KickerBadge, GlassCard } from "../components/StudioLayers";
import { AnimatedCounter, Entrance, WordReveal } from "../components/MotionPrimitives";

const LEVELS = [
  { id: "low", label: "LOW", desc: "Lowest latency · fast chat & high-volume routing", idx: 0 },
  { id: "medium", label: "MEDIUM", desc: "Balanced speed & strict-schema tool calls", idx: 1 },
  { id: "high", label: "HIGH", desc: "Default depth · complex multi-file engineering", idx: 2 },
  { id: "xhigh", label: "XHIGH", desc: "Maximum reasoning · AA Index 61 · 127 tok/s", idx: 3 },
];

export const Scene04Thinking: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeIndex = frame < 85 ? 0 : frame < 140 ? 1 : frame < 195 ? 2 : 3;
  const activeLevel = LEVELS[activeIndex];

  const pillIndex = spring({
    frame: Math.max(0, frame - (activeIndex === 0 ? 30 : activeIndex === 1 ? 85 : activeIndex === 2 ? 140 : 195)),
    fps,
    config: theme.spring.snappy,
  });
  const prevIdx = Math.max(0, activeIndex - 1);
  const smoothIdx = activeIndex === 0 ? 0 : prevIdx + pillIndex;

  const cursorVisible = Math.floor(frame / 28) % 2 === 0;

  return (
    <StudioCanvas accentPosition="top-left" cameraZoom={[1.025, 1.0]}>
      <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div>
          <KickerBadge label="TUNABLE REASONING DEPTH" sublabel="4 THINKING LEVELS" delay={4} />
          <div style={{ marginTop: 20 }}>
            <WordReveal
              text="Precision depth. 127 tok/s speed."
              highlightWord="127"
              delay={12}
              stagger={4}
              fontSize={72}
            />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 36, alignItems: "stretch" }}>
          <Entrance delay={24} distance={32}>
            <GlassCard isHero style={{ padding: "36px 38px", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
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
                  THINKING_LEVEL CONTROLLER
                </div>

                <div
                  style={{
                    position: "relative",
                    marginTop: 24,
                    padding: 6,
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.04)",
                    border: `1px solid ${theme.colors.border}`,
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 6,
                      bottom: 6,
                      left: `calc(${(smoothIdx / 4) * 100}% + 6px)`,
                      width: "calc(25% - 12px)",
                      borderRadius: 12,
                      background: `linear-gradient(135deg, ${theme.colors.hero}33, ${theme.colors.indigo}55)`,
                      border: `1.5px solid ${theme.colors.hero}`,
                      boxShadow: `0 0 24px ${theme.colors.heroGlow}`,
                    }}
                  />
                  {LEVELS.map((lvl, idx) => (
                    <div
                      key={lvl.id}
                      style={{
                        position: "relative",
                        zIndex: 1,
                        padding: "16px 0",
                        textAlign: "center",
                        fontFamily: theme.fonts.mono,
                        fontSize: 19,
                        fontWeight: 700,
                        color: idx === activeIndex ? theme.colors.text : theme.colors.textMuted,
                      }}
                    >
                      {lvl.label}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: 24,
                    fontSize: 23,
                    color: theme.colors.text,
                    fontWeight: 500,
                    minHeight: 62,
                    lineHeight: 1.4,
                  }}
                >
                  {activeLevel.desc}
                </div>
              </div>

              <div
                style={{
                  marginTop: 28,
                  paddingTop: 26,
                  borderTop: `1px solid ${theme.colors.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-end",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: theme.fonts.mono,
                      fontSize: 14,
                      letterSpacing: "0.14em",
                      color: theme.colors.textMuted,
                    }}
                  >
                    THROUGHPUT AT XHIGH (ARTIFICIAL ANALYSIS)
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: theme.fonts.display,
                      fontSize: 72,
                      fontWeight: 700,
                      color: theme.colors.hero,
                      lineHeight: 1,
                    }}
                  >
                    <AnimatedCounter target={127} delay={42} durationFrames={54} suffix=" tok/s" />
                  </div>
                </div>
                <div
                  style={{
                    padding: "10px 18px",
                    borderRadius: 12,
                    background: "rgba(52, 211, 153, 0.12)",
                    border: "1px solid rgba(52, 211, 153, 0.35)",
                    fontFamily: theme.fonts.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: theme.colors.emerald,
                  }}
                >
                  +63% VS CARBON
                </div>
              </div>
            </GlassCard>
          </Entrance>

          <Entrance delay={40} distance={32}>
            <GlassCard style={{ padding: "28px 34px", height: "100%", display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingBottom: 20,
                  borderBottom: `1px solid ${theme.colors.border}`,
                }}
              >
                <div style={{ display: "flex", gap: 10 }}>
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(255,255,255,0.18)" }} />
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(255,255,255,0.18)" }} />
                  <div style={{ width: 12, height: 12, borderRadius: "50%", background: "rgba(255,255,255,0.18)" }} />
                </div>
                <span style={{ fontFamily: theme.fonts.mono, fontSize: 14, color: theme.colors.textMuted }}>
                  interactions-api.ts
                </span>
              </div>

              <pre
                style={{
                  margin: "28px 0 0 0",
                  fontFamily: theme.fonts.mono,
                  fontSize: 22,
                  lineHeight: 1.75,
                  color: theme.colors.textSecondary,
                  whiteSpace: "pre-wrap",
                }}
              >
                <span style={{ color: theme.colors.violet }}>const</span> response ={" "}
                <span style={{ color: theme.colors.violet }}>await</span> ai.interactions.create({"{\n"}
                {"  "}model:{" "}
                <span style={{ color: theme.colors.emerald }}>&quot;gemini-4-neon&quot;</span>,{"\n"}
                {"  "}thinking_level:{" "}
                <span
                  style={{
                    color: theme.colors.hero,
                    fontWeight: 700,
                    background: theme.colors.heroSoft,
                    padding: "2px 8px",
                    borderRadius: 6,
                  }}
                >
                  &quot;{activeLevel.id}&quot;
                </span>
                ,{"\n"}
                {"  "}background: <span style={{ color: theme.colors.violet }}>true</span>,{"\n"}
                {"  "}max_output_tokens: <span style={{ color: theme.colors.text }}>1_000_000</span>,{"\n"}
                {"  "}tools: [codeExecution, searchGrounding]{"\n"}
                {"}"});
                <span
                  style={{
                    display: "inline-block",
                    width: 11,
                    height: 24,
                    marginLeft: 4,
                    verticalAlign: "middle",
                    backgroundColor: theme.colors.hero,
                    opacity: cursorVisible ? 1 : 0,
                  }}
                />
              </pre>
            </GlassCard>
          </Entrance>
        </div>
      </div>
    </StudioCanvas>
  );
};
