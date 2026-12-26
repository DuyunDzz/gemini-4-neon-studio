import React from "react";
import { AbsoluteFill, interpolate } from "remotion";
import type { TransitionPresentation, TransitionPresentationComponentProps } from "@remotion/transitions";
import { theme } from "../theme";

type ZoomBlurProps = {
  direction?: "in" | "out";
};

const ZoomBlurComponent: React.FC<TransitionPresentationComponentProps<ZoomBlurProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const dir = passedProps.direction ?? "in";

  const eased = interpolate(presentationProgress, [0, 1], [0, 1], {
    easing: theme.ease.inOutQuint,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const scale = isEntering
    ? interpolate(eased, [0, 1], dir === "in" ? [0.92, 1] : [1.08, 1])
    : interpolate(eased, [0, 1], dir === "in" ? [1, 1.09] : [1, 0.92]);

  const opacity = isEntering
    ? interpolate(eased, [0, 0.75, 1], [0, 0.95, 1])
    : interpolate(eased, [0, 0.7, 1], [1, 0.25, 0]);

  const blurPx = isEntering
    ? interpolate(eased, [0, 0.5, 1], [10, 3, 0])
    : interpolate(eased, [0, 0.5, 1], [0, 4, 12]);

  const flashOpacity = isEntering ? Math.sin(eased * Math.PI) * 0.16 : 0;

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform: `scale(${scale})`,
        filter: blurPx > 0.2 ? `blur(${blurPx.toFixed(1)}px)` : undefined,
      }}
    >
      {children}
      {flashOpacity > 0.005 ? (
        <AbsoluteFill
          style={{
            pointerEvents: "none",
            background: `radial-gradient(circle at 50% 50%, ${theme.colors.hero} 0%, transparent 68%)`,
            opacity: flashOpacity,
            mixBlendMode: "screen",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const zoomBlur = (props: ZoomBlurProps = {}): TransitionPresentation<ZoomBlurProps> => ({
  component: ZoomBlurComponent,
  props,
});

type LightSweepProps = {
  from?: "left" | "right";
};

const LightSweepComponent: React.FC<TransitionPresentationComponentProps<LightSweepProps>> = ({
  children,
  presentationDirection,
  presentationProgress,
  passedProps,
}) => {
  const isEntering = presentationDirection === "entering";
  const from = passedProps.from ?? "right";

  const eased = interpolate(presentationProgress, [0, 1], [0, 1], {
    easing: theme.ease.inOutQuint,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (!isEntering) {
    return (
      <AbsoluteFill
        style={{
          opacity: interpolate(eased, [0, 0.85, 1], [1, 0.3, 0]),
          transform: `translateX(${interpolate(eased, [0, 1], [0, from === "right" ? -90 : 90])}px) scale(${interpolate(eased, [0, 1], [1, 0.97])})`,
        }}
      >
        {children}
      </AbsoluteFill>
    );
  }

  const pct = eased * 100;
  const clipPath =
    from === "right"
      ? `inset(0 0 0 ${Math.max(0, 100 - pct)}%)`
      : `inset(0 ${Math.max(0, 100 - pct)}% 0 0)`;

  const edgeX = from === "right" ? 100 - pct : pct;
  const beamOpacity = Math.sin(eased * Math.PI) * 0.75;

  return (
    <AbsoluteFill style={{ clipPath }}>
      {children}
      {beamOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${edgeX}%`,
            width: 140,
            transform: "translateX(-50%)",
            background: `linear-gradient(90deg, transparent, ${theme.colors.hero}AA, #FFFFFFCC, ${theme.colors.hero}AA, transparent)`,
            filter: "blur(18px)",
            opacity: beamOpacity,
            pointerEvents: "none",
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};

export const lightSweep = (props: LightSweepProps = {}): TransitionPresentation<LightSweepProps> => ({
  component: LightSweepComponent,
  props,
});
