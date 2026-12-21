import React from "react";
import { Composition } from "remotion";
import { PromoVideo } from "./PromoVideo";
import { LAYOUT } from "./styles/theme";

export const COMPOSITION_ID = "MadrasatAlIkhwaPromo";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={COMPOSITION_ID}
      component={PromoVideo}
      durationInFrames={LAYOUT.durationInFrames}
      fps={LAYOUT.fps}
      width={LAYOUT.width}
      height={LAYOUT.height}
    />
  );
};
