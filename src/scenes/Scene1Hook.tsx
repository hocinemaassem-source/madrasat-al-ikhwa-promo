import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GraduationCapIcon } from "../components/Icons";
import { COLORS, sceneContainerStyle } from "../styles/theme";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const badgeSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const iconSpring = spring({
    frame: frame - 6,
    fps,
    config: { damping: 12, stiffness: 110 },
  });

  const questionSpring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 15, stiffness: 105 },
  });

  const solutionSpring = spring({
    frame: frame - 42,
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  const underlineProgress = spring({
    frame: frame - 56,
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  const floatY = Math.sin(frame * 0.08) * 10;

  return (
    <div
      dir="rtl"
      style={{
        ...sceneContainerStyle,
        opacity: exitOpacity,
        gap: 40,
      }}
    >
      {/* Top context pill */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${interpolate(badgeSpring, [0, 1], [-30, 0])}px) scale(${interpolate(
            badgeSpring,
            [0, 1],
            [0.85, 1]
          )})`,
          opacity: badgeSpring,
          backgroundColor: "rgba(251, 191, 36, 0.16)",
          border: `2px solid ${COLORS.goldBorder}`,
          borderRadius: 999,
          padding: "16px 40px",
          color: COLORS.goldPale,
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: 0,
        }}
      >
        السنة الثالثة ابتدائي • المنهاج الجزائري
      </div>

      {/* Animated graduation cap emblem */}
      <div
        style={{
          transform: `translateY(${floatY}px) scale(${iconSpring})`,
          opacity: iconSpring,
          width: 190,
          height: 190,
          borderRadius: 48,
          background: `linear-gradient(145deg, ${COLORS.emeraldPrimary}, ${COLORS.emeraldDark})`,
          border: `3px solid ${COLORS.goldLight}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.38), 0 0 40px rgba(251, 191, 36, 0.22)",
        }}
      >
        <GraduationCapIcon size={112} color={COLORS.goldLight} />
      </div>

      {/* Hook Question */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${interpolate(questionSpring, [0, 1], [48, 0])}px)`,
          opacity: questionSpring,
          maxWidth: 920,
          padding: "8px 16px",
        }}
      >
        <h1
          dir="rtl"
          style={{
            margin: 0,
            color: COLORS.white,
            fontSize: 72,
            fontWeight: 900,
            lineHeight: 1.42,
            textShadow: "0 8px 28px rgba(0, 0, 0, 0.38)",
          }}
        >
          وليدك في السنة الثالثة ابتدائي؟
        </h1>
      </div>

      {/* Solution Hook Card */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${interpolate(solutionSpring, [0, 1], [52, 0])}px) scale(${interpolate(
            solutionSpring,
            [0, 1],
            [0.92, 1]
          )})`,
          opacity: solutionSpring,
          width: "100%",
          maxWidth: 900,
          backgroundColor: COLORS.glassBg,
          borderRadius: 36,
          padding: "42px 48px",
          border: `3px solid ${COLORS.goldLight}`,
          boxShadow: "0 24px 64px rgba(2, 44, 34, 0.45)",
        }}
      >
        <p
          dir="rtl"
          style={{
            margin: 0,
            color: COLORS.emeraldDark,
            fontSize: 58,
            fontWeight: 900,
            lineHeight: 1.45,
          }}
        >
          خلي المراجعة سهلة وممتعة!
        </p>

        {/* Animated gold accent bar */}
        <div
          style={{
            marginTop: 24,
            marginLeft: "auto",
            marginRight: "auto",
            height: 10,
            width: `${interpolate(underlineProgress, [0, 1], [0, 62])}%`,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.goldDark}, ${COLORS.goldBright}, ${COLORS.goldLight})`,
          }}
        />
      </div>
    </div>
  );
};
