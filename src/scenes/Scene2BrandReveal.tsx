import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AppEmblemIcon } from "../components/Icons";
import { COLORS, sceneContainerStyle } from "../styles/theme";

export const Scene2BrandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const emblemSpring = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 115 },
  });

  const labelSpring = spring({
    frame: frame - 8,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const titleSpring = spring({
    frame: frame - 14,
    fps,
    config: { damping: 14, stiffness: 110 },
  });

  const subtitleSpring = spring({
    frame: frame - 22,
    fps,
    config: { damping: 15, stiffness: 105 },
  });

  const pillsSpring = spring({
    frame: frame - 36,
    fps,
    config: { damping: 15, stiffness: 105 },
  });

  const glowScale = 1 + Math.sin(frame * 0.09) * 0.04;

  return (
    <div
      dir="rtl"
      style={{
        ...sceneContainerStyle,
        opacity: exitOpacity,
        gap: 36,
      }}
    >
      {/* Glowing App Icon Emblem */}
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${emblemSpring})`,
          opacity: emblemSpring,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 310,
            height: 310,
            borderRadius: "50%",
            transform: `scale(${glowScale})`,
            background:
              "radial-gradient(circle, rgba(251, 191, 36, 0.34) 0%, rgba(251, 191, 36, 0.06) 58%, rgba(251, 191, 36, 0) 75%)",
          }}
        />
        <div
          style={{
            position: "relative",
            borderRadius: 56,
            padding: 14,
            background: "rgba(255, 255, 255, 0.08)",
            border: `2px solid ${COLORS.goldBorder}`,
            boxShadow: "0 28px 72px rgba(0, 0, 0, 0.45)",
          }}
        >
          <AppEmblemIcon size={228} />
        </div>
      </div>

      {/* Reveal Tag */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${interpolate(labelSpring, [0, 1], [24, 0])}px)`,
          opacity: labelSpring,
          backgroundColor: COLORS.goldBright,
          color: COLORS.emeraldDarkest,
          fontSize: 32,
          fontWeight: 900,
          padding: "12px 36px",
          borderRadius: 999,
          boxShadow: "0 10px 28px rgba(245, 158, 11, 0.35)",
        }}
      >
        تطبيق تعليمي جزائري متكامل
      </div>

      {/* Main Brand Title */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${interpolate(titleSpring, [0, 1], [36, 0])}px)`,
          opacity: titleSpring,
          maxWidth: 940,
          padding: "4px 16px",
        }}
      >
        <h1
          dir="rtl"
          style={{
            margin: 0,
            color: COLORS.white,
            fontSize: 66,
            fontWeight: 900,
            lineHeight: 1.42,
            textShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
          }}
        >
          تطبيق مدرسة الاخوة :
          <br />
          <span style={{ color: COLORS.goldLight }}>م.آدم وعبد الرحمان</span>
        </h1>
      </div>

      {/* Subtitle Frosted Card */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${interpolate(subtitleSpring, [0, 1], [38, 0])}px)`,
          opacity: subtitleSpring,
          width: "100%",
          maxWidth: 910,
          backgroundColor: COLORS.glassBg,
          borderRadius: 32,
          padding: "34px 44px",
          borderRight: `12px solid ${COLORS.goldBright}`,
          boxShadow: "0 22px 54px rgba(0, 0, 0, 0.34)",
        }}
      >
        <p
          dir="rtl"
          style={{
            margin: 0,
            color: COLORS.emeraldDark,
            fontSize: 44,
            fontWeight: 800,
            lineHeight: 1.5,
          }}
        >
          رفيق تلميذ السنة الثالثة ابتدائي وفق المنهاج الجزائري
        </p>
      </div>

      {/* Curriculum Badges Row */}
      <div
        dir="rtl"
        style={{
          display: "flex",
          flexDirection: "row",
          gap: 20,
          flexWrap: "wrap",
          justifyContent: "center",
          transform: `translateY(${interpolate(pillsSpring, [0, 1], [24, 0])}px)`,
          opacity: pillsSpring,
        }}
      >
        {["الجيل الثاني", "دروس مبسطة", "تصميم سهل للتلميذ"].map((tag) => (
          <div
            key={tag}
            dir="rtl"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.12)",
              border: `1.5px solid ${COLORS.whiteBorder}`,
              borderRadius: 999,
              padding: "14px 30px",
              color: COLORS.emeraldTint,
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            ✦ {tag}
          </div>
        ))}
      </div>
    </div>
  );
};
