import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AudioWaveIcon, BooksStackIcon, QuizTrophyIcon } from "../components/Icons";
import { COLORS, sceneContainerStyle } from "../styles/theme";

export const Scene3Features: React.FC = () => {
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

  const card1Spring = spring({
    frame: frame - 16,
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  const card2Spring = spring({
    frame: frame - 52,
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  const card3Spring = spring({
    frame: frame - 88,
    fps,
    config: { damping: 14, stiffness: 105 },
  });

  const subjectsCount = Math.round(
    interpolate(frame, [20, 62], [0, 8], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  const audioCount = Math.round(
    interpolate(frame, [56, 125], [0, 1267], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  const quizScore = Math.round(
    interpolate(frame, [94, 148], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    })
  );

  const cards = [
    {
      springVal: card1Spring,
      counter: `${subjectsCount}`,
      counterLabel: "مواد",
      title: "8 مواد دراسية مع الكتب المدرسية",
      sub: "دروس منظمة وواضحة لجميع المواد الأساسية",
      icon: <BooksStackIcon size={66} color={COLORS.emeraldPrimary} />,
    },
    {
      springVal: card2Spring,
      counter: `+${audioCount}`,
      counterLabel: "صوتية",
      title: "+1267 ملف صوتي ومدرب قراءة",
      sub: "نطق سليم يساعد التلميذ على إتقان القراءة",
      icon: <AudioWaveIcon size={66} color={COLORS.emeraldPrimary} pulse={frame * 0.22} />,
    },
    {
      springVal: card3Spring,
      counter: `${quizScore}%`,
      counterLabel: "تفاعل",
      title: "اختبارات تفاعلية تقوي مستوى التلميذ",
      sub: "تقييم فوري يشجع الطفل على التفوق",
      icon: <QuizTrophyIcon size={66} color={COLORS.emeraldPrimary} />,
    },
  ];

  return (
    <div
      dir="rtl"
      style={{
        ...sceneContainerStyle,
        opacity: exitOpacity,
        gap: 34,
      }}
    >
      {/* Scene Heading */}
      <div
        dir="rtl"
        style={{
          transform: `translateY(${interpolate(headerSpring, [0, 1], [-30, 0])}px)`,
          opacity: headerSpring,
          marginBottom: 8,
        }}
      >
        <div
          dir="rtl"
          style={{
            display: "inline-block",
            backgroundColor: "rgba(251, 191, 36, 0.18)",
            border: `2px solid ${COLORS.goldBorder}`,
            borderRadius: 999,
            padding: "10px 32px",
            color: COLORS.goldLight,
            fontSize: 30,
            fontWeight: 800,
            marginBottom: 18,
          }}
        >
          مميزات استثنائية للتلميذ
        </div>
        <h2
          dir="rtl"
          style={{
            margin: 0,
            color: COLORS.white,
            fontSize: 58,
            fontWeight: 900,
            lineHeight: 1.38,
            textShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
          }}
        >
          كل ما يحتاجه في تطبيق واحد
        </h2>
      </div>

      {/* 3 Animated Feature Cards */}
      <div
        dir="rtl"
        style={{
          width: "100%",
          maxWidth: 936,
          display: "flex",
          flexDirection: "column",
          gap: 30,
        }}
      >
        {cards.map((card, index) => {
          const translateX = interpolate(card.springVal, [0, 1], [110, 0]);
          return (
            <div
              key={index}
              dir="rtl"
              style={{
                transform: `translateX(${translateX}px) scale(${interpolate(
                  card.springVal,
                  [0, 1],
                  [0.94, 1]
                )})`,
                opacity: card.springVal,
                backgroundColor: COLORS.glassBg,
                borderRadius: 34,
                padding: "32px 34px",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 26,
                border: `3px solid ${COLORS.goldLight}`,
                boxShadow: "0 20px 50px rgba(2, 44, 34, 0.42)",
              }}
            >
              {/* Icon Badge */}
              <div
                style={{
                  flexShrink: 0,
                  width: 112,
                  height: 112,
                  borderRadius: 28,
                  backgroundColor: COLORS.emeraldTint,
                  border: `2px solid ${COLORS.emeraldSoft}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {card.icon}
              </div>

              {/* Arabic Feature Copy */}
              <div
                dir="rtl"
                style={{
                  flex: 1,
                  textAlign: "right",
                  paddingLeft: 8,
                }}
              >
                <div
                  dir="rtl"
                  style={{
                    color: COLORS.emeraldDarkest,
                    fontSize: 40,
                    fontWeight: 900,
                    lineHeight: 1.38,
                    marginBottom: 8,
                  }}
                >
                  {card.title}
                </div>
                <div
                  dir="rtl"
                  style={{
                    color: COLORS.inkMuted,
                    fontSize: 28,
                    fontWeight: 600,
                    lineHeight: 1.4,
                  }}
                >
                  {card.sub}
                </div>
              </div>

              {/* Animated Counter Pill */}
              <div
                style={{
                  flexShrink: 0,
                  minWidth: 156,
                  borderRadius: 24,
                  background: `linear-gradient(155deg, ${COLORS.emeraldPrimary}, ${COLORS.emeraldDark})`,
                  padding: "16px 18px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 10px 24px rgba(4, 120, 87, 0.28)",
                }}
              >
                <span
                  dir="ltr"
                  style={{
                    color: COLORS.goldLight,
                    fontSize: 42,
                    fontWeight: 900,
                    lineHeight: 1.15,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {card.counter}
                </span>
                <span
                  dir="rtl"
                  style={{
                    color: COLORS.emeraldTint,
                    fontSize: 22,
                    fontWeight: 700,
                    marginTop: 4,
                  }}
                >
                  {card.counterLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
