"use client";

import type { WorkArtId } from "@/data/platform-works";

interface OceanPosterArtProps {
  art: WorkArtId;
  accentFrom: string;
  accentTo: string;
  isActive: boolean;
}

/**
 * Full-bleed vertical cinematic movie-poster artwork styled for the Deep Sea theme.
 */
export function OceanPosterArt({
  art,
  accentFrom,
  accentTo,
  isActive,
}: OceanPosterArtProps) {
  return (
    <div
      className="absolute inset-0 overflow-hidden"
      style={{
        background: `radial-gradient(circle at 50% 24%, ${accentFrom} 0%, ${accentTo} 52%, #031524 100%)`,
      }}
    >
      {/* Underwater diagonal light shafts inside poster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/4 h-64 w-36 -rotate-12 bg-white/15 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 right-0 h-44 w-44 rounded-full blur-3xl"
        style={{ background: accentFrom, opacity: isActive ? 0.32 : 0.14 }}
      />

      {/* Subtle sonar rings background texture */}
      <svg
        aria-hidden="true"
        viewBox="0 0 300 420"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        fill="none"
      >
        <circle cx="150" cy="170" r="115" stroke="white" strokeDasharray="3 7" />
        <circle cx="150" cy="170" r="78" stroke="white" strokeOpacity="0.6" />
        <circle cx="48" cy="92" r="3" fill="white" fillOpacity="0.6" />
        <circle cx="244" cy="128" r="2.2" fill="white" fillOpacity="0.5" />
        <circle cx="72" cy="252" r="2.5" fill="white" fillOpacity="0.4" />
        <circle cx="228" cy="236" r="3.5" fill="white" fillOpacity="0.45" />
      </svg>

      {/* Center hero emblem illustration */}
      <div
        className={`absolute inset-x-0 top-[15%] flex items-center justify-center transition-transform duration-500 ${
          isActive ? "scale-105" : "scale-95 opacity-85"
        }`}
      >
        <PosterCenterpiece art={art} />
      </div>

      {/* Cinematic bottom dark scrim for razor-sharp white poster typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020E19] via-[#031626]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#020E19]/60 to-transparent"
      />
    </div>
  );
}

function PosterCenterpiece({ art }: { art: WorkArtId }) {
  switch (art) {
    case "assets":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          <rect x="26" y="34" width="128" height="98" rx="18" fill="white" fillOpacity="0.16" stroke="white" strokeOpacity="0.7" strokeWidth="2.5" />
          <circle cx="64" cy="68" r="12" fill="#FDE047" />
          <path d="M38 118 L76 78 L104 102 L122 86 L142 118 Z" fill="#E0F7FA" fillOpacity="0.92" />
          <rect x="52" y="142" width="76" height="8" rx="4" fill="#69E4E2" fillOpacity="0.75" />
        </svg>
      );

    case "scanner":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          <circle cx="90" cy="90" r="62" stroke="white" strokeOpacity="0.35" strokeWidth="2" />
          <circle cx="90" cy="90" r="42" stroke="white" strokeOpacity="0.65" strokeWidth="2" />
          <circle cx="90" cy="90" r="22" stroke="#69E4E2" strokeWidth="2.5" />
          <path d="M90 90 L138 46 A62 62 0 0 1 152 88 Z" fill="#69E4E2" fillOpacity="0.28" />
          <line x1="90" y1="90" x2="138" y2="46" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="138" cy="46" r="6" fill="#FDE047" />
          <circle cx="90" cy="90" r="5" fill="white" />
        </svg>
      );

    case "quiz":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          <circle cx="90" cy="88" r="54" fill="white" fillOpacity="0.16" stroke="white" strokeOpacity="0.78" strokeWidth="3" />
          <text
            x="90"
            y="108"
            textAnchor="middle"
            fontSize="68"
            fontWeight="800"
            fill="white"
            fontFamily="system-ui, sans-serif"
          >
            ?
          </text>
          <circle cx="132" cy="48" r="10" fill="#FDE047" />
        </svg>
      );

    case "tts":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          {[26, 42, 58, 74, 90, 106, 122, 138, 154].map((x, i) => {
            const h = [26, 48, 72, 98, 114, 94, 68, 44, 24][i];
            return (
              <rect
                key={x}
                x={x - 4}
                y={90 - h / 2}
                width="8"
                height={h}
                rx="4"
                fill={i === 4 ? "#FEF08A" : "white"}
                fillOpacity={i === 4 ? 1 : 0.85}
              />
            );
          })}
        </svg>
      );

    case "vision":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          <path d="M34 62 V38 H58 M122 38 H146 V62 M146 118 V142 H122 M58 142 H34 V118" stroke="white" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="90" cy="90" r="28" fill="white" fillOpacity="0.14" stroke="#69E4E2" strokeWidth="3.5" />
          <circle cx="90" cy="90" r="8" fill="#FDE047" />
          <line x1="90" y1="50" x2="90" y2="130" stroke="white" strokeOpacity="0.65" strokeWidth="2" />
          <line x1="50" y1="90" x2="130" y2="90" stroke="white" strokeOpacity="0.65" strokeWidth="2" />
        </svg>
      );

    case "chess":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={34 + c * 28}
                y={34 + r * 28}
                width="28"
                height="28"
                rx="3"
                fill={(r + c) % 2 === 0 ? "rgba(255,255,255,0.88)" : "rgba(4,24,42,0.45)"}
              />
            ))
          )}
          <circle cx="104" cy="76" r="14" fill="#69E4E2" stroke="#031929" strokeWidth="2.5" />
        </svg>
      );

    case "webamp":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          {[32, 50, 68, 86, 104, 122, 140].map((x, i) => {
            const h = [38, 82, 60, 98, 72, 52, 84][i];
            return (
              <rect
                key={x}
                x={x - 5}
                y={138 - h}
                width="10"
                height={h}
                rx="5"
                fill={i === 3 ? "#69E4E2" : "white"}
                fillOpacity={0.9}
              />
            );
          })}
          <circle cx="140" cy="40" r="10" fill="#FDE047" />
        </svg>
      );

    case "snake":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          <path
            d="M36 128 H94 V92 H64 V54 H138"
            stroke="#7EF5F2"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="138" cy="54" r="7" fill="#031929" />
          <circle cx="128" cy="118" r="11" fill="#FDE047" />
        </svg>
      );

    case "crossword":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const blk = (r === c && r !== 1) || (r === 0 && c === 3) || (r === 3 && c === 0);
              const hi = r === 1;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={34 + c * 28}
                  y={34 + r * 28}
                  width="24"
                  height="24"
                  rx="4"
                  fill={blk ? "#041626" : hi ? "#69E4E2" : "rgba(255,255,255,0.92)"}
                />
              );
            })
          )}
        </svg>
      );

    case "monolith":
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          <rect x="38" y="38" width="26" height="26" rx="5" fill="#4CE6E0" />
          <rect x="68" y="38" width="26" height="26" rx="5" fill="#4CE6E0" />
          <rect x="98" y="38" width="26" height="26" rx="5" fill="#4CE6E0" />
          <rect x="68" y="68" width="26" height="26" rx="5" fill="#38BDF8" />
          <rect x="68" y="98" width="26" height="26" rx="5" fill="white" fillOpacity="0.92" />
          <rect x="98" y="98" width="26" height="26" rx="5" fill="white" fillOpacity="0.92" />
          <rect x="128" y="98" width="26" height="26" rx="5" fill="#FFD166" />
        </svg>
      );

    case "mediavault":
    default:
      return (
        <svg viewBox="0 0 180 180" className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(2,15,27,0.65)]" fill="none">
          <rect x="30" y="42" width="120" height="92" rx="20" fill="white" fillOpacity="0.16" stroke="white" strokeOpacity="0.78" strokeWidth="3" />
          <circle cx="90" cy="88" r="28" fill="white" fillOpacity="0.92" />
          <polygon points="82,74 82,102 106,88" fill="#0369A1" />
        </svg>
      );
  }
}
