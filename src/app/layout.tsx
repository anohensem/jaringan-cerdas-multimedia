import type { Metadata, Viewport } from "next";
import { Fredoka, JetBrains_Mono, Manrope } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Platform Jaringan Cerdas Multimedia — M. Handriano Marceleno",
  description:
    "Platform interaktif bertema keindahan bawah laut berisi 11 karya permainan, AI, audio, dan multimedia Jaringan Cerdas.",
};

export const viewport: Viewport = {
  themeColor: "#063C59",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${fredoka.variable} ${manrope.variable} ${jetbrains.variable}`}
    >
      <body className="font-sans text-white antialiased">{children}</body>
    </html>
  );
}
