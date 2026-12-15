"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Maximize2, RotateCw, X } from "lucide-react";
import type { PlatformWork } from "@/data/platform-works";
import type { OceanThemeId } from "@/components/ocean/LivingOceanWallpaper";

interface LiveWorkRunnerModalProps {
  work: PlatformWork | null;
  theme: OceanThemeId;
  onClose: () => void;
}

const MODAL_HEADER_BG: Record<OceanThemeId, string> = {
  coral: "from-[#094b69] via-[#0b5c7d] to-[#063852]",
  abyss: "from-[#06253d] via-[#08304f] to-[#04192b]",
  twilight: "from-[#183e60] via-[#133352] to-[#0b233d]",
};

export function LiveWorkRunnerModal({
  work,
  theme,
  onClose,
}: LiveWorkRunnerModalProps) {
  const [frameKey, setFrameKey] = useState(0);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    setFrameKey(0);
  }, [work?.id]);

  // Sync theme changes live into open iframe
  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage({ type: "OCEAN_THEME", theme }, "*");
    }
  }, [theme]);

  useEffect(() => {
    if (!work) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [work, onClose]);

  return (
    <AnimatePresence>
      {work && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="runner-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020E19]/78 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-cyan-300/35 bg-[#041B2D] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.85)]"
          >
            {/* Clean Game Runner Top Bar */}
            <div
              className={`flex flex-wrap items-center justify-between gap-3 border-b border-cyan-300/20 bg-gradient-to-r ${MODAL_HEADER_BG[theme]} px-5 py-3.5`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow-inner"
                  style={{
                    background: `linear-gradient(135deg, ${work.accentFrom}, ${work.accentTo})`,
                  }}
                >
                  {work.number}
                </span>
                <div className="min-w-0">
                  <h2
                    id="runner-modal-title"
                    className="font-display truncate text-xl font-bold text-white sm:text-2xl"
                  >
                    {work.title}
                  </h2>
                  <p className="hidden text-xs text-cyan-200/75 sm:block">
                    {work.category} · {work.shortDesc}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFrameKey((k) => k + 1)}
                  title="Muat ulang aplikasi"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-[#041929]/70 px-3 py-1.5 text-xs font-medium text-cyan-100 transition hover:border-cyan-300/60 hover:bg-cyan-500/20"
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Ulangi</span>
                </button>

                <a
                  href={`${work.appUrl}?theme=${theme}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Buka di tab baru"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-[#041929]/70 px-3 py-1.5 text-xs font-medium text-cyan-100 transition hover:border-cyan-300/60 hover:bg-cyan-500/20"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Layar Penuh</span>
                </a>

                <a
                  href={work.downloadUrl}
                  download
                  title="Unduh kode sumber ZIP"
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/25 bg-[#041929]/70 px-3 py-1.5 text-xs font-medium text-cyan-100 transition hover:border-cyan-300/60 hover:bg-cyan-500/20"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">ZIP</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/95 px-4 py-1.5 text-xs font-bold text-[#052136] transition hover:bg-cyan-200"
                >
                  <X className="h-3.5 w-3.5" />
                  Tutup
                </button>
              </div>
            </div>

            {/* Live Program Execution Stage */}
            <div className="relative flex-1 bg-[#031422]">
              <iframe
                ref={iframeRef}
                key={`${work.id}-${frameKey}`}
                src={`${work.appUrl}?theme=${theme}`}
                title={work.title}
                className="h-full w-full border-0"
                allow="camera; microphone; autoplay; clipboard-read; clipboard-write"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals allow-downloads"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
