import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, LAYOUT } from "../styles/theme";

const PARTICLES = [
  { x: 140, y: 280, size: 10, speed: 0.9, phase: 0.2 },
  { x: 920, y: 360, size: 14, speed: 0.7, phase: 1.4 },
  { x: 210, y: 780, size: 8, speed: 1.1, phase: 2.3 },
  { x: 870, y: 920, size: 12, speed: 0.8, phase: 0.8 },
  { x: 160, y: 1380, size: 11, speed: 1.0, phase: 3.1 },
  { x: 910, y: 1520, size: 9, speed: 0.85, phase: 4.0 },
  { x: 540, y: 210, size: 7, speed: 1.2, phase: 2.0 },
  { x: 480, y: 1680, size: 13, speed: 0.75, phase: 5.1 },
];

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const orb1X = interpolate(frame, [0, durationInFrames], [-80, 140]);
  const orb1Y = interpolate(frame, [0, durationInFrames], [-60, 120]);
  const orb2X = interpolate(frame, [0, durationInFrames], [90, -110]);
  const orb2Y = interpolate(frame, [0, durationInFrames], [60, -120]);
  const patternRotation = interpolate(frame, [0, durationInFrames], [0, 18]);
  const progressWidth = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${COLORS.emeraldDarkest} 0%, ${COLORS.emeraldDark} 46%, #033D2E 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Top-right warm golden ambient glow */}
      <div
        style={{
          position: "absolute",
          top: -180 + orb1Y,
          right: -180 + orb1X,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(245, 158, 11, 0.24) 0%, rgba(245, 158, 11, 0.06) 45%, rgba(245, 158, 11, 0) 72%)",
        }}
      />

      {/* Bottom-left bright emerald ambient glow */}
      <div
        style={{
          position: "absolute",
          bottom: -220 + orb2Y,
          left: -200 + orb2X,
          width: 820,
          height: 820,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.28) 0%, rgba(16, 185, 129, 0.08) 46%, rgba(16, 185, 129, 0) 72%)",
        }}
      />

      {/* Subtle geometric 8-point rosette motif */}
      <svg
        width={LAYOUT.width}
        height={LAYOUT.height}
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.065,
        }}
      >
        <g
          transform={`translate(540 960) rotate(${patternRotation}) translate(-540 -960)`}
          stroke={COLORS.goldLight}
          strokeWidth={1.6}
          fill="none"
        >
          <circle cx="540" cy="960" r="460" />
          <circle cx="540" cy="960" r="640" strokeDasharray="12 14" />
          <rect x="215" y="635" width="650" height="650" />
          <rect
            x="215"
            y="635"
            width="650"
            height="650"
            transform="rotate(45 540 960)"
          />
          <rect
            x="300"
            y="720"
            width="480"
            height="480"
            transform="rotate(22.5 540 960)"
          />
        </g>
      </svg>

      {/* Soft floating golden sparkles */}
      {PARTICLES.map((p, idx) => {
        const floatY = Math.sin((frame * 0.04 * p.speed) + p.phase) * 24;
        const opacity = 0.25 + 0.35 * ((Math.sin(frame * 0.06 + p.phase) + 1) / 2);
        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: p.x,
              top: p.y + floatY,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: idx % 2 === 0 ? COLORS.goldLight : COLORS.emeraldSoft,
              opacity,
              boxShadow: `0 0 ${p.size * 2}px ${
                idx % 2 === 0 ? "rgba(251, 191, 36, 0.55)" : "rgba(167, 243, 208, 0.45)"
              }`,
            }}
          />
        );
      })}

      {/* Decorative subtle top & bottom golden hairline frames */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: 64,
          right: 64,
          height: 8,
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.14)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${progressWidth}%`,
            marginLeft: "auto",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.goldBright}, ${COLORS.goldLight})`,
            boxShadow: "0 0 14px rgba(251, 191, 36, 0.7)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
