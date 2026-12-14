(function () {
  const VALID = new Set(["coral", "abyss", "twilight"]);

  function applyTheme(t) {
    const next = VALID.has(t) ? t : "coral";
    document.documentElement.setAttribute("data-ocean-theme", next);
    window.__OCEAN_THEME__ = next;
    window.dispatchEvent(new CustomEvent("ocean-theme-change", { detail: next }));
  }

  // Initial theme from query string (?theme=coral|abyss|twilight)
  try {
    const params = new URLSearchParams(window.location.search);
    applyTheme(params.get("theme") || "coral");
  } catch {
    applyTheme("coral");
  }

  // Live theme sync from parent platform
  window.addEventListener("message", function (ev) {
    if (ev && ev.data && ev.data.type === "OCEAN_THEME" && ev.data.theme) {
      applyTheme(ev.data.theme);
    }
  });

  // Lightweight animated underwater bubbles + sunbeams backdrop inside every app
  function mountOceanAmbient() {
    if (document.getElementById("ocean-ambient-canvas")) return;
    const canvas = document.createElement("canvas");
    canvas.id = "ocean-ambient-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = window.innerWidth;
    let h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const bubbles = Array.from({ length: 24 }, function () {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1.5 + Math.random() * 4.2,
        vy: 0.35 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.1 + Math.random() * 0.24,
      };
    });

    const motes = Array.from({ length: 22 }, function () {
      return {
        x: Math.random() * w,
        y: Math.random() * h,
        r: 1 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.08 - Math.random() * 0.16,
        phase: Math.random() * Math.PI * 2,
      };
    });

    let t = 0;
    function frame() {
      t += 0.016;
      ctx.clearRect(0, 0, w, h);

      const theme = window.__OCEAN_THEME__ || "coral";
      const rayRgba =
        theme === "twilight"
          ? "rgba(255, 198, 150, 0.08)"
          : theme === "abyss"
          ? "rgba(105, 228, 226, 0.07)"
          : "rgba(130, 245, 255, 0.09)";
      const moteColor =
        theme === "twilight"
          ? "rgba(255, 214, 170, 0.55)"
          : "rgba(130, 246, 246, 0.55)";

      // Soft swaying light shafts
      for (let i = 0; i < 3; i++) {
        const bx = (w / 3) * (i + 0.3) + Math.sin(t * 0.45 + i) * 35;
        const grad = ctx.createLinearGradient(bx, 0, bx + 70, h * 0.72);
        grad.addColorStop(0, rayRgba);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(bx - 35, -10);
        ctx.lineTo(bx + 45, -10);
        ctx.lineTo(bx + 125, h * 0.72);
        ctx.lineTo(bx - 10, h * 0.72);
        ctx.closePath();
        ctx.fill();
      }

      // Drifting bioluminescent plankton
      for (const m of motes) {
        m.x += m.vx + Math.sin(t + m.phase) * 0.12;
        m.y += m.vy;
        if (m.y < -8) {
          m.y = h + 8;
          m.x = Math.random() * w;
        }
        if (m.x < -8) m.x = w + 8;
        if (m.x > w + 8) m.x = -8;
        ctx.globalAlpha = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(t * 2 + m.phase));
        ctx.fillStyle = moteColor;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Rising ocean bubbles
      for (const b of bubbles) {
        b.y -= b.vy;
        b.x += Math.sin(t * 1.8 + b.phase) * 0.45;
        if (b.y < -12) {
          b.y = h + 12;
          b.x = Math.random() * w;
        }
        ctx.strokeStyle = "rgba(210, 248, 255, " + b.alpha.toFixed(2) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "rgba(255, 255, 255, " + (b.alpha * 1.3).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.28, b.y - b.r * 0.28, b.r * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountOceanAmbient);
  } else {
    mountOceanAmbient();
  }
})();
