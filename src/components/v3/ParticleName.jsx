import { useEffect, useRef } from "react";
import { useTheme3 } from "./theme";

export const ParticleName = ({ text = "DIVANK" }) => {
  const ref = useRef(null);
  const { pal } = useTheme3();
  const colors = useRef(pal);
  useEffect(() => { colors.current = pal; }, [pal]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const mouse = { x: -9999, y: -9999 };
    let parts = [];
    let w = 0, h = 0, dot = 3, raf = 0, alive = true;

    const build = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.floor(r.width); h = Math.floor(r.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const off = document.createElement("canvas");
      off.width = w; off.height = h;
      const o = off.getContext("2d");
      o.fontStretch = "expanded";
      let size = h * 1.05;
      const setFont = () => { o.font = `900 ${size}px Archivo, sans-serif`; };
      setFont();
      while (o.measureText(text).width > w * 0.99 && size > 10) { size -= 2; setFont(); }
      o.fillStyle = "#fff"; o.textAlign = "center"; o.textBaseline = "middle";
      o.fillText(text, w / 2, h / 2 + size * 0.04);
      const data = o.getImageData(0, 0, w, h).data;
      const gap = w < 700 ? 3 : 5;
      dot = gap - 1;
      const prev = parts;
      parts = [];
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          if (data[(y * w + x) * 4 + 3] > 140) {
            const old = prev[parts.length];
            parts.push({ hx: x, hy: y, x: old ? old.x : Math.random() * w, y: old ? old.y : h + Math.random() * h, vx: 0, vy: 0, a: Math.random() < 0.07 });
          }
        }
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      const R = w < 700 ? 55 : 120;
      for (let pass = 0; pass < 2; pass += 1) {
        ctx.fillStyle = pass ? colors.current.accent : colors.current.text;
        for (const p of parts) {
          if (p.a !== !!pass) continue;
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < R * R) { const d = Math.sqrt(d2) || 1; const f = ((R - d) / R) * 5; p.vx += (dx / d) * f; p.vy += (dy / d) * f; }
          p.vx = (p.vx + (p.hx - p.x) * 0.05) * 0.84;
          p.vy = (p.vy + (p.hy - p.y) * 0.05) * 0.84;
          p.x += p.vx; p.y += p.vy;
          ctx.fillRect(p.x, p.y, dot, dot);
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const move = (e) => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = -9999; mouse.y = -9999; };
    let rt;
    const resize = () => { clearTimeout(rt); rt = setTimeout(build, 150); };

    document.fonts.load("900 100px Archivo").finally(() => {
      if (!alive) return;
      build();
      tick();
    });
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      clearTimeout(rt);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
    };
  }, [text]);

  return <canvas ref={ref} data-testid="hero-particle-name" aria-hidden="true" className="block h-[26vw] max-h-[380px] min-h-[96px] w-full touch-pan-y" />;
};
