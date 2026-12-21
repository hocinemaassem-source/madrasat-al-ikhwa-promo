import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AlgeriaRibbonEmblem, AppEmblemIcon, DownloadIcon } from "../components/Icons";
import { COLORS, sceneContainerStyle } from "../styles/theme";

export const Scene5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 115 },
  });

  const ctaSpring = spring({
    frame: frame - 12,
    fps,
    config: { damping: 12, stiffness: 110 },
  });

  const commentSpring = spring({
    frame: frame - 28,
    fps,
    config: { damping: 13, stiffness: 115 },
  });

  const giftSpring = spring({
    frame: frame - 44,
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  const pulseScale = 1 + Math.sin(frame * 0.16) * 0.035;
  const pointerBounce = Math.sin(frame * 0.22) * 12;

  return (
    <div
      dir="rtl"
      style={{
        ...sceneContainerStyle,
        gap: 40,
      }}
    >
      {/* Mini App Emblem + Brand Reminder */}
      <div
        dir="rtl"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          transform: `scale(${logoSpring})`,
          opacity: logoSpring,
        }}
      >
        <AppEmblemIcon size={160} />
        <div
          dir="rtl"
          style={{
            color: COLORS.emeraldTint,
            fontSize: 38,
            fontWeight: 800,
            lineHeight: 1.4,
          }}
        >
          مدرسة الاخوة : م.آدم وعبد الرحمان
        </div>
      </div>

      {/* Main CTA Pulsing Gold Button */}
      <div
        dir="rtl"
        style={{
          width: "100%",
          maxWidth: 910,
          transform: `translateY(${interpolate(ctaSpring, [0, 1], [48, 0])}px) scale(${
            ctaSpring * pulseScale
          })`,
          opacity: ctaSpring,
          borderRadius: 40,
          background: `linear-gradient(135deg, ${COLORS.goldPale} 0%, ${COLORS.goldLight} 45%, ${COLORS.goldBright} 100%)`,
          padding: "42px 46px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 24,
          boxShadow:
            "0 26px 68px rgba(245, 158, 11, 0.45), 0 0 0 6px rgba(254, 243, 199, 0.25)",
        }}
      >
        <DownloadIcon size={62} color={COLORS.emeraldDarkest} />
        <span
          dir="rtl"
          style={{
            color: COLORS.emeraldDarkest,
            fontSize: 60,
            fontWeight: 900,
            lineHeight: 1.35,
          }}
        >
          حمّل التطبيق مجاناً الآن!
        </span>
      </div>

      {/* First Comment Pointer Card */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${
            interpolate(commentSpring, [0, 1], [34, 0]) + pointerBounce
          }px)`,
          opacity: commentSpring,
          backgroundColor: COLORS.glassBg,
          borderRadius: 30,
          padding: "26px 52px",
          border: `3px solid ${COLORS.emeraldBright}`,
          boxShadow: "0 18px 46px rgba(0, 0, 0, 0.34)",
        }}
      >
        <span
          dir="rtl"
          style={{
            color: COLORS.emeraldDark,
            fontSize: 48,
            fontWeight: 900,
            lineHeight: 1.4,
          }}
        >
          الرابط في أول تعليق 👇
        </span>
      </div>

      {/* Souk Naamane & Algeria Gift Badge */}
      <div
        dir="rtl"
        style={{
          marginTop: 12,
          transform: `translateY(${interpolate(giftSpring, [0, 1], [40, 0])}px) scale(${interpolate(
            giftSpring,
            [0, 1],
            [0.92, 1]
          )})`,
          opacity: giftSpring,
          width: "100%",
          maxWidth: 910,
          background:
            "linear-gradient(135deg, rgba(6, 78, 59, 0.92), rgba(4, 120, 87, 0.86))",
          border: `3px solid ${COLORS.goldLight}`,
          borderRadius: 34,
          padding: "30px 38px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
          boxShadow: "0 20px 52px rgba(0, 0, 0, 0.38)",
        }}
      >
        <AlgeriaRibbonEmblem size={58} />
        <span
          dir="rtl"
          style={{
            color: COLORS.white,
            fontSize: 39,
            fontWeight: 800,
            lineHeight: 1.45,
          }}
        >
          هدية لأولياء سوق نعمان وكل الجزائر
        </span>
      </div>
    </div>
  );
};
