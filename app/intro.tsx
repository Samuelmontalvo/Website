"use client";

import { useEffect, useRef } from "react";

// Decorative curves, independent of the publications and any participant data.
// Paint once at display resolution, then reveal the finished canvas with CSS.
export function Intro() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;

    function draw(ctx: CanvasRenderingContext2D) {
      const { width, height } = canvas.getBoundingClientRect();
      if (!width || !height) return;
      const scale = Math.min(2, window.devicePixelRatio);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx.scale(scale, scale);
      const color = ctx.createLinearGradient(0, 0, width, 0);
      color.addColorStop(0, "rgba(140,21,21,0)");
      color.addColorStop(.23, "rgba(140,21,21,.32)");
      color.addColorStop(.8, "rgba(140,21,21,.22)");
      color.addColorStop(1, "rgba(140,21,21,.45)");
      ctx.strokeStyle = color;
      ctx.lineWidth = .85;
      for (let i = 0; i <= 32; i++) {
        const t = i / 32;
        ctx.beginPath();
        ctx.moveTo(0, (.37 + .22 * t) * height);
        ctx.bezierCurveTo(width * .2, height * (.98 - .72 * t),
          width * .26, height * (.02 + t * .31), width * .51, height * (.46 + .27 * t));
        ctx.bezierCurveTo(width * .74, height * (.87 + .23 * t),
          width * .9, height * (.43 - .57 * t), width, height * (.44 + .28 * t));
        ctx.stroke();
      }
    }

    draw(context);
    const observer = new ResizeObserver(() => draw(context));
    observer.observe(canvas);
    if (!window.location.hash && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      canvas.classList.add("intro-playing");
    }
    return () => observer.disconnect();
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="intro-wave" />;
}
