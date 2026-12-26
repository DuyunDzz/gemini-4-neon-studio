import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import timing from "./timing.json";
import { zoomBlur, lightSweep } from "./components/Transitions";
import { Scene01Hook } from "./scenes/Scene01Hook";
import { Scene02SweetSpot } from "./scenes/Scene02SweetSpot";
import { Scene03Context } from "./scenes/Scene03Context";
import { Scene04Thinking } from "./scenes/Scene04Thinking";
import { Scene05Coding } from "./scenes/Scene05Coding";
import { Scene06Benchmarks } from "./scenes/Scene06Benchmarks";
import { Scene07Economics } from "./scenes/Scene07Economics";
import { Scene08Finale } from "./scenes/Scene08Finale";

export const Gemini4NeonKeynote: React.FC = () => {
  const t = timing.transitionFrames;
  const s = timing.scenes;

  return (
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={s["scene-01"].durationInFrames}>
        <Scene01Hook />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomBlur({ direction: "in" })}
        timing={linearTiming({ durationInFrames: t })}
      />

      <TransitionSeries.Sequence durationInFrames={s["scene-02"].durationInFrames}>
        <Scene02SweetSpot />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={lightSweep({ from: "right" })}
        timing={linearTiming({ durationInFrames: t })}
      />

      <TransitionSeries.Sequence durationInFrames={s["scene-03"].durationInFrames}>
        <Scene03Context />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomBlur({ direction: "out" })}
        timing={linearTiming({ durationInFrames: t })}
      />

      <TransitionSeries.Sequence durationInFrames={s["scene-04"].durationInFrames}>
        <Scene04Thinking />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={lightSweep({ from: "left" })}
        timing={linearTiming({ durationInFrames: t })}
      />

      <TransitionSeries.Sequence durationInFrames={s["scene-05"].durationInFrames}>
        <Scene05Coding />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomBlur({ direction: "in" })}
        timing={linearTiming({ durationInFrames: t })}
      />

      <TransitionSeries.Sequence durationInFrames={s["scene-06"].durationInFrames}>
        <Scene06Benchmarks />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={lightSweep({ from: "right" })}
        timing={linearTiming({ durationInFrames: t })}
      />

      <TransitionSeries.Sequence durationInFrames={s["scene-07"].durationInFrames}>
        <Scene07Economics />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={zoomBlur({ direction: "in" })}
        timing={linearTiming({ durationInFrames: t })}
      />

      <TransitionSeries.Sequence durationInFrames={s["scene-08"].durationInFrames}>
        <Scene08Finale />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
