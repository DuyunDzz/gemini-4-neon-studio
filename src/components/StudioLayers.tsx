import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { theme } from "../theme";

interface StudioCanvasProps {
  children: React.ReactNode;
  accentPosition?: "top-left" | "top-right" | "center" | "bottom-left";
  cameraZoom?: [number, number];
  disableExit?: boolean;
}

export const StudioCanvas: React.FC<StudioCanvasProps> = ({
  children,
  accentPosition = "top-left",
  cameraZoom = [1.0, 1.035],
  disableExit = false,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const driftX = Math.sin(frame / 85) * 64;
  const driftY = Math.cos(frame / 105) * 44;

  const camScale = interpolate(frame, [0, durationInFrames], cameraZoom, {
    easing: theme.ease.inOutQuint,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const exitProgress = disableExit
    ? 0
    : interpolate(
        frame,
        [Math.max(0, durationInFrames - 18), Math.max(1, durationInFrames - 3)],
        [0, 1],
        {
          easing: theme.ease.inCubic,
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }
      );

  const contentOpacity = 1 - exitProgress * 0.92;
  const contentTranslateY = -exitProgress * 26;
  const contentScale = 1 - exitProgress * 0.025;

  const primaryPos: React.CSSProperties =
    accentPosition === "top-right"
      ? { top: -380 + driftY, right: -240 - driftX }
      : accentPosition === "center"
        ? { top: 80 + driftY * 0.6, left: 360 + driftX * 0.6 }
        : accentPosition === "bottom-left"
          ? { bottom: -380 - driftY, left: -240 + driftX }
          : { top: -380 + driftY, left: -260 + driftX };

  const secondaryPos: React.CSSProperties =
    accentPosition === "top-right"
      ? { bottom: -420 - driftY, left: -240 + driftX }
      : { bottom: -420 - driftY, right: -240 - driftX };

  const noiseSvg = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.bg,
        overflow: "hidden",
        fontFamily: theme.fonts.body,
        color: theme.colors.text,
      }}
    >
      <AbsoluteFill style={{ transform: `scale(${camScale})` }}>
        <div
          style={{
            position: "absolute",
            width: 1180,
            height: 1180,
            borderRadius: "50%",
            filter: "blur(90px)",
            background: `radial-gradient(circle, ${theme.colors.hero}24 0%, ${theme.colors.indigo}14 42%, transparent 70%)`,
            ...primaryPos,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 1020,
            height: 1020,
            borderRadius: "50%",
            filter: "blur(100px)",
            background: `radial-gradient(circle, ${theme.colors.indigo}24 0%, rgba(15, 23, 42, 0.1) 50%, transparent 72%)`,
            ...secondaryPos,
          }}
        />
        <AbsoluteFill
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: "80px 80px",
            backgroundPosition: `${-frame * 0.18}px ${-frame * 0.12}px`,
            maskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 90%)",
            WebkitMaskImage: "radial-gradient(ellipse 75% 75% at 50% 50%, black 20%, transparent 90%)",
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          padding: `${theme.layout.padY}px ${theme.layout.padX}px`,
          opacity: contentOpacity,
          transform: `translateY(${contentTranslateY}px) scale(${contentScale})`,
        }}
      >
        {children}
      </AbsoluteFill>

      <AbsoluteFill style={{ pointerEvents: "none" }}>
        <AbsoluteFill
          style={{
            background: `linear-gradient(135deg, ${theme.colors.hero}0B 0%, transparent 45%, ${theme.colors.indigo}12 100%)`,
            mixBlendMode: "screen",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(180deg, rgba(5,6,10,0.28) 0%, transparent 18%, transparent 82%, rgba(5,6,10,0.38) 100%)",
          }}
        />
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage: noiseSvg,
          backgroundSize: "220px 220px",
          backgroundPosition: `${(frame * 11) % 220}px ${(frame * 17) % 220}px`,
          opacity: 0.042,
          mixBlendMode: "overlay",
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at center, transparent 54%, rgba(2, 4, 10, 0.56) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const KickerBadge: React.FC<{
  label: string;
  sublabel?: string;
  delay?: number;
}> = ({ label, sublabel, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 22], [0, 1], {
    easing: theme.ease.outExpo,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 0.65 + 0.35 * Math.sin(frame / 16);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "10px 20px",
        borderRadius: 999,
        background: "rgba(255, 255, 255, 0.04)",
        border: `1px solid ${theme.colors.border}`,
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: theme.colors.hero,
          opacity: pulse,
          boxShadow: `0 0 12px ${theme.colors.hero}`,
        }}
      />
      <span
        style={{
          fontFamily: theme.fonts.mono,
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: theme.colors.text,
        }}
      >
        {label}
      </span>
      {sublabel ? (
        <>
          <div style={{ width: 1, height: 14, backgroundColor: theme.colors.border }} />
          <span
            style={{
              fontFamily: theme.fonts.mono,
              fontSize: 15,
              fontWeight: 500,
              letterSpacing: "0.08em",
              color: theme.colors.textMuted,
            }}
          >
            {sublabel}
          </span>
        </>
      ) : null}
    </div>
  );
};

export const GlassCard: React.FC<{
  children: React.ReactNode;
  isHero?: boolean;
  style?: React.CSSProperties;
}> = ({ children, isHero = false, style }) => {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 24,
        background: isHero
          ? "linear-gradient(155deg, rgba(0, 229, 255, 0.11) 0%, rgba(15, 23, 42, 0.72) 55%, rgba(11, 15, 25, 0.88) 100%)"
          : "linear-gradient(155deg, rgba(255, 255, 255, 0.055) 0%, rgba(15, 23, 42, 0.52) 100%)",
        border: isHero
          ? `1.5px solid rgba(0, 229, 255, 0.55)`
          : `1px solid ${theme.colors.border}`,
        boxShadow: isHero
          ? `0 24px 64px -16px rgba(0, 0, 0, 0.75), 0 0 56px -12px ${theme.colors.heroGlow}, inset 0 1px 0 rgba(255, 255, 255, 0.22)`
          : "0 20px 50px -16px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 255, 255, 0.10)",
        overflow: "hidden",
        ...style,
      }}
    >
      {children}
    </div>
  );
};
