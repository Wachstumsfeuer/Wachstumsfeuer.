"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type Spark = { x: number; y: number; life: number; age: number; speed: number; drift: number; size: number };
const clamp = (n: number) => Math.min(1, Math.max(0, n));

export function EmberScene() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = section.current, frame = stage.current, surface = canvas.current;
    if (!root || !frame || !surface) return;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sparks: Spark[] = [];
    let width = 0, height = 0, raf = 0, previous = 0, active = true;
    let progress = 0, time = 0;

    // Pre-render a tiny light texture: each spark is a cheap drawImage call.
    const texture = document.createElement("canvas");
    texture.width = texture.height = 64;
    const tx = texture.getContext("2d");
    if (tx) {
      const g = tx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "#fff5d5");
      g.addColorStop(.14, "#ffcf74");
      g.addColorStop(.35, "#e65d20aa");
      g.addColorStop(1, "#e65d2000");
      tx.fillStyle = g;
      tx.fillRect(0, 0, 64, 64);
    }

    function measure() {
      if (!frame || !root || !surface || !ctx) return;
      const rect = frame.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      updateProgress();
      draw(0);
    }
    function updateProgress() {
      if (!root || !frame) return;
      const range = Math.max(1, root.offsetHeight - frame.offsetHeight);
      const top = Number.parseFloat(window.getComputedStyle(frame).top) || 0;
      progress = clamp((top - root.getBoundingClientRect().top) / range);
      root.style.setProperty("--wf-progress", String(progress));
    }

    function draw(delta: number) {
      if (!ctx || !width || !height) return;
      const mobile = width < 760;
      const x = width * (mobile ? .5 : .73);
      const y = height * (mobile ? .32 : .65);
      const scale = Math.min(width * (mobile ? .62 : .34), height * .63);
      const grow = Math.sin(progress * Math.PI * .83);
      const energy = .10 + grow * .9;
      const flameHeight = scale * (.07 + energy * .83);
      const flameWidth = scale * (.02 + energy * .19);
      ctx.clearRect(0, 0, width, height);

      // Warm light grows from a single ember into a flowing flame.
      ctx.globalCompositeOperation = "source-over";
      const glow = ctx.createRadialGradient(x, y, 0, x, y, scale * (.7 + energy * .35));
      glow.addColorStop(0, `rgba(155, 48, 12, ${.10 + energy * .25})`);
      glow.addColorStop(.35, `rgba(105, 35, 10, ${energy * .14})`);
      glow.addColorStop(1, "rgba(25, 12, 4, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "lighter";
      for (let layer = 0; layer < 9; layer++) {
        const f = layer / 8;
        const h = flameHeight * (1 - f * .4) * (1 + .06 * Math.sin(time * 2.4 + layer));
        const w = flameWidth * (1 - f * .55);
        const offset = Math.sin(time * 1.5 + layer * .85) * w * .55;
        const tip = x + offset + Math.sin(time * 2.8 + layer) * w * .65;
        const gradient = ctx.createLinearGradient(x, y, x, y - h);
        gradient.addColorStop(0, `rgba(255, 205, 115, ${.14 + f * .06})`);
        gradient.addColorStop(.25, `rgba(255, 104, 22, ${.19 - f * .07})`);
        gradient.addColorStop(.65, "rgba(218, 48, 9, .09)");
        gradient.addColorStop(1, "rgba(170, 34, 3, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.moveTo(x - w * .28, y);
        ctx.bezierCurveTo(x - w * 1.3, y - h * .22, x + offset - w * .8, y - h * .45, tip, y - h);
        ctx.bezierCurveTo(tip - w * .42, y - h * .52, x + w * 1.2, y - h * .36, x + w * .28, y);
        ctx.closePath();
        ctx.fill();
      }
      const core = Math.max(14, scale * (.03 + energy * .105));
      ctx.globalAlpha = .95;
      ctx.drawImage(texture, x - core, y - core, core * 2, core * 2);
      ctx.globalAlpha = 1;

      if (delta > 0) {
        const target = Math.round(12 + energy * 62);
        if (sparks.length < target) {
          for (let i = 0; i < Math.min(3, target - sparks.length); i++) {
            sparks.push({ x: (Math.random() - .5) * .15, y: 0, life: 1.4 + Math.random() * 2.9, age: 0, speed: .1 + Math.random() * .23, drift: (Math.random() - .5) * .13, size: .004 + Math.random() * .012 });
          }
        }
        for (let i = sparks.length - 1; i >= 0; i--) {
          sparks[i].age += delta;
          if (sparks[i].age > sparks[i].life) sparks.splice(i, 1);
        }
      }
      for (const p of sparks) {
        const opacity = Math.sin(Math.PI * p.age / p.life) * .87;
        const px = x + scale * (p.x + p.age * p.drift + Math.sin(p.age * 3 + p.drift * 20) * .035) * (.5 + energy);
        const py = y - scale * p.age * p.speed * (.45 + energy * .75);
        const s = Math.max(2, scale * p.size);
        ctx.globalAlpha = opacity;
        ctx.drawImage(texture, px - s, py - s, s * 2, s * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    }

    function tick(now: number) {
      raf = 0;
      if (!active || motion.matches || document.hidden) { previous = 0; return; }
      const dt = previous ? Math.min((now - previous) / 1000, .05) : .016;
      previous = now;
      time += dt;
      draw(dt);
      raf = requestAnimationFrame(tick);
    }
    function sync() {
      updateProgress();
      if (motion.matches) { cancelAnimationFrame(raf); raf = 0; progress = .46; draw(0); }
      else if (active && !document.hidden && !raf) raf = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => { active = entry.isIntersecting; if (!active) { cancelAnimationFrame(raf); raf = 0; previous = 0; } else sync(); });
    observer.observe(root);
    const resize = new ResizeObserver(measure);
    resize.observe(frame);
    window.addEventListener("scroll", sync, { passive: true });
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    measure();
    sync();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      resize.disconnect();
      window.removeEventListener("scroll", sync);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      root.style.removeProperty("--wf-progress");
    };
  }, []);

  return (
    <section ref={section} className="wf-story" aria-label="Wachstumsfeuer – von einem Gedanken zur Veränderung">
      <div ref={stage} className="wf-stage" aria-hidden="true">
        <div className="wf-flame-halo" />
        <canvas ref={canvas} className="wf-canvas" />
        <div className="wf-stage-shade" />
        <div className="wf-progress"><span /></div>
      </div>
      <div className="wf-story-copy">
        <div className="wf-chapter">
          <div className="wf-chapter-inner">
            <p className="wf-kicker">Wachstumsfeuer</p>
            <h1 className="display">Gedanken, die ein <em>Feuer</em> entfachen.</h1>
            <p>Bücher, Gedanken und Impulse für ein bewusstes Leben. Alles beginnt mit einem Funken.</p>
            <div className="wf-actions"><Link href="/buecher" className="wf-button">Bücher entdecken <span aria-hidden="true">→</span></Link><a className="wf-outline" href="#funke">Die Idee <span aria-hidden="true">↓</span></a></div>
          </div>
        </div>
        <div id="funke" className="wf-chapter">
          <div className="wf-chapter-inner">
            <p className="wf-kicker">Der Funke</p>
            <h2 className="display">Ein Gedanke<br />kann alles <em>verändern.</em></h2>
            <p>Ein gutes Buch öffnet eine neue Perspektive. Was du daraus machst, liegt bei dir.</p>
            <Link className="wf-text-link" href="/buecher">Neue Gedanken entdecken <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <div className="wf-chapter">
          <div className="wf-chapter-inner">
            <p className="wf-kicker">Das Wachstum</p>
            <h2 className="display">Nicht nur lesen.<br /><em>Danach leben.</em></h2>
            <p>Aus kleinen Entscheidungen entsteht ein neues Leben. Pflege das Feuer, jeden Tag ein bisschen.</p>
            <a className="wf-button" href="#themen">Finde deinen nächsten Impuls <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
