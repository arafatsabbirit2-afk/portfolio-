
"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";

type Point = {
  x: number;
  y: number;
};

type Particle = Point & {
  vx: number;
  vy: number;
};

type Ripple = Point & {
  born: number;
  strength: number;
};

type Mode = "global" | "sphere";

// Particle settings
const settings = {
  desktopParticles: 85,
  mobileParticles: 35,

  particleRadius: 1.65,
  particleOpacity: 0.40,

  linkDistance: 135,
  linkOpacity: 0.28,
  linkWidth: 0.75,

  speed: 18,
  density: 12000,

  mouseRadius: 135,
  mouseLinkOpacity: 0.40,

  rippleSpeed: 145,
  rippleLifetime: 1900,
};

export default function HeroBackground({
  mode = "sphere",
}: {
  mode?: Mode;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = canvasRef.current;

    if (!element) return;

    const context = element.getContext("2d");

    if (!context) return;

    const canvas = element;
    const ctx = context;

    const root = document.documentElement;
    const global = mode === "global";

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    let w = 0;
    let h = 0;
    let frame = 0;
    let last = 0;
    let time = 0;

    let visible = true;
    let compact = false;
    let dark = root.classList.contains("dark");

    let paused =
      root.dataset.portfolioMotionPaused === "true";

    let particles: Particle[] = [];
    let ripples: Ripple[] = [];

    let mouse: Point | null = null;
    let target: Point | null = null;

    let mouseWeight = 0;
    let lastRipple = -Infinity;

    // Theme color

    function color(alpha: number) {
      return dark
        ? `rgba(133,214,142,${alpha})`
        : `rgba(40,120,61,${alpha})`;
    }

    // Smooth liquid distortion

    function distort(
      x: number,
      y: number,
      now: number
    ): Point {
      let dx = 0;
      let dy = 0;

      for (const ripple of ripples) {
        const age = (now - ripple.born) / 1000;

        const ax = x - ripple.x;
        const ay = y - ripple.y;

        const distance = Math.hypot(ax, ay) || 1;

        const front =
          distance - age * settings.rippleSpeed;

        const wave =
          Math.sin(front * 0.085) *
          Math.exp(-front * front / 2300) *
          Math.exp(-age * 1.8) *
          ripple.strength;

        dx += (ax / distance) * wave;
        dy += (ay / distance) * wave;
      }

      if (mouse) {
        const ax = x - mouse.x;
        const ay = y - mouse.y;

        const distance = Math.hypot(ax, ay) || 1;

        const force =
          Math.exp(-distance * distance / 12500) *
          (global ? 7 : 12) *
          mouseWeight;

        dx += (ax / distance) * force;
        dy += (ay / distance) * force;
      }

      return {
        x: x + dx,
        y: y + dy,
      };
    }

    // Main animation

    function draw(now: number, dt: number) {
      if (!w || !h) return;

      ctx.clearRect(0, 0, w, h);

      ripples = ripples.filter(
        (r) =>
          now - r.born < settings.rippleLifetime
      );

      // Smooth mouse tracking

      const ease = 1 - Math.exp(-dt * 10);

      if (target) {
        if (!mouse) mouse = { ...target };

        mouse.x += (target.x - mouse.x) * ease;
        mouse.y += (target.y - mouse.y) * ease;
      }

      mouseWeight +=
        ((target ? 1 : 0) - mouseWeight) * ease;

      if (!target && mouseWeight < 0.005) {
        mouse = null;
        mouseWeight = 0;
      }

      // =========================
      // GLOBAL PARTICLE NETWORK
      // =========================

      if (global) {
        const points = particles.map((p) => {
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          if (p.x < 0 || p.x > w) {
            p.vx *= -1;
            p.x = Math.max(0, Math.min(w, p.x));
          }

          if (p.y < 0 || p.y > h) {
            p.vy *= -1;
            p.y = Math.max(0, Math.min(h, p.y));
          }

          return distort(p.x, p.y, now);
        });

        const linkDistance = compact
          ? 85
          : settings.linkDistance;

        ctx.lineWidth = settings.linkWidth;

        for (let i = 0; i < points.length; i++) {
          const p = points[i];

          // Particle connections

          for (
            let j = i + 1;
            j < points.length;
            j++
          ) {
            const q = points[j];

            const distance = Math.hypot(
              p.x - q.x,
              p.y - q.y
            );

            if (distance >= linkDistance) continue;

            ctx.strokeStyle = color(
              (1 - distance / linkDistance) *
                settings.linkOpacity
            );

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }

          const near = mouse
            ? Math.max(
                0,
                1 -
                  Math.hypot(
                    p.x - mouse.x,
                    p.y - mouse.y
                  ) /
                    settings.mouseRadius
              ) * mouseWeight
            : 0;

          // Particle dots

          ctx.fillStyle = color(
            settings.particleOpacity + near * 0.20
          );

          ctx.beginPath();

          ctx.arc(
            p.x,
            p.y,
            settings.particleRadius + near * 0.7,
            0,
            Math.PI * 2
          );

          ctx.fill();

          // Cursor connection

          if (mouse && near > 0.2) {
            ctx.strokeStyle = color(
              near *
                settings.mouseLinkOpacity *
                Math.min(1, (near - 0.2) / 0.2)
            );

            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        // Soft water ripple

        for (const ripple of ripples) {
          const age = (now - ripple.born) / 1000;

          const progress = Math.min(
            1,
            (age * 1000) / settings.rippleLifetime
          );

          ctx.strokeStyle = color(
            0.16 *
              (1 - progress) ** 2 *
              Math.min(1, age * 12)
          );

          ctx.lineWidth = 0.75;

          ctx.beginPath();

          ctx.arc(
            ripple.x,
            ripple.y,
            Math.max(0, age * settings.rippleSpeed),
            0,
            Math.PI * 2
          );

          ctx.stroke();
        }

        return;
      }

      // =========================
      // HERO ONLY WIREFRAME SPHERE
      // =========================

      const radius = Math.min(
        w * (compact ? 0.36 : 0.24),
        h * 0.34,
        310
      );

      const cx =
        w * (compact ? 0.70 : 0.75) +
        Math.sin(time * 0.43) * 7;

      const cy =
        h * (compact ? 0.32 : 0.44) +
        Math.cos(time * 0.65) * 10;

      const angle = time * 0.18;

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      const ct = Math.cos(0.55);
      const st = Math.sin(0.55);

      function project(lat: number, lon: number) {
        const r =
          radius *
          (
            1 +
            0.048 *
              Math.sin(
                lon * 5 + time * 1.6 + lat * 4
              ) +
            0.035 *
              Math.cos(lat * 7 - time)
          );

        const x =
          r * Math.cos(lat) * Math.cos(lon);

        const y = r * Math.sin(lat);

        const z =
          r * Math.cos(lat) * Math.sin(lon);

        const X = x * cos + z * sin;
        const Z = -x * sin + z * cos;

        const Y = y * ct - Z * st;

        const depth = y * st + Z * ct;

        const camera = radius * 4 + 1;

        const scale =
          camera / (camera - depth * 0.65);

        return distort(
          cx + X * scale,
          cy + Y * scale,
          now
        );
      }

      const rings = compact ? 12 : 23;
      const meridians = compact ? 10 : 16;
      const steps = compact ? 48 : 80;

      ctx.lineWidth = 0.8;

      ctx.strokeStyle = color(
        compact ? 0.17 : dark ? 0.39 : 0.30
      );

      // Horizontal lines

      for (let k = 0; k < rings; k++) {
        ctx.beginPath();

        for (let j = 0; j <= steps; j++) {
          const p = project(
            -Math.PI / 2 +
              ((k + 1) / (rings + 1)) * Math.PI,

            (j / steps) * Math.PI * 2
          );

          if (j === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }

        ctx.closePath();
        ctx.stroke();
      }

      // Vertical lines

      ctx.strokeStyle = color(
        compact ? 0.12 : dark ? 0.28 : 0.22
      );

      for (let k = 0; k < meridians; k++) {
        ctx.beginPath();

        for (let j = 0; j <= steps; j++) {
          const p = project(
            -Math.PI / 2 +
              (j / steps) * Math.PI,

            (k / meridians) * Math.PI * 2
          );

          if (j === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            ctx.lineTo(p.x, p.y);
          }
        }

        ctx.stroke();
      }
    }

    // Animation loop

    function stop() {
      if (frame) cancelAnimationFrame(frame);

      frame = 0;
      last = 0;
    }

    function tick(now: number) {
      frame = 0;

      if (
        !visible ||
        paused ||
        document.hidden ||
        reducedMotion.matches
      ) {
        return;
      }

      if (
        !last ||
        now - last >= (compact ? 31 : 15)
      ) {
        const dt = last
          ? Math.min((now - last) / 1000, 0.05)
          : 0;

        last = now;
        time += dt;

        draw(now, dt);
      }

      frame = requestAnimationFrame(tick);
    }

    function sync() {
      stop();

      mouse = null;
      target = null;
      mouseWeight = 0;
      ripples = [];

      if (
        visible &&
        !paused &&
        !document.hidden &&
        !reducedMotion.matches
      ) {
        frame = requestAnimationFrame(tick);
      } else if (visible) {
        draw(performance.now(), 0);
      }
    }

    // Responsive canvas

    function resize() {
      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      const oldW = w;
      const oldH = h;

      w = rect.width;
      h = rect.height;

      compact = w < 768;

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        compact ? 1.5 : 2
      );

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (global) {
        const count = Math.min(
          compact
            ? settings.mobileParticles
            : settings.desktopParticles,

          Math.max(
            16,
            Math.floor(w * h / settings.density)
          )
        );

        particles = particles
          .slice(0, count)
          .map((p) => ({
            ...p,
            x: oldW ? (p.x * w) / oldW : p.x,
            y: oldH ? (p.y * h) / oldH : p.y,
          }));

        while (particles.length < count) {
          particles.push({
            x: Math.random() * w,
            y: Math.random() * h,

            vx:
              (Math.random() - 0.5) *
              settings.speed,

            vy:
              (Math.random() - 0.5) *
              settings.speed,
          });
        }
      }

      draw(performance.now(), 0);
    }

    // Mouse interaction

    function pointer(
      event: PointerEvent,
      force = false
    ) {
      if (
        reducedMotion.matches ||
        paused ||
        !visible ||
        document.hidden ||
        (!force && event.pointerType === "touch")
      ) {
        return;
      }

      const rect = canvas.getBoundingClientRect();

      const point = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };

      if (
        point.x < 0 ||
        point.x > w ||
        point.y < 0 ||
        point.y > h
      ) {
        target = null;
        return;
      }

      target = point;

      const now = performance.now();

      if (force || now - lastRipple > 220) {
        ripples.push({
          ...point,
          born: now,
          strength: global
            ? force ? 16 : 10
            : force ? 25 : 16,
        });

        if (ripples.length > 7) {
          ripples.shift();
        }

        lastRipple = now;
      }
    }

    const move = (e: PointerEvent) => pointer(e);

    const down = (e: PointerEvent) => {
      if (
        e.target instanceof Element &&
        e.target.closest("button,a,input,textarea,select,label")
      ) {
        return;
      }

      pointer(e, true);
    };

    const leave = () => {
      target = null;
    };

    const up = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        leave();
      }
    };

    // Theme and pause controls

    const updateTheme = () => {
      dark = root.classList.contains("dark");
      draw(performance.now(), 0);
    };

    const updatePause = () => {
      paused =
        root.dataset.portfolioMotionPaused === "true";

      sync();
    };

    // Observers

    const resizeObserver = new ResizeObserver(resize);

    resizeObserver.observe(canvas);

    const visibilityObserver = global
      ? null
      : new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          sync();
        });

    visibilityObserver?.observe(canvas);

    const themeObserver = new MutationObserver(
      updateTheme
    );

    themeObserver.observe(root, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const pauseObserver = new MutationObserver(
      updatePause
    );

    pauseObserver.observe(root, {
      attributes: true,
      attributeFilter: ["data-portfolio-motion-paused"],
    });

    // Events

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("scroll", leave, {
      passive: true,
    });

    root.addEventListener("pointerleave", leave);

    document.addEventListener(
      "visibilitychange",
      sync
    );

    reducedMotion.addEventListener("change", sync);

    resize();
    sync();

    // Cleanup

    return () => {
      stop();

      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
      themeObserver.disconnect();
      pauseObserver.disconnect();

      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("scroll", leave);

      root.removeEventListener("pointerleave", leave);

      document.removeEventListener(
        "visibilitychange",
        sync
      );

      reducedMotion.removeEventListener("change", sync);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      className={
        mode === "global"
          ? "portfolio-global-canvas"
          : "portfolio-hero-canvas"
      }
      aria-hidden="true"
    />
  );
}

// Whole website background

export function GlobalBackground() {
  const t = useTranslations("Hero");

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.portfolioMotionPaused =
      String(paused);

    return () => {
      delete document.documentElement.dataset
        .portfolioMotionPaused;
    };
  }, [paused]);

  return (
    <>
      <HeroBackground mode="global" />

      {/* <button
        type="button"
        className="portfolio-global-pause"
        aria-label={paused ? t("resume") : t("pause")}
        title={paused ? t("resume") : t("pause")}
        onClick={() => setPaused((v) => !v)}
      >
        {paused ? (
          <Play size={16} aria-hidden="true" />
        ) : (
          <Pause size={16} aria-hidden="true" />
        )}
      </button> */}
    </>
  );
}
