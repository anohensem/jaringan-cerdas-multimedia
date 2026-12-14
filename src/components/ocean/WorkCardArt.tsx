"use client";

import type { WorkArtId } from "@/data/platform-works";

interface WorkCardArtProps {
  art: WorkArtId;
  number: string;
  accentFrom: string;
  accentTo: string;
}

export function WorkCardArt({
  art,
  number,
  accentFrom,
  accentTo,
}: WorkCardArtProps) {
  return (
    <div
      className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-xl"
      style={{
        background: `linear-gradient(135deg, ${accentFrom} 0%, ${accentTo} 100%)`,
      }}
    >
      {/* Subtle underwater light sheen inside icon tile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/20 blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 -left-6 h-20 w-20 rounded-full bg-[#02121f]/25 blur-lg"
      />

      {/* Crisp Number Badge */}
      <span className="absolute left-2.5 top-2 rounded-md bg-[#041521]/45 px-2 py-0.5 font-mono text-xs font-semibold text-white/95 backdrop-blur-sm">
        {number}
      </span>

      <ArtGlyph art={art} />
    </div>
  );
}

function ArtGlyph({ art }: { art: WorkArtId }) {
  switch (art) {
    case "assets":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          <rect x="20" y="14" width="80" height="62" rx="10" fill="white" fillOpacity="0.95" />
          <circle cx="44" cy="34" r="7" fill="#F59E0B" />
          <path d="M26 68 L52 44 L70 58 L82 48 L94 68 Z" fill="#0284C7" />
        </svg>
      );
    case "scanner":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          <circle cx="60" cy="45" r="32" stroke="white" strokeOpacity="0.45" strokeWidth="2" />
          <circle cx="60" cy="45" r="21" stroke="white" strokeOpacity="0.65" strokeWidth="2" />
          <circle cx="60" cy="45" r="10" stroke="white" strokeWidth="2" />
          <line x1="60" y1="45" x2="86" y2="22" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <circle cx="86" cy="22" r="4" fill="#FEF08A" />
        </svg>
      );
    case "quiz":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          <circle cx="60" cy="45" r="30" fill="white" fillOpacity="0.95" />
          <text
            x="60"
            y="57"
            textAnchor="middle"
            fontSize="38"
            fontWeight="800"
            fill="#1D4ED8"
            fontFamily="system-ui, sans-serif"
          >
            ?
          </text>
        </svg>
      );
    case "tts":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          {[18, 28, 38, 48, 58, 68, 78, 88, 98].map((x, i) => {
            const h = [18, 30, 44, 58, 66, 56, 42, 28, 16][i];
            return (
              <rect
                key={x}
                x={x}
                y={45 - h / 2}
                width="6"
                height={h}
                rx="3"
                fill="white"
                fillOpacity={i === 4 ? 1 : 0.85}
              />
            );
          })}
        </svg>
      );
    case "vision":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          <path d="M24 32 V20 H36 M84 20 H96 V32 M96 58 V70 H84 M36 70 H24 V58" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="60" cy="45" r="15" stroke="white" strokeWidth="3" />
          <line x1="60" y1="24" x2="60" y2="66" stroke="white" strokeWidth="2.2" />
          <line x1="39" y1="45" x2="81" y2="45" stroke="white" strokeWidth="2.2" />
        </svg>
      );
    case "chess":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={20 + c * 16}
                y={13 + r * 16}
                width="16"
                height="16"
                fill={(r + c) % 2 === 0 ? "white" : "rgba(4,21,33,0.35)"}
                rx="2"
              />
            ))
          )}
        </svg>
      );
    case "webamp":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          {[18, 30, 42, 54, 66, 78, 90].map((x, i) => {
            const h = [24, 48, 36, 56, 40, 30, 46][i];
            return (
              <rect
                key={x}
                x={x}
                y={74 - h}
                width="8"
                height={h}
                rx="4"
                fill="white"
                fillOpacity="0.92"
              />
            );
          })}
          <circle cx="94" cy="20" r="7" fill="#FDE047" />
        </svg>
      );
    case "snake":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          <path
            d="M24 66 H62 V45 H46 V24 H92"
            stroke="white"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="92" cy="24" r="5" fill="#022C22" />
          <circle cx="84" cy="62" r="6" fill="#FDE047" />
        </svg>
      );
    case "crossword":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const dark = (r === c) || (r === 0 && c === 4) || (r === 3 && c === 1);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={22 + c * 15}
                  y={15 + r * 15}
                  width="13"
                  height="13"
                  rx="2"
                  fill={dark ? "#0F172A" : "white"}
                />
              );
            })
          )}
        </svg>
      );
    case "monolith":
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          <rect x="26" y="20" width="16" height="16" rx="3" fill="white" />
          <rect x="44" y="20" width="16" height="16" rx="3" fill="white" />
          <rect x="62" y="20" width="16" height="16" rx="3" fill="white" />
          <rect x="44" y="38" width="16" height="16" rx="3" fill="white" />
          <rect x="44" y="56" width="16" height="16" rx="3" fill="white" fillOpacity="0.88" />
          <rect x="62" y="56" width="16" height="16" rx="3" fill="white" fillOpacity="0.88" />
          <rect x="80" y="56" width="16" height="16" rx="3" fill="#FEF08A" />
        </svg>
      );
    case "mediavault":
    default:
      return (
        <svg viewBox="0 0 120 90" className="h-20 w-24" fill="none">
          <rect x="22" y="18" width="76" height="54" rx="12" fill="white" fillOpacity="0.95" />
          <polygon points="52,33 52,57 74,45" fill="#0284C7" />
        </svg>
      );
  }
}
