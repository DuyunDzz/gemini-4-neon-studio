import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

export const Entrance: React.FC<{
  delay?: number;
  distance?: number;
  scaleFrom?: number;
  preset?: keyof typeof theme.spring;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  delay = 0,
  distance = 36,
  scaleFrom = 0.96,
  preset = "smooth",
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.spring[preset],
  });

  const opacity = interpolate(frame - delay, [0, 14], [0, 1], {
    easing: theme.ease.outQuart,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px) scale(${interpolate(
          p,
          [0, 1],
          [scaleFrom, 1]
        )})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const WordReveal: React.FC<{
  text: string;
  highlightWord?: string;
  delay?: number;
  stagger?: number;
  fontSize?: number;
  lineHeight?: number;
  align?: "left" | "center";
  maxWidth?: number;
}> = ({
  text,
  highlightWord,
  delay = 0,
  stagger = 4,
  fontSize = 84,
  lineHeight = 1.06,
  align = "left",
  maxWidth,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : "flex-start",
        columnGap: Math.round(fontSize * 0.28),
        rowGap: Math.round(fontSize * 0.14),
        maxWidth,
      }}
    >
      {words.map((word, idx) => {
        const start = delay + idx * stagger;
        const p = spring({
          frame: Math.max(0, frame - start),
          fps,
          config: theme.spring.snappy,
        });
        const opacity = interpolate(frame - start, [0, 10], [0, 1], {
          easing: theme.ease.outQuart,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        const clean = word.replace(/[.,!?;:]/g, "").toLowerCase();
        const isHero =
          highlightWord !== undefined && clean === highlightWord.toLowerCase();

        const underlineP = isHero
          ? interpolate(frame - (start + 8), [0, 22], [0, 1], {
              easing: theme.ease.outExpo,
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 0;

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              position: "relative",
              display: "inline-block",
              fontFamily: theme.fonts.display,
              fontSize,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight,
              color: isHero ? theme.colors.hero : theme.colors.text,
              textShadow: isHero ? `0 0 42px ${theme.colors.heroGlow}` : "none",
              opacity,
              transform: `translateY(${interpolate(p, [0, 1], [34, 0])}px) scale(${interpolate(
                p,
                [0, 1],
                [0.95, 1]
              )})`,
            }}
          >
            {word}
            {isHero ? (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: -6,
                  height: 4,
                  width: `${underlineP * 100}%`,
                  borderRadius: 4,
                  backgroundColor: theme.colors.hero,
                  boxShadow: `0 0 18px ${theme.colors.hero}`,
                }}
              />
            ) : null}
          </span>
        );
      })}
    </div>
  );
};

export const AnimatedCounter: React.FC<{
  target: number;
  delay?: number;
  durationFrames?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  formatCommas?: boolean;
  style?: React.CSSProperties;
}> = ({
  target,
  delay = 0,
  durationFrames = 48,
  decimals = 0,
  prefix = "",
  suffix = "",
  formatCommas = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - delay, [0, durationFrames], [0, 1], {
    easing: theme.ease.outExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const current = target * progress;
  const formatted = formatCommas
    ? Math.round(current).toLocaleString("en-US")
    : current.toFixed(decimals);

  return (
    <span
      style={{
        fontVariantNumeric: "tabular-nums",
        ...style,
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};

export const GeminiPrismMark: React.FC<{
  size?: number;
  delay?: number;
}> = ({ size = 180, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: theme.spring.cinematic,
  });
  const spinIn = interpolate(enter, [0, 1], [-75, 0]);
  const breathe = 1 + Math.sin(frame / 36) * 0.028;
  const ringRot = (frame * 0.45) % 360;

  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: interpolate(enter, [0, 0.35], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `scale(${enter * breathe}) rotate(${spinIn}deg)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: -size * 0.25,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${theme.colors.heroGlow} 0%, ${theme.colors.indigo}25 45%, transparent 72%)`,
          filter: "blur(24px)",
        }}
      />
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        style={{
          position: "absolute",
          transform: `rotate(${ringRot}deg)`,
        }}
      >
        <defs>
          <linearGradient id="neonRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.colors.hero} stopOpacity="0.9" />
            <stop offset="50%" stopColor={theme.colors.violet} stopOpacity="0.25" />
            <stop offset="100%" stopColor={theme.colors.hero} stopOpacity="0.0" />
          </linearGradient>
        </defs>
        <circle
          cx="100"
          cy="100"
          r="88"
          fill="none"
          stroke="url(#neonRingGrad)"
          strokeWidth="1.5"
          strokeDasharray="140 60 40 80"
        />
      </svg>

      <svg
        width={size * 0.68}
        height={size * 0.68}
        viewBox="0 0 120 120"
        style={{
          filter: `drop-shadow(0 0 28px ${theme.colors.heroGlow})`,
        }}
      >
        <defs>
          <linearGradient id="geminiStarFill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="45%" stopColor={theme.colors.hero} />
            <stop offset="100%" stopColor={theme.colors.indigo} />
          </linearGradient>
          <linearGradient id="geminiStarInner" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor={theme.colors.hero} stopOpacity="0.25" />
          </linearGradient>
        </defs>
        <path
          d="M60 4 C64 38, 82 56, 116 60 C82 64, 64 82, 60 116 C56 82, 38 64, 4 60 C38 56, 56 38, 60 4 Z"
          fill="url(#geminiStarFill)"
        />
        <path
          d="M60 22 C63 45, 75 57, 98 60 C75 63, 63 75, 60 98 C57 75, 45 63, 22 60 C45 57, 57 45, 60 22 Z"
          fill="url(#geminiStarInner)"
        />
      </svg>
    </div>
  );
};
