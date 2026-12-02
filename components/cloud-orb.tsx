"use client";

import { type PointerEvent, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const skills = [
  { name: "AWS", detail: "Cloud infrastructure", position: "left-[3%] top-[26%]" },
  { name: "Terraform", detail: "Infrastructure as Code", position: "right-[1%] top-[31%]" },
  { name: "CI/CD", detail: "Build and release automation", position: "right-[10%] bottom-[19%]" },
  { name: "DevSecOps", detail: "Security throughout delivery", position: "left-[8%] bottom-[20%]" },
  { name: "Azure", detail: "Enterprise cloud", position: "left-1/2 top-[5%] -translate-x-1/2" },
  { name: "TypeScript", detail: "Software engineering", position: "left-1/2 bottom-[5%] -translate-x-1/2" },
];

export default function CloudOrb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const activeSkill = skills.find((skill) => skill.name === selectedSkill);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      y: ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
    };
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let raf = 0;
    const particles = Array.from({ length: 34 }, (_, i) => ({
      angle: (Math.PI * 2 * i) / 34,
      radius: 52 + (i % 5) * 16,
      speed: 0.0007 + (i % 4) * 0.00017,
      depth: 0.45 + (i % 6) * 0.09,
    }));

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const w = rect.width;
      const h = rect.height;
      const cx = w / 2;
      const cy = h / 2;
      ctx.clearRect(0, 0, w, h);

      const glow = ctx.createRadialGradient(cx, cy, 15, cx, cy, Math.min(w, h) * 0.42);
      glow.addColorStop(0, "rgba(34,211,238,.20)");
      glow.addColorStop(0.45, "rgba(59,130,246,.08)");
      glow.addColorStop(1, "rgba(2,8,23,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(w, h) * 0.46, 0, Math.PI * 2);
      ctx.fill();

      const points = particles.map((p) => {
        const a = p.angle + frame * p.speed;
        const x = cx + Math.cos(a) * p.radius * 1.35 + pointerRef.current.x * p.depth * 14;
        const y = cy + Math.sin(a) * p.radius * 0.72 + pointerRef.current.y * p.depth * 10;
        return { x, y, depth: p.depth };
      });

      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 78) {
            ctx.strokeStyle = `rgba(34,211,238,${0.13 * (1 - dist / 78)})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(points[i].x, points[i].y);
            ctx.lineTo(points[j].x, points[j].y);
            ctx.stroke();
          }
        }
      }

      points.forEach((p, i) => {
        ctx.fillStyle = i % 7 === 0 ? "rgba(125,211,252,.95)" : "rgba(255,255,255,.50)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, i % 7 === 0 ? 2.8 : 1.4, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.strokeStyle = "rgba(125,211,252,.28)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.min(w, h) * 0.33, Math.min(w, h) * 0.18, -0.18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.min(w, h) * 0.25, Math.min(w, h) * 0.31, 0.55, 0, Math.PI * 2);
      ctx.stroke();

      frame++;
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[520px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => { pointerRef.current = { x: 0, y: 0 }; }}
    >
      <div className="absolute inset-[16%] rounded-full border border-cyan-300/20 bg-gradient-to-br from-cyan-300/10 via-blue-500/5 to-transparent shadow-[0_0_100px_rgba(34,211,238,.13)] backdrop-blur-sm" />
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />
      <div
        aria-live="polite"
        className="absolute left-1/2 top-1/2 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] border border-cyan-200/25 bg-[#071a33]/90 p-4 text-center shadow-2xl shadow-cyan-500/10 backdrop-blur-xl"
      >
        <motion.div
          key={activeSkill?.name ?? "platform"}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-full"
        >
          <p className={activeSkill ? "text-sm font-bold text-white" : "text-2xl font-black tracking-tight text-white"}>
            {activeSkill?.name ?? "SM"}
          </p>
          <p className="mt-2 text-[9px] font-bold uppercase leading-4 tracking-[.16em] text-cyan-300">
            {activeSkill?.detail ?? "Select a skill"}
          </p>
        </motion.div>
      </div>
      {skills.map((skill) => (
        <motion.button
          key={skill.name}
          type="button"
          aria-pressed={activeSkill?.name === skill.name}
          onFocus={() => setSelectedSkill(skill.name)}
          onClick={() => setSelectedSkill(skill.name)}
          className={`absolute ${skill.position} rounded-xl border px-3 py-2 text-xs font-semibold shadow-xl backdrop-blur-lg transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
            activeSkill?.name === skill.name
              ? "border-cyan-300/50 bg-cyan-300/15 text-white"
              : "border-white/10 bg-[#07152b]/80 text-slate-200 hover:border-cyan-300/40 hover:text-white"
          }`}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
        >
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_9px_rgba(34,211,238,.8)]" />
          {skill.name}
        </motion.button>
      ))}
    </div>
  );
}
