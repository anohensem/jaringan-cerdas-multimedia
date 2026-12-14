export type WorkCategory =
  | "Permainan"
  | "AI & Alat"
  | "Audio"
  | "Web & Media";

export type WorkArtId =
  | "assets"
  | "scanner"
  | "quiz"
  | "tts"
  | "vision"
  | "chess"
  | "webamp"
  | "snake"
  | "crossword"
  | "monolith"
  | "mediavault";

export interface PlatformWork {
  id: string;
  number: string;
  title: string;
  category: WorkCategory;
  shortDesc: string;
  appUrl: string;
  downloadUrl: string;
  art: WorkArtId;
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
}

export const PLATFORM_WORKS: PlatformWork[] = [
  {
    id: "manajemen-aset-multimedia",
    number: "01",
    title: "Manajemen Aset Multimedia",
    category: "Web & Media",
    shortDesc: "Galeri unggah & pratinjau aset gambar serta trek audio MP3.",
    appUrl: "/works/manajemen-aset-multimedia/index.html",
    downloadUrl: "/downloads/manajemen-aset-multimedia.zip",
    art: "assets",
    accentFrom: "#0EA5E9",
    accentTo: "#0284C7",
    badgeColor: "#38BDF8",
  },
  {
    id: "network-scanner",
    number: "02",
    title: "AI Network & Server Scanner",
    category: "AI & Alat",
    shortDesc: "Deteksi IP, latensi TCP, dan estimasi server target secara langsung.",
    appUrl: "/works/network-scanner/index.html",
    downloadUrl: "/downloads/network-scanner.zip",
    art: "scanner",
    accentFrom: "#14B8A6",
    accentTo: "#0F766E",
    badgeColor: "#2DD4BF",
  },
  {
    id: "quiz-app",
    number: "03",
    title: "Kuis AI Pengetahuan Indonesia",
    category: "AI & Alat",
    shortDesc: "Kuis interaktif Bahasa Indonesia seputar geografi, sejarah, budaya, & bahari Nusantara.",
    appUrl: "/works/quiz-app/index.html",
    downloadUrl: "/downloads/quiz-app.zip",
    art: "quiz",
    accentFrom: "#38BDF8",
    accentTo: "#2563EB",
    badgeColor: "#60A5FA",
  },
  {
    id: "generator-suara",
    number: "04",
    title: "TTS Generator & Flashcard",
    category: "Audio",
    shortDesc: "Konversi teks Bahasa Indonesia menjadi suara & flashcard interaktif.",
    appUrl: "/works/generator-suara/index.html",
    downloadUrl: "/downloads/generator-suara.zip",
    art: "tts",
    accentFrom: "#F59E0B",
    accentTo: "#D97706",
    badgeColor: "#FBBF24",
  },
  {
    id: "game-vision-ai",
    number: "05",
    title: "Game Vision AI Multi-Target",
    category: "AI & Alat",
    shortDesc: "Tantangan deteksi objek menggunakan kamera / foto dan TensorFlow.js.",
    appUrl: "/works/game-vision-ai/index.html",
    downloadUrl: "/downloads/game-vision-ai.zip",
    art: "vision",
    accentFrom: "#06B6D4",
    accentTo: "#0891B2",
    badgeColor: "#22D3EE",
  },
  {
    id: "catur",
    number: "06",
    title: "Catur",
    category: "Permainan",
    shortDesc: "Permainan strategi papan catur klasik interaktif langsung di browser.",
    appUrl: "/works/catur/index.html",
    downloadUrl: "/downloads/catur.zip",
    art: "chess",
    accentFrom: "#6366F1",
    accentTo: "#4338CA",
    badgeColor: "#818CF8",
  },
  {
    id: "webamp",
    number: "07",
    title: "WebAmp Music Player",
    category: "Audio",
    shortDesc: "Pemutar musik dek digital dengan spektrum visualizer dan equalizer.",
    appUrl: "/works/webamp/index.html",
    downloadUrl: "/downloads/webamp.zip",
    art: "webamp",
    accentFrom: "#EC4899",
    accentTo: "#BE185D",
    badgeColor: "#F472B6",
  },
  {
    id: "snake-neon",
    number: "08",
    title: "Snake Neon Arcade",
    category: "Permainan",
    shortDesc: "Gim arkade ular bercahaya dengan kontrol halus dan skor tertinggi.",
    appUrl: "/works/snake-neon/index.html",
    downloadUrl: "/downloads/snake-neon.zip",
    art: "snake",
    accentFrom: "#10B981",
    accentTo: "#047857",
    badgeColor: "#34D399",
  },
  {
    id: "tts-25x25",
    number: "09",
    title: "Teka-Teki Silang 25×25",
    category: "Permainan",
    shortDesc: "Papan teka-teki silang skala 25×25 dengan pengecekan jawaban otomatis.",
    appUrl: "/works/tts-25x25/index.html",
    downloadUrl: "/downloads/tts-25x25.zip",
    art: "crossword",
    accentFrom: "#8B5CF6",
    accentTo: "#6D28D9",
    badgeColor: "#A78BFA",
  },
  {
    id: "monolith",
    number: "10",
    title: "MONOLITH Puzzle",
    category: "Permainan",
    shortDesc: "Puzzle blok kaca obsidian dengan efek visual modern dan combo skor.",
    appUrl: "/works/monolith/index.html",
    downloadUrl: "/downloads/monolith.zip",
    art: "monolith",
    accentFrom: "#F97316",
    accentTo: "#C2410C",
    badgeColor: "#FB923C",
  },
  {
    id: "mediavault",
    number: "11",
    title: "MediaVault Library",
    category: "Web & Media",
    shortDesc: "Pustaka multimedia video & gambar interaktif dengan pencarian cepat.",
    appUrl: "/works/mediavault/index.html",
    downloadUrl: "/downloads/mediavault-crud.zip",
    art: "mediavault",
    accentFrom: "#00B4D8",
    accentTo: "#0077B6",
    badgeColor: "#48CAE4",
  },
];
