import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ChildSafeShieldIcon, FreeGiftIcon, OfflineIcon } from "../components/Icons";
import { COLORS, sceneContainerStyle } from "../styles/theme";

export const Scene4TrustBadges: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [durationInFrames - 14, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const headerSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 115 },
  });

  const badges = [
    {
      delay: 14,
      title: "يخدم 100% بلا أنترنت (أوفلاين)",
      subtitle: "يراجع وليدك في أي وقت وبلا استهلاك للأنترنت",
      icon: <OfflineIcon size={68} color={COLORS.goldLight} />,
      accent: COLORS.goldBright,
    },
    {
      delay: 44,
      title: "مجاني تماماً",
      subtitle: "بدون اشتراكات ولا مصاريف مخفية — متاح للجميع",
      icon: <FreeGiftIcon size={68} color={COLORS.goldLight} />,
      accent: COLORS.emeraldBright,
    },
    {
      delay: 74,
      title: "بدون أي إعلانات — آمن 100% للأطفال",
      subtitle: "بيئة تعليمية نظيفة تحمي تركيز تلميذك",
      icon: <ChildSafeShieldIcon size={68} color={COLORS.emeraldBright} />,
      accent: COLORS.goldLight,
    },
  ];

  return (
    <div
      dir="rtl"
      style={{
        ...sceneContainerStyle,
        opacity: exitOpacity,
        gap: 36,
      }}
    >
      {/* Header */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-28, 0])}px)`,
          opacity: headerSpring,
        }}
      >
        <div
          dir="rtl"
          style={{
            display: "inline-block",
            backgroundColor: "rgba(16, 185, 129, 0.2)",
            border: `2px solid ${COLORS.emeraldBright}`,
            borderRadius: 999,
            padding: "10px 34px",
            color: COLORS.emeraldSoft,
            fontSize: 30,
            fontWeight: 800,
            marginBottom: 18,
          }}
        >
          ثقة وأمان لكل عائلة جزائرية
        </div>
        <h2
          dir="rtl"
          style={{
            margin: 0,
            color: COLORS.white,
            fontSize: 60,
            fontWeight: 900,
            lineHeight: 1.38,
            textShadow: "0 8px 26px rgba(0, 0, 0, 0.36)",
          }}
        >
          علاش الأولياء يختاروه؟
        </h2>
      </div>

      {/* Trust Badge Stack */}
      <div
        dir="rtl"
        style={{
          width: "100%",
          maxWidth: 930,
          display: "flex",
          flexDirection: "column",
          gap: 32,
        }}
      >
        {badges.map((badge, index) => {
          const itemSpring = spring({
            frame: frame - badge.delay,
            fps,
            config: { damping: 13, stiffness: 110 },
          });

          const checkSpring = spring({
            frame: frame - badge.delay - 12,
            fps,
            config: { damping: 10, stiffness: 140 },
          });

          return (
            <div
              key={index}
              dir="rtl"
              style={{
                transform: `translateY(${interpolate(itemSpring, [0, 1], [60, 0])}px) scale(${interpolate(
                  itemSpring,
                  [0, 1],
                  [0.9, 1]
                )})`,
                opacity: itemSpring,
                background: `linear-gradient(135deg, rgba(6, 78, 59, 0.88), rgba(2, 44, 34, 0.92))`,
                borderRadius: 36,
                padding: "36px 38px",
                border: `3px solid ${badge.accent}`,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 28,
                boxShadow: "0 22px 54px rgba(0, 0, 0, 0.42)",
              }}
            >
              {/* Icon Circle */}
              <div
                style={{
                  flexShrink: 0,
                  width: 118,
                  height: 118,
                  borderRadius: 32,
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  border: `2px solid ${COLORS.whiteBorder}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {badge.icon}
              </div>

              {/* Copy */}
              <div
                dir="rtl"
                style={{
                  flex: 1,
                  textAlign: "right",
                  paddingLeft: 10,
                }}
              >
                <div
                  dir="rtl"
                  style={{
                    color: COLORS.white,
                    fontSize: 42,
                    fontWeight: 900,
                    lineHeight: 1.4,
                    marginBottom: 8,
                  }}
                >
                  {badge.title}
                </div>
                <div
                  dir="rtl"
                  style={{
                    color: COLORS.emeraldSoft,
                    fontSize: 28,
                    fontWeight: 600,
                    lineHeight: 1.45,
                  }}
                >
                  {badge.subtitle}
                </div>
              </div>

              {/* Pop-in Verified Seal */}
              <div
                style={{
                  flexShrink: 0,
                  width: 64,
                  height: 64,
                  borderRadius: "50%",
                  backgroundColor: COLORS.goldBright,
                  color: COLORS.emeraldDarkest,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 36,
                  fontWeight: 900,
                  transform: `scale(${checkSpring})`,
                  boxShadow: "0 8px 20px rgba(245, 158, 11, 0.4)",
                }}
              >
                ✓
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
