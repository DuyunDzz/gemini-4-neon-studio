import React from "react";
import { Composition } from "remotion";
import timing from "./timing.json";
import { theme } from "./theme";
import { Gemini4NeonKeynote } from "./Gemini4NeonKeynote";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Gemini4NeonKeynote"
      component={Gemini4NeonKeynote}
      durationInFrames={timing.totalFrames}
      fps={timing.fps}
      width={theme.layout.width}
      height={theme.layout.height}
    />
  );
};
