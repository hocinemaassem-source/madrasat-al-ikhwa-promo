import React from "react";
import { AbsoluteFill, Audio, Sequence, getStaticFiles, staticFile } from "remotion";
import { Background } from "./components/Background";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2BrandReveal } from "./scenes/Scene2BrandReveal";
import { Scene3Features } from "./scenes/Scene3Features";
import { Scene4TrustBadges } from "./scenes/Scene4TrustBadges";
import { Scene5CTA } from "./scenes/Scene5CTA";
import { FONT_FAMILY, SCENE_TIMING } from "./styles/theme";

const VOICEOVER_FILE = "voiceover.mp3";

const hasOptionalVoiceover = (): boolean => {
  try {
    return getStaticFiles().some(
      (file) => file.name === VOICEOVER_FILE || file.name.endsWith(`/${VOICEOVER_FILE}`)
    );
  } catch {
    return false;
  }
};

export const PromoVideo: React.FC = () => {
  const includeVoiceover = hasOptionalVoiceover();

  return (
    <AbsoluteFill
      dir="rtl"
      style={{
        fontFamily: FONT_FAMILY,
        direction: "rtl",
      }}
    >
      <Background />

      <Sequence
        name="Scene 1 - Hook"
        from={SCENE_TIMING.scene1.from}
        durationInFrames={SCENE_TIMING.scene1.duration}
      >
        <Scene1Hook />
      </Sequence>

      <Sequence
        name="Scene 2 - Brand Reveal"
        from={SCENE_TIMING.scene2.from}
        durationInFrames={SCENE_TIMING.scene2.duration}
      >
        <Scene2BrandReveal />
      </Sequence>

      <Sequence
        name="Scene 3 - Key Features"
        from={SCENE_TIMING.scene3.from}
        durationInFrames={SCENE_TIMING.scene3.duration}
      >
        <Scene3Features />
      </Sequence>

      <Sequence
        name="Scene 4 - Trust Badges"
        from={SCENE_TIMING.scene4.from}
        durationInFrames={SCENE_TIMING.scene4.duration}
      >
        <Scene4TrustBadges />
      </Sequence>

      <Sequence
        name="Scene 5 - Call To Action"
        from={SCENE_TIMING.scene5.from}
        durationInFrames={SCENE_TIMING.scene5.duration}
      >
        <Scene5CTA />
      </Sequence>

      {includeVoiceover ? <Audio src={staticFile(VOICEOVER_FILE)} /> : null}
    </AbsoluteFill>
  );
};
