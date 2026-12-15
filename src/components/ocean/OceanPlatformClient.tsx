"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Cpu,
  Film,
  Gamepad2,
  Headphones,
  Play,
  Star,
} from "lucide-react";
import {
  PLATFORM_WORKS,
  type PlatformWork,
  type WorkCategory,
} from "@/data/platform-works";
import { LivingOceanWallpaper } from "@/components/ocean/LivingOceanWallpaper";
import { OceanPosterArt } from "@/components/ocean/OceanPosterArt";
import { LiveWorkRunnerModal } from "@/components/ocean/LiveWorkRunnerModal";

const CATEGORIES: Array<"Semua" | WorkCategory> = [
  "Semua",
  "Permainan",
  "AI & Alat",
  "Audio",
  "Web & Media",
];

function CategoryIcon({ category }: { category: WorkCategory }) {
  switch (category) {
    case "Permainan":
      return <Gamepad2 className="h-4 w-4 text-white" />;
    case "AI & Alat":
      return <Cpu className="h-4 w-4 text-white" />;
    case "Audio":
      return <Headphones className="h-4 w-4 text-white" />;
    case "Web & Media":
    default:
      return <Film className="h-4 w-4 text-white" />;
  }
}

export function OceanPlatformClient() {
  const [activeCategory, setActiveCategory] = useState<"Semua" | WorkCategory>(
    "Semua"
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [runningWork, setRunningWork] = useState<PlatformWork | null>(null);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    const updateW = () => setViewportWidth(window.innerWidth);
    updateW();
    window.addEventListener("resize", updateW);
    return () => window.removeEventListener("resize", updateW);
  }, []);

  const filteredWorks = useMemo(() => {
    if (activeCategory === "Semua") return PLATFORM_WORKS;
    return PLATFORM_WORKS.filter((w) => w.category === activeCategory);
  }, [activeCategory]);

  // Keep index valid when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeCategory]);

  const total = filteredWorks.length;

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const focusedWork = filteredWorks[currentIndex] ?? PLATFORM_WORKS[0];

  // Keyboard navigation (Left / Right arrows + Enter to play)
  useEffect(() => {
    if (runningWork) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Enter" && document.activeElement === document.body) {
        setRunningWork(focusedWork);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [runningWork, goPrev, goNext, focusedWork]);

  // Compute visible cards around center (-2, -1, 0, +1, +2)
  const visibleSlots = useMemo(() => {
    if (total === 0) return [];
    const maxOffset = total >= 5 ? 2 : total >= 3 ? 1 : 0;
    const slots: Array<{ work: PlatformWork; offset: number; realIndex: number }> = [];
    for (let offset = -maxOffset; offset <= maxOffset; offset++) {
      const realIndex = ((currentIndex + offset) % total + total) % total;
      slots.push({
        work: filteredWorks[realIndex],
        offset,
        realIndex,
      });
    }
    // If only 2 items exist, render active + 1 neighbor cleanly
    if (total === 2) {
      const other = (currentIndex + 1) % 2;
      slots.push({ work: filteredWorks[other], offset: 1, realIndex: other });
    }
    return slots;
  }, [filteredWorks, currentIndex, total]);

  // Responsive spacing for 3D movie coverflow
  const isCompact = viewportWidth < 640;
  const isMedium = viewportWidth >= 640 && viewportWidth < 1024;
  const cardWidth = isCompact ? 225 : isMedium ? 255 : 276;
  const cardHeight = isCompact ? 330 : isMedium ? 375 : 405;
  const step1X = isCompact ? 155 : isMedium ? 215 : 258;
  const step2X = isCompact ? 275 : isMedium ? 375 : 462;

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-x-hidden text-white">
      {/* LIVING INTERACTIVE UNDERWATER BACKGROUND */}
      <LivingOceanWallpaper theme="coral" />

      {/* CENTERED HERO — IMAGE 2 INSPIRED STICKER TITLE + NAME & NIM RIBBON */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center px-5 pb-4 pt-12 text-center sm:pt-16">
        <motion.div
          initial={{ opacity: 0, y: -16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative inline-flex flex-col items-center"
        >
          <h1 className="font-display ocean-sticker-title -rotate-[1.5deg] max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-[4.25rem]">
            Platform Jaringan
            <span className="block">Cerdas Multimedia</span>
          </h1>

          {/* Directly below: Name & NIM Ribbon Badge (echoing Image 2) */}
          <motion.div
            initial={{ opacity: 0, y: 10, rotate: -2 }}
            animate={{ opacity: 1, y: 0, rotate: -1.5 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-4 inline-flex items-center gap-2.5 rounded-2xl border-2 border-[#E0FAFF]/80 bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#0EA5E9] px-6 py-2 shadow-[0_12px_30px_-8px_rgba(3,21,36,0.75)]"
          >
            <span className="font-display text-sm font-bold tracking-wide text-[#031B2E] sm:text-base">
              M. Handriano Marceleno
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#031B2E]/50" />
            <span className="font-mono text-xs font-bold tracking-wider text-[#031B2E] sm:text-sm">
              2390343079
            </span>
          </motion.div>
        </motion.div>
      </header>

      {/* CINEMATIC MOVIE-STYLE 3D POSTER SLIDER (IMAGE 1 INSPIRED) */}
      <main className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 pb-12 pt-4 sm:px-8">
        {/* Category filter pills */}
        <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-all backdrop-blur-md ${
                  active
                    ? "border border-cyan-200 bg-cyan-300 text-[#031B2E] shadow-[0_6px_20px_-4px_rgba(56,189,248,0.7)]"
                    : "border border-cyan-200/25 bg-[#041D30]/55 text-cyan-100 hover:border-cyan-200/60 hover:bg-[#062C47]/70"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3D Slider Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative flex w-full touch-pan-y select-none items-center justify-center"
          style={{ height: `${cardHeight + 48}px` }}
        >
          {/* Ambient radial ocean spotlight behind active poster (echoing Image 1 glow) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[95px] transition-colors duration-700"
            style={{
              background: `radial-gradient(circle, ${focusedWork.accentFrom}66 0%, ${focusedWork.accentTo}22 55%, transparent 75%)`,
            }}
          />

          {/* Left Navigation Arrow */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Karya sebelumnya"
            className="absolute left-1 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-200/35 bg-[#041C30]/75 text-white shadow-xl backdrop-blur-md transition hover:scale-110 hover:border-cyan-300 hover:bg-cyan-400 hover:text-[#031B2E] sm:left-4 sm:h-12 sm:w-12"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            type="button"
            onClick={goNext}
            aria-label="Karya berikutnya"
            className="absolute right-1 top-1/2 z-40 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-200/35 bg-[#041C30]/75 text-white shadow-xl backdrop-blur-md transition hover:scale-110 hover:border-cyan-300 hover:bg-cyan-400 hover:text-[#031B2E] sm:right-4 sm:h-12 sm:w-12"
          >
            <ChevronRight className="h-6 w-6" />
          </button>

          {/* 5 Staged Poster Cards */}
          <AnimatePresence initial={false}>
            {visibleSlots.map(({ work, offset, realIndex }) => {
              const abs = Math.abs(offset);
              const isCenter = offset === 0;
              const x =
                offset === 0
                  ? 0
                  : offset === -1
                  ? -step1X
                  : offset === 1
                  ? step1X
                  : offset < -1
                  ? -step2X
                  : step2X;
              const scale = abs === 0 ? 1 : abs === 1 ? 0.83 : 0.67;
              const opacity = abs === 0 ? 1 : abs === 1 ? 0.86 : 0.48;
              const zIndex = abs === 0 ? 30 : abs === 1 ? 20 : 10;

              return (
                <motion.article
                  key={work.id}
                  initial={{ x, scale: scale * 0.9, opacity: 0 }}
                  animate={{
                    x,
                    scale,
                    opacity,
                    zIndex,
                  }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{
                    type: "spring",
                    stiffness: 230,
                    damping: 26,
                  }}
                  onClick={() => {
                    if (isCenter) {
                      setRunningWork(work);
                    } else {
                      setCurrentIndex(realIndex);
                    }
                  }}
                  style={{
                    width: `${cardWidth}px`,
                    height: `${cardHeight}px`,
                    zIndex,
                  }}
                  className={`group absolute cursor-pointer overflow-hidden rounded-[22px] border transition-shadow duration-300 ${
                    isCenter
                      ? "border-cyan-200/75 shadow-[0_28px_70px_-14px_rgba(2,12,22,0.92),0_0_45px_-10px_rgba(76,230,224,0.45)]"
                      : "border-white/15 shadow-[0_20px_48px_-14px_rgba(2,12,22,0.8)] hover:border-cyan-200/45"
                  }`}
                >
                  <OceanPosterArt
                    art={work.art}
                    accentFrom={work.accentFrom}
                    accentTo={work.accentTo}
                    isActive={isCenter}
                  />

                  {/* Dim overlay for side cards (like Image 1) */}
                  {!isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[#020E19]/35 transition-opacity group-hover:opacity-15"
                    />
                  )}

                  {/* Top Row: Category Emblem (left) & Number Star Tag (right) — echoing Image 1 */}
                  <div className="relative z-10 flex items-center justify-between p-4">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 shadow-md backdrop-blur-md"
                      style={{
                        background: `linear-gradient(135deg, ${work.accentFrom}, ${work.accentTo})`,
                      }}
                    >
                      <CategoryIcon category={work.category} />
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full bg-[#031626]/55 px-2.5 py-1 font-mono text-sm font-bold text-white backdrop-blur-md">
                      <span>{work.number}</span>
                      <Star className="h-3.5 w-3.5 fill-cyan-300 text-cyan-300" />
                    </span>
                  </div>

                  {/* Bottom Movie-Poster Metadata & Play Trigger */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 text-left">
                    <h2 className="font-display text-2xl font-bold leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)] sm:text-[1.65rem]">
                      {work.title}
                    </h2>

                    <div className="mt-2 flex items-center gap-2 text-xs font-medium text-cyan-100/85">
                      <span className="rounded-md bg-white/15 px-2 py-0.5 backdrop-blur-sm">
                        {work.category}
                      </span>
                      <span>·</span>
                      <span>Tugas {work.number}</span>
                    </div>

                    {isCenter && (
                      <div className="mt-4 flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 px-4 py-2 text-xs font-extrabold text-[#031B2E] shadow-lg transition group-hover:scale-105 group-hover:brightness-110">
                          <Play className="h-3.5 w-3.5 fill-[#031B2E]" />
                          Mainkan Sekarang
                        </span>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Active Work Brief & Pagination Dots */}
        <div className="mt-2 flex max-w-xl flex-col items-center text-center">
          <p className="text-sm leading-relaxed text-cyan-50/90 drop-shadow">
            {focusedWork.shortDesc}
          </p>

          <div className="mt-4 flex items-center gap-2">
            {filteredWorks.map((w, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Pilih ${w.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    active
                      ? "w-7 bg-cyan-300 shadow-[0_0_12px_rgba(105,228,226,0.8)]"
                      : "w-2 bg-white/35 hover:bg-white/65"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </main>

      {/* MINIMAL OCEAN FOOTER */}
      <footer className="relative z-10 px-5 pb-5 pt-2 text-center text-xs text-cyan-100/65">
        Geser atau gunakan tombol panah <span className="font-mono text-cyan-200">← / →</span> untuk memilih karya · Klik kartu tengah untuk menjalankan
      </footer>

      {/* INSTANT LIVE PROGRAM RUNNER MODAL */}
      <LiveWorkRunnerModal
        work={runningWork}
        theme="coral"
        onClose={() => setRunningWork(null)}
      />
    </div>
  );
}
