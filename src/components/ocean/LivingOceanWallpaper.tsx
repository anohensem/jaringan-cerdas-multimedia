"use client";

import { useEffect, useRef } from "react";

export type OceanThemeId = "coral" | "abyss" | "twilight";

interface LivingOceanWallpaperProps {
  theme: OceanThemeId;
}

interface Fish {
  x: number;
  y: number;
  vx: number;
  size: number;
  color: string;
  accent: string;
  wobblePhase: number;
  wobbleSpeed: number;
  depth: number;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  swayPhase: number;
  swayAmp: number;
  alpha: number;
}

interface Jellyfish {
  x: number;
  y: number;
  vy: number;
  size: number;
  phase: number;
  color: string;
}

interface MantaRay {
  x: number;
  y: number;
  vx: number;
  scale: number;
  phase: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
}

const THEME_PALETTES: Record<
  OceanThemeId,
  {
    bgTop: string;
    bgMid: string;
    bgBottom: string;
    rayColor: string;
    fishColors: Array<[string, string]>;
    jellyColor: string;
    planktonColor: string;
    reefFar: string;
    reefNear: string;
    kelpColor: string;
  }
> = {
  coral: {
    bgTop: "#0B6E8C",
    bgMid: "#063C59",
    bgBottom: "#031A2D",
    rayColor: "rgba(130, 245, 255, 0.16)",
    fishColors: [
      ["#FF9A5C", "#FFE2C8"],
      ["#4CE6E0", "#BFFCF9"],
      ["#FFD166", "#FFF2B2"],
      ["#57B8FF", "#CDEAFF"],
    ],
    jellyColor: "rgba(124, 244, 242, 0.55)",
    planktonColor: "rgba(166, 252, 255, 0.75)",
    reefFar: "#052C44",
    reefNear: "#031829",
    kelpColor: "#0B5568",
  },
  abyss: {
    bgTop: "#083354",
    bgMid: "#041C32",
    bgBottom: "#020B16",
    rayColor: "rgba(105, 228, 226, 0.12)",
    fishColors: [
      ["#69E4E2", "#D4FFFE"],
      ["#48B2E8", "#BFE8FF"],
      ["#7CF0C5", "#D8FFF0"],
      ["#A5B4FC", "#E0E7FF"],
    ],
    jellyColor: "rgba(105, 228, 226, 0.62)",
    planktonColor: "rgba(105, 228, 226, 0.85)",
    reefFar: "#041F33",
    reefNear: "#020E1A",
    kelpColor: "#084159",
  },
  twilight: {
    bgTop: "#1D4A6E",
    bgMid: "#0E2D4C",
    bgBottom: "#041326",
    rayColor: "rgba(255, 198, 150, 0.14)",
    fishColors: [
      ["#FF8E72", "#FFD6C9"],
      ["#69E4E2", "#D5FCFC"],
      ["#F7B267", "#FFE6C2"],
      ["#90CAF9", "#E3F2FD"],
    ],
    jellyColor: "rgba(246, 178, 156, 0.52)",
    planktonColor: "rgba(255, 214, 170, 0.78)",
    reefFar: "#09213B",
    reefNear: "#041020",
    kelpColor: "#144963",
  },
};

export function LivingOceanWallpaper({ theme }: LivingOceanWallpaperProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef<OceanThemeId>(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const isMobile = width < 768;
    const pal = () => THEME_PALETTES[themeRef.current];

    // Spawn schools of fish across multiple depth planes
    const fishCount = isMobile ? 16 : 30;
    const fishes: Fish[] = Array.from({ length: fishCount }).map((_, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      const depth = 0.45 + Math.random() * 0.85;
      const pair = pal().fishColors[i % pal().fishColors.length];
      return {
        x: Math.random() * width,
        y: 90 + Math.random() * (height - 220),
        vx: dir * (0.45 + Math.random() * 0.95) * depth,
        size: (8 + Math.random() * 12) * depth,
        color: pair[0],
        accent: pair[1],
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleSpeed: 0.05 + Math.random() * 0.05,
        depth,
      };
    });

    // Rising ocean bubbles
    const bubbleCount = isMobile ? 28 : 55;
    const bubbles: Bubble[] = Array.from({ length: bubbleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.8 + Math.random() * 5.2,
      vy: 0.45 + Math.random() * 1.15,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.35 + Math.random() * 0.85,
      alpha: 0.16 + Math.random() * 0.34,
    }));

    // Floating translucent jellyfish
    const jellyCount = isMobile ? 3 : 6;
    const jellies: Jellyfish[] = Array.from({ length: jellyCount }).map((_, i) => ({
      x: ((i + 0.5) / jellyCount) * width + (Math.random() - 0.5) * 120,
      y: Math.random() * height,
      vy: 0.22 + Math.random() * 0.28,
      size: 20 + Math.random() * 20,
      phase: Math.random() * Math.PI * 2,
      color: pal().jellyColor,
    }));

    // Graceful manta rays gliding slowly across midground
    const mantas: MantaRay[] = [
      { x: width * 0.2, y: height * 0.28, vx: 0.55, scale: 1.0, phase: 0 },
      { x: width * 0.82, y: height * 0.62, vx: -0.42, scale: 0.78, phase: 2.2 },
    ];

    // Bioluminescent plankton drifting gently
    const planktonCount = isMobile ? 35 : 75;
    const plankton = Array.from({ length: planktonCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -0.12 - Math.random() * 0.22,
    }));

    // Interactive cursor trail bubbles/sparks
    const sparks: Spark[] = [];
    const mouse = { x: -999, y: -999, lastSpawn: 0 };

    const onPointerMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      const now = performance.now();
      if (now - mouse.lastSpawn > 38 && sparks.length < 40) {
        mouse.lastSpawn = now;
        sparks.push({
          x: e.clientX + (Math.random() - 0.5) * 12,
          y: e.clientY + (Math.random() - 0.5) * 12,
          vx: (Math.random() - 0.5) * 0.5,
          vy: -0.7 - Math.random() * 0.9,
          r: 1.8 + Math.random() * 3.2,
          life: 0,
          maxLife: 45 + Math.random() * 30,
        });
      }
    };
    window.addEventListener("mousemove", onPointerMove, { passive: true });

    let time = 0;
    let rafId = 0;

    const drawManta = (m: MantaRay) => {
      ctx.save();
      ctx.translate(m.x, m.y + Math.sin(time * 1.4 + m.phase) * 10);
      const dir = m.vx >= 0 ? 1 : -1;
      ctx.scale(dir * m.scale, m.scale);
      const wingFlap = Math.sin(time * 2.4 + m.phase) * 8;

      ctx.fillStyle = "rgba(3, 22, 38, 0.42)";
      ctx.strokeStyle = "rgba(105, 228, 226, 0.22)";
      ctx.lineWidth = 1.2;

      ctx.beginPath();
      ctx.moveTo(42, 0);
      ctx.quadraticCurveTo(14, -14, -4, -34 + wingFlap);
      ctx.quadraticCurveTo(-18, -12, -32, -3);
      ctx.lineTo(-68, 0);
      ctx.lineTo(-32, 3);
      ctx.quadraticCurveTo(-18, 12, -4, 34 - wingFlap);
      ctx.quadraticCurveTo(14, 14, 42, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    };

    const drawFish = (f: Fish, idx: number) => {
      const pair = pal().fishColors[idx % pal().fishColors.length];
      ctx.save();
      ctx.translate(f.x, f.y + Math.sin(f.wobblePhase) * 4);
      const dir = f.vx >= 0 ? 1 : -1;
      ctx.scale(dir, 1);
      ctx.globalAlpha = 0.45 + f.depth * 0.4;

      const s = f.size;
      const tailSwing = Math.sin(f.wobblePhase * 2.4) * (s * 0.28);

      // Tail fin
      ctx.fillStyle = pair[1];
      ctx.beginPath();
      ctx.moveTo(-s * 0.75, 0);
      ctx.lineTo(-s * 1.42, -s * 0.46 + tailSwing);
      ctx.lineTo(-s * 1.28, 0);
      ctx.lineTo(-s * 1.42, s * 0.46 + tailSwing);
      ctx.closePath();
      ctx.fill();

      // Body
      const grad = ctx.createLinearGradient(-s, 0, s, 0);
      grad.addColorStop(0, pair[1]);
      grad.addColorStop(0.65, pair[0]);
      grad.addColorStop(1, pair[1]);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(0, 0, s, s * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();

      // Dorsal fin
      ctx.fillStyle = pair[0];
      ctx.beginPath();
      ctx.moveTo(-s * 0.2, -s * 0.44);
      ctx.quadraticCurveTo(0, -s * 0.85, s * 0.35, -s * 0.38);
      ctx.closePath();
      ctx.fill();

      // Eye
      ctx.fillStyle = "#041521";
      ctx.beginPath();
      ctx.arc(s * 0.56, -s * 0.08, Math.max(1.2, s * 0.11), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawJellyfish = (j: Jellyfish) => {
      const pulse = Math.sin(time * 2.2 + j.phase);
      const bellW = j.size * (1 + pulse * 0.09);
      const bellH = j.size * 0.72 * (1 - pulse * 0.06);

      ctx.save();
      ctx.translate(j.x + Math.sin(time * 0.9 + j.phase) * 14, j.y);

      // Glow halo
      const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, bellW * 1.8);
      halo.addColorStop(0, pal().jellyColor);
      halo.addColorStop(1, "rgba(105, 228, 226, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, bellW * 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Flowing tentacles
      ctx.strokeStyle = pal().jellyColor;
      ctx.lineWidth = 1.3;
      for (let t = -2; t <= 2; t++) {
        const tx = t * (bellW * 0.28);
        const sway = Math.sin(time * 3 + j.phase + t) * 7;
        ctx.beginPath();
        ctx.moveTo(tx, bellH * 0.2);
        ctx.quadraticCurveTo(tx + sway, bellH * 1.1, tx - sway * 0.7, bellH * 2.15);
        ctx.stroke();
      }

      // Bell dome
      ctx.fillStyle = pal().jellyColor;
      ctx.beginPath();
      ctx.arc(0, bellH * 0.2, bellW * 0.82, Math.PI, 0, false);
      ctx.quadraticCurveTo(0, bellH * 0.45, -bellW * 0.82, bellH * 0.2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const drawKelpAndReef = () => {
      const p = pal();

      // Far seabed ridge
      ctx.fillStyle = p.reefFar;
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height - 88);
      ctx.bezierCurveTo(
        width * 0.22,
        height - 135,
        width * 0.45,
        height - 65,
        width * 0.68,
        height - 118
      );
      ctx.bezierCurveTo(
        width * 0.85,
        height - 150,
        width * 0.94,
        height - 92,
        width,
        height - 104
      );
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Swaying underwater kelp plants
      const kelpPositions = [0.05, 0.11, 0.17, 0.82, 0.89, 0.95];
      kelpPositions.forEach((ratio, idx) => {
        const baseX = width * ratio;
        const kelpH = 95 + (idx % 3) * 38;
        const sway = Math.sin(time * 1.6 + idx * 1.1) * 18;

        ctx.strokeStyle = p.kelpColor;
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(baseX, height);
        ctx.bezierCurveTo(
          baseX - sway * 0.5,
          height - kelpH * 0.4,
          baseX + sway,
          height - kelpH * 0.75,
          baseX + sway * 1.1,
          height - kelpH
        );
        ctx.stroke();
      });

      // Near dark seabed
      ctx.fillStyle = p.reefNear;
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height - 46);
      ctx.bezierCurveTo(
        width * 0.28,
        height - 76,
        width * 0.58,
        height - 26,
        width,
        height - 60
      );
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();
    };

    const animate = () => {
      time += 0.016;
      const p = pal();

      // 1. Rich multi-stop ocean depth gradient
      const bg = ctx.createLinearGradient(0, 0, 0, height);
      bg.addColorStop(0, p.bgTop);
      bg.addColorStop(0.52, p.bgMid);
      bg.addColorStop(1, p.bgBottom);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // 2. Animated swaying underwater sunbeams (god rays)
      ctx.save();
      for (let i = 0; i < 6; i++) {
        const baseX = (width / 5) * i + Math.sin(time * 0.55 + i) * 55;
        const rayW = 110 + (i % 3) * 55;
        const rayH = height * (0.72 + (i % 2) * 0.14);
        const grad = ctx.createLinearGradient(baseX, 0, baseX + 120, rayH);
        grad.addColorStop(0, p.rayColor);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(baseX - rayW * 0.35, -20);
        ctx.lineTo(baseX + rayW * 0.45, -20);
        ctx.lineTo(baseX + rayW * 1.35 + Math.sin(time * 0.4 + i) * 35, rayH);
        ctx.lineTo(baseX - rayW * 0.25 + Math.sin(time * 0.4 + i) * 35, rayH);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // 3. Shimmering surface caustic waves
      ctx.save();
      ctx.strokeStyle = "rgba(180, 250, 255, 0.18)";
      ctx.lineWidth = 2;
      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          const y =
            26 +
            w * 16 +
            Math.sin(x * 0.012 + time * (1.8 + w * 0.5)) * 8 +
            Math.cos(x * 0.02 - time * 1.1) * 4;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 4. Gliding manta rays in background
      for (const m of mantas) {
        m.x += m.vx;
        if (m.vx > 0 && m.x > width + 110) m.x = -110;
        if (m.vx < 0 && m.x < -110) m.x = width + 110;
        drawManta(m);
      }

      // 5. Bioluminescent plankton particles
      for (const pt of plankton) {
        pt.x += pt.vx + Math.sin(time + pt.phase) * 0.18;
        pt.y += pt.vy;
        if (pt.y < -10) {
          pt.y = height + 10;
          pt.x = Math.random() * width;
        }
        if (pt.x < -10) pt.x = width + 10;
        if (pt.x > width + 10) pt.x = -10;

        const glowAlpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(time * 2.5 + pt.phase));
        ctx.save();
        ctx.globalAlpha = glowAlpha;
        ctx.fillStyle = p.planktonColor;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 6. Floating translucent jellyfish
      for (const j of jellies) {
        j.y -= j.vy + Math.max(0, Math.sin(time * 2.2 + j.phase)) * 0.22;
        if (j.y < -90) {
          j.y = height + 90;
          j.x = 60 + Math.random() * (width - 120);
        }
        drawJellyfish(j);
      }

      // 7. Schools of swimming fish (gently curve away from mouse)
      fishes.forEach((f, idx) => {
        f.wobblePhase += f.wobbleSpeed;
        f.x += f.vx;
        const dx = f.x - mouse.x;
        const dy = f.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 110 && dist > 1) {
          f.y += (dy / dist) * 1.4;
        }
        if (f.vx > 0 && f.x > width + 60) {
          f.x = -60;
          f.y = 90 + Math.random() * (height - 230);
        }
        if (f.vx < 0 && f.x < -60) {
          f.x = width + 60;
          f.y = 90 + Math.random() * (height - 230);
        }
        drawFish(f, idx);
      });

      // 8. Rising sparkling bubbles
      for (const b of bubbles) {
        b.y -= b.vy;
        b.x += Math.sin(time * 2.1 + b.swayPhase) * b.swayAmp;
        if (b.y < -15) {
          b.y = height + 15;
          b.x = Math.random() * width;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(218, 250, 255, ${b.alpha.toFixed(2)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${(b.alpha * 1.5).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 9. Interactive cursor water trail bubbles
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.life++;
        sp.x += sp.vx;
        sp.y += sp.vy;
        const fade = 1 - sp.life / sp.maxLife;
        if (fade <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.strokeStyle = `rgba(170, 248, 255, ${(fade * 0.7).toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 10. Foreground swaying kelp & seabed silhouette
      drawKelpAndReef();

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
