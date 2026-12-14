"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  LayoutGrid,
  Palette,
  Play,
  Shuffle,
  Sparkles,
  Waves,
} from "lucide-react";
import {
  PLATFORM_WORKS,
  type PlatformWork,
  type WorkCategory,
} from "@/data/platform-works";
import {
  LivingOceanWallpaper,
  type OceanThemeId,
} from "@/components/ocean/LivingOceanWallpaper";
import { WorkCardArt } from "@/components/ocean/WorkCardArt";
import { LiveWorkRunnerModal } from "@/components/ocean/LiveWorkRunnerModal";

interface CardSlot {
  x: number;
  y: number;
  rotate: number;
  z: number;
}

const THEME_ORDER: Array<{ id: OceanThemeId; label: string }> = [
  { id: "coral", label: "Terumbu Karang" },
  { id: "abyss", label: "Laut Dalam" },
  { id: "twilight", label: "Senja Samudra" },
];

const CATEGORIES: Array<"Semua" | WorkCategory> = [
  "Semua",
  "Permainan",
  "AI & Alat",
  "Audio",
  "Web & Media",
];

function computeGridSlots(
  items: PlatformWork[],
  width: number,
  scattered: boolean,
  seed: number
): { slots: Record<string, CardSlot>; height: number; cardW: number } {
  const safeW = Math.max(width, 320);
  const cols =
    safeW >= 1140 ? 5 : safeW >= 880 ? 4 : safeW >= 620 ? 3 : 2;
  const gap = safeW >= 640 ? 22 : 14;
  const cardW = Math.min(
    228,
    Math.floor((safeW - gap * (cols + 1)) / cols)
  );
  const cardH = 264;
  const totalRowW = cols * cardW + (cols - 1) * gap;
  const startX = Math.max(gap, Math.floor((safeW - totalRowW) / 2));

  const slots: Record<string, CardSlot> = {};

  items.forEach((item, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);

    if (!scattered) {
      // Neat slightly organic game-card grid
      const tilt = ((index % 5) - 2) * 0.9;
      slots[item.id] = {
        x: startX + col * (cardW + gap),
        y: 22 + row * (cardH + gap),
        rotate: Number(tilt.toFixed(1)),
        z: index + 1,
      };
    } else {
      // Playfully scattered ocean deck (still fully visible inside arena)
      const s = (index + 1) * 7919 + seed * 3571;
      const r1 = Math.abs(Math.sin(s) * 10000) % 1;
      const r2 = Math.abs(Math.sin(s * 1.9 + 5) * 10000) % 1;
      const r3 = Math.abs(Math.sin(s * 2.7 + 11) * 10000) % 1;

      const maxX = Math.max(20, safeW - cardW - 24);
      const rows = Math.max(2, Math.ceil(items.length / cols));
      const areaH = rows * (cardH + gap) + 40;
      const maxY = Math.max(40, areaH - cardH - 20);

      slots[item.id] = {
        x: Math.round(16 + r1 * maxX),
        y: Math.round(16 + r2 * maxY),
        rotate: Number(((r3 - 0.5) * 14).toFixed(1)),
        z: index + 1,
      };
    }
  });

  const rows = Math.max(1, Math.ceil(items.length / cols));
  const height = rows * (cardH + gap) + 70;
  return { slots, height, cardW };
}

export function OceanPlatformClient() {
  const [themeIdx, setThemeIdx] = useState(0);
  const [activeCategory, setActiveCategory] = useState<"Semua" | WorkCategory>(
    "Semua"
  );
  const [activeWork, setActiveWork] = useState<PlatformWork | null>(null);
  const [scattered, setScattered] = useState(false);
  const [layoutSeed, setLayoutSeed] = useState(1);
  const [topZ, setTopZ] = useState(30);
  const [arenaWidth, setArenaWidth] = useState(1180);
  const [isMobileTouch, setIsMobileTouch] = useState(false);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<Record<string, { x: number; y: number }>>({});
  const dragDistRef = useRef<Record<string, number>>({});
  const [zMap, setZMap] = useState<Record<string, number>>({});

  const currentTheme = THEME_ORDER[themeIdx];

  useEffect(() => {
    const check = () => {
      setIsMobileTouch(window.innerWidth < 680);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const el = arenaRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect.width > 0) {
          setArenaWidth(entry.contentRect.width);
        }
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const filteredWorks = useMemo(() => {
    if (activeCategory === "Semua") return PLATFORM_WORKS;
    return PLATFORM_WORKS.filter((w) => w.category === activeCategory);
  }, [activeCategory]);

  const { slots, height: arenaHeight, cardW } = useMemo(
    () => computeGridSlots(filteredWorks, arenaWidth, scattered, layoutSeed),
    [filteredWorks, arenaWidth, scattered, layoutSeed]
  );

  const handleCycleTheme = () => {
    setThemeIdx((i) => (i + 1) % THEME_ORDER.length);
  };

  const handleArrange = useCallback(() => {
    setScattered(false);
    setLayoutSeed((s) => s + 1);
  }, []);

  const handleShuffle = useCallback(() => {
    setScattered(true);
    setLayoutSeed((s) => s + 1);
  }, []);

  const bringCardFront = (id: string) => {
    setTopZ((prev) => {
      const next = prev + 1;
      setZMap((m) => ({ ...m, [id]: next }));
      return next;
    });
  };

  const scrollToArena = () => {
    document.getElementById("arena")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen text-white">
      {/* FULL-SCREEN LIVING ANIMATED OCEAN WALLPAPER */}
      <LivingOceanWallpaper theme={currentTheme.id} />

      {/* TOP NAVIGATION BAR */}
      <header className="relative z-20 mx-auto flex max-w-7xl items-center justify-between px-5 pt-6 sm:px-8">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-cyan-200/25 bg-[#041D30]/55 px-4 py-2 backdrop-blur-md">
          <Compass className="h-4 w-4 text-cyan-300" />
          <span className="text-xs font-semibold tracking-wide text-cyan-50 sm:text-sm">
            Jaringan Cerdas Multimedia
          </span>
        </div>

        <button
          type="button"
          onClick={handleCycleTheme}
          className="inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-[#041D30]/60 px-4 py-2 text-xs font-semibold text-cyan-100 shadow-lg backdrop-blur-md transition hover:border-cyan-300 hover:bg-cyan-500/25 sm:text-sm"
        >
          <Palette className="h-4 w-4 text-cyan-300" />
          <span>Tema: {currentTheme.label}</span>
        </button>
      </header>

      {/* HERO SECTION — OCEAN GAME LOBBY */}
      <section className="relative z-10 mx-auto flex max-w-7xl flex-col justify-between gap-10 px-5 pb-14 pt-12 sm:px-8 md:flex-row md:items-center md:pb-20 md:pt-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/15 px-3.5 py-1 text-xs font-semibold text-cyan-100 backdrop-blur-md"
          >
            <Waves className="h-3.5 w-3.5 text-cyan-300" />
            Interactive Ocean Game & Multimedia Hub
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="font-serif text-5xl font-bold leading-[1.06] tracking-tight text-white drop-shadow-[0_4px_24px_rgba(3,20,35,0.65)] sm:text-6xl lg:text-7xl"
          >
            Platform{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-teal-200 to-sky-300 bg-clip-text text-transparent">
              Jaringan Cerdas
            </span>{" "}
            Multimedia
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-5 max-w-xl text-sm leading-relaxed text-cyan-50/90 drop-shadow sm:text-base"
          >
            Sebelas karya permainan, AI, audio, dan multimedia interaktif milik{" "}
            <strong className="text-white">M. Handriano Marceleno</strong>.
            Geser kartunya sesukamu di dunia laut ini, lalu klik kartu mana saja
            untuk langsung menjalankan programnya!
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={scrollToArena}
              className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3 text-sm font-bold text-[#031B2E] shadow-[0_10px_30px_-5px_rgba(56,189,248,0.65)] transition hover:scale-[1.03] hover:brightness-110"
            >
              <Play className="h-4 w-4 fill-[#031B2E]" />
              Mulai Main & Jelajahi
            </button>

            <span className="rounded-full border border-cyan-200/25 bg-[#041D30]/55 px-4 py-2.5 font-mono text-xs text-cyan-100 backdrop-blur-md">
              M. Handriano Marceleno · NIM 2390343079
            </span>
          </motion.div>
        </div>

        {/* Floating Circular Ocean Seal Badge (11 Works) */}
        <motion.button
          type="button"
          onClick={scrollToArena}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="group relative mx-auto flex h-36 w-36 shrink-0 items-center justify-center rounded-full border border-cyan-200/35 bg-[#041E33]/55 shadow-[0_0_40px_-8px_rgba(105,228,226,0.45)] backdrop-blur-md transition hover:scale-105 md:mx-0 sm:h-40 sm:w-40"
        >
          <svg
            viewBox="0 0 140 140"
            className="animate-spin-slow absolute inset-0 h-full w-full"
          >
            <defs>
              <path
                id="sealCirclePath"
                d="M 70, 70 m -52, 0 a 52,52 0 1,1 104,0 a 52,52 0 1,1 -104,0"
              />
            </defs>
            <text
              fill="#BAE6FD"
              fontSize="10.2"
              letterSpacing="2.4"
              fontWeight="600"
            >
              <textPath href="#sealCirclePath">
                KARYA INTERAKTIF • JARINGAN CERDAS MULTIMEDIA •
              </textPath>
            </text>
          </svg>
          <div className="text-center">
            <span className="block font-serif text-4xl font-bold text-white">
              {PLATFORM_WORKS.length}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-cyan-200">
              Siap Main
            </span>
          </div>
        </motion.button>
      </section>

      {/* ANIMATED OCEAN MARQUEE RIBBON (CLICKABLE SHORTCUTS) */}
      <div className="relative z-10 overflow-hidden border-y border-cyan-200/25 bg-gradient-to-r from-cyan-500/80 via-teal-500/80 to-sky-500/80 py-2.5 shadow-lg backdrop-blur-md">
        <div className="animate-marquee flex w-max items-center gap-6 whitespace-nowrap">
          {[...PLATFORM_WORKS, ...PLATFORM_WORKS].map((w, idx) => (
            <button
              key={`${w.id}-${idx}`}
              type="button"
              onClick={() => setActiveWork(w)}
              className="inline-flex items-center gap-6 text-sm font-bold tracking-wide text-[#031B2E] transition hover:text-white"
            >
              <span>{w.title}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#031B2E]/50" />
            </button>
          ))}
        </div>
      </div>

      {/* INTERACTIVE DRAGGABLE CARD ARENA */}
      <main
        id="arena"
        className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-10 sm:px-8"
      >
        {/* Arena Control Bar */}
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-cyan-200/20 bg-[#041D30]/55 p-4 backdrop-blur-md lg:flex-row lg:items-center">
          <div>
            <p className="text-sm font-semibold text-white">
              Tarik kartu untuk memindahkan · Klik kartu untuk langsung bermain
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setActiveCategory(cat);
                      setScattered(false);
                    }}
                    className={`rounded-full px-3.5 py-1 text-xs font-semibold transition ${
                      active
                        ? "bg-cyan-300 text-[#031B2E] shadow"
                        : "border border-cyan-200/25 bg-[#031726]/65 text-cyan-100 hover:border-cyan-300/60"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-center">
            <button
              type="button"
              onClick={handleArrange}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                !scattered
                  ? "border-cyan-300 bg-cyan-400/25 text-white"
                  : "border-cyan-200/30 bg-[#031726]/70 text-cyan-100 hover:border-cyan-300"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5 text-cyan-300" />
              Rapikan
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition ${
                scattered
                  ? "border-cyan-300 bg-cyan-400/25 text-white"
                  : "border-cyan-200/30 bg-[#031726]/70 text-cyan-100 hover:border-cyan-300"
              }`}
            >
              <Shuffle className="h-3.5 w-3.5 text-cyan-300" />
              Acak
            </button>
          </div>
        </div>

        {/* CARD PLAYGROUND */}
        {isMobileTouch ? (
          /* Mobile-friendly responsive grid */
          <div className="mt-6 grid grid-cols-2 gap-3.5">
            {filteredWorks.map((work) => (
              <button
                key={work.id}
                type="button"
                onClick={() => setActiveWork(work)}
                className="group relative flex flex-col rounded-2xl border border-white/60 bg-white/95 p-2.5 text-left text-[#041E33] shadow-[0_14px_30px_-8px_rgba(2,14,25,0.65)] transition active:scale-[0.98]"
              >
                <WorkCardArt
                  art={work.art}
                  number={work.number}
                  accentFrom={work.accentFrom}
                  accentTo={work.accentTo}
                />
                <div className="mt-2.5 px-0.5">
                  <h3 className="line-clamp-2 text-sm font-bold leading-snug text-[#041E33]">
                    {work.title}
                  </h3>
                  <p className="mt-1 text-[11px] font-medium text-sky-700">
                    {work.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* Desktop Interactive Draggable Ocean Deck */
          <div
            ref={arenaRef}
            style={{ minHeight: `${arenaHeight}px` }}
            className="relative mt-6 w-full overflow-hidden rounded-3xl border border-cyan-200/18 bg-[#031726]/28 backdrop-blur-[2px]"
          >
            {filteredWorks.map((work) => {
              const slot = slots[work.id] ?? { x: 20, y: 20, rotate: 0, z: 1 };
              const zIndex = zMap[work.id] ?? slot.z;

              return (
                <motion.article
                  key={`${work.id}-${layoutSeed}-${scattered ? "s" : "g"}`}
                  drag
                  dragConstraints={arenaRef}
                  dragElastic={0.08}
                  dragMomentum={false}
                  initial={{
                    x: slot.x,
                    y: slot.y + 18,
                    rotate: slot.rotate,
                    opacity: 0,
                    scale: 0.94,
                  }}
                  animate={{
                    x: slot.x,
                    y: slot.y,
                    rotate: slot.rotate,
                    opacity: 1,
                    scale: 1,
                  }}
                  whileHover={{
                    scale: 1.04,
                    rotate: 0,
                    y: slot.y - 4,
                    transition: { duration: 0.2 },
                  }}
                  whileDrag={{
                    scale: 1.07,
                    rotate: 0,
                    cursor: "grabbing",
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 190,
                    damping: 22,
                  }}
                  onPointerDown={(e) => {
                    bringCardFront(work.id);
                    dragStartRef.current[work.id] = {
                      x: e.clientX,
                      y: e.clientY,
                    };
                    dragDistRef.current[work.id] = 0;
                  }}
                  onDrag={(_e, info) => {
                    dragDistRef.current[work.id] = Math.hypot(
                      info.offset.x,
                      info.offset.y
                    );
                  }}
                  onClick={(e) => {
                    const start = dragStartRef.current[work.id];
                    const pDist = start
                      ? Math.hypot(e.clientX - start.x, e.clientY - start.y)
                      : 0;
                    const dDist = dragDistRef.current[work.id] ?? 0;
                    if (Math.max(pDist, dDist) > 8) return;
                    setActiveWork(work);
                  }}
                  style={{
                    width: `${cardW}px`,
                    zIndex,
                    position: "absolute",
                    top: 0,
                    left: 0,
                  }}
                  className="group cursor-grab select-none rounded-2xl border-2 border-white/80 bg-[#F6FCFD]/96 p-3 text-[#041E33] shadow-[0_18px_38px_-10px_rgba(2,14,25,0.75)] transition-shadow hover:shadow-[0_24px_48px_-10px_rgba(56,189,248,0.45)] active:cursor-grabbing"
                >
                  {/* Ocean crystal tape pin at top */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-2.5 left-1/2 h-4 w-14 -translate-x-1/2 rounded-sm opacity-85 shadow-sm"
                    style={{
                      background: `linear-gradient(90deg, ${work.accentFrom}, ${work.accentTo})`,
                    }}
                  />

                  <WorkCardArt
                    art={work.art}
                    number={work.number}
                    accentFrom={work.accentFrom}
                    accentTo={work.accentTo}
                  />

                  <div className="mt-3 px-0.5">
                    <h3 className="line-clamp-2 font-serif text-[17px] font-bold leading-snug text-[#041E33] group-hover:text-sky-700">
                      {work.title}
                    </h3>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-600">
                        {work.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800 transition group-hover:bg-sky-600 group-hover:text-white">
                        <Sparkles className="h-2.5 w-2.5" />
                        Buka
                      </span>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </main>

      {/* SIMPLE CLEAN FOOTER */}
      <footer className="relative z-10 border-t border-cyan-200/15 bg-[#02121F]/65 px-5 py-6 text-center text-xs text-cyan-100/75 backdrop-blur-md">
        <p className="font-semibold text-white">
          Platform Jaringan Cerdas Multimedia
        </p>
        <p className="mt-1">
          M. Handriano Marceleno · NIM 2390343079 · 11 Karya Interaktif Siap
          Jalankan
        </p>
      </footer>

      {/* INSTANT LIVE PROGRAM RUNNER MODAL */}
      <LiveWorkRunnerModal
        work={activeWork}
        theme={currentTheme.id}
        onClose={() => setActiveWork(null)}
      />
    </div>
  );
}
