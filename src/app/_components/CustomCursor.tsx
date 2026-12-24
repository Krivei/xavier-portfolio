"use client";

import { useEffect, useRef, useState } from "react";
import {
  playCrackSfx,
  playGenjutsuSfx,
  preloadGenjutsuAudio,
} from "@/lib/sound";

const HOLD_DELAY_MS = 220; // Ignore normal quick clicks
const PHASE_1_END_MS = 850; // Initial crack
const GENJUTSU_LEAD_MS = 240; // Trigger genjutsu.mp3 slightly before shatter wipe
const PHASE_2_END_MS = 1650; // Phase 3 shatter & invert wipe
const SHATTER_MS = 480;
const CANCEL_MOVE_PX = 12; // Cancel hold if user drags/selects text

interface CrackStroke {
  d: string;
  width: number;
  opacity?: number;
}

interface CrackPattern {
  phase1: CrackStroke[];
  phase2: CrackStroke[];
  phase3: CrackStroke[];
}

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function fmt(n: number) {
  return Math.round(n * 10) / 10;
}

/** Procedurally generates a fresh, balanced 3-phase glass crack pattern. */
function generateCrackPattern(): CrackPattern {
  const spokeCount = Math.floor(rand(5, 8)); // 5, 6, or 7 spokes
  const baseOffset = rand(0, Math.PI * 2);

  const phase1: CrackStroke[] = [];
  const phase2: CrackStroke[] = [];
  const phase3: CrackStroke[] = [];

  const innerRingPts: { x: number; y: number }[] = [];
  const midRingPts: { x: number; y: number }[] = [];

  for (let i = 0; i < spokeCount; i++) {
    const baseAngle =
      baseOffset + (i / spokeCount) * Math.PI * 2 + rand(-0.22, 0.22);

    const pt = (r: number, jitterAngle: number) => {
      const a = baseAngle + jitterAngle;
      return { x: Math.cos(a) * r, y: Math.sin(a) * r };
    };

    // Phase 1 core segments
    const p1a = pt(rand(14, 22), rand(-0.18, 0.18));
    const p1b = pt(rand(30, 44), rand(-0.24, 0.24));
    innerRingPts.push(p1a);

    phase1.push({
      d: `M0 0 L${fmt(p1a.x)} ${fmt(p1a.y)} L${fmt(p1b.x)} ${fmt(p1b.y)}`,
      width: fmt(rand(1.8, 2.2)),
    });

    // Occasional tiny core splinter
    if (Math.random() > 0.45) {
      const spAngle = baseAngle + (Math.random() > 0.5 ? 1 : -1) * rand(0.45, 0.85);
      const spLen = rand(12, 20);
      phase1.push({
        d: `M${fmt(p1a.x)} ${fmt(p1a.y)} L${fmt(
          p1a.x + Math.cos(spAngle) * spLen
        )} ${fmt(p1a.y + Math.sin(spAngle) * spLen)}`,
        width: 1.1,
      });
    }

    // Phase 2 mid fracture segments
    const p2a = pt(rand(62, 86), rand(-0.22, 0.22));
    const p2b = pt(rand(98, 128), rand(-0.26, 0.26));
    const p2c = pt(rand(138, 168), rand(-0.24, 0.24));
    midRingPts.push(p2a);

    phase2.push({
      d: `M${fmt(p1b.x)} ${fmt(p1b.y)} L${fmt(p2a.x)} ${fmt(p2a.y)} L${fmt(
        p2b.x
      )} ${fmt(p2b.y)} L${fmt(p2c.x)} ${fmt(p2c.y)}`,
      width: fmt(rand(1.8, 2.2)),
    });

    // Side branches in Phase 2
    const branchCount = Math.random() > 0.35 ? 1 : 2;
    for (let b = 0; b < branchCount; b++) {
      const origin = b === 0 ? p2a : p2b;
      const side = Math.random() > 0.5 ? 1 : -1;
      const bAngle = baseAngle + side * rand(0.45, 0.9);
      const bLen1 = rand(26, 46);
      const bMid = {
        x: origin.x + Math.cos(bAngle) * bLen1,
        y: origin.y + Math.sin(bAngle) * bLen1,
      };
      const bLen2 = rand(16, 30);
      const bAngle2 = bAngle + rand(-0.35, 0.35);
      const bEnd = {
        x: bMid.x + Math.cos(bAngle2) * bLen2,
        y: bMid.y + Math.sin(bAngle2) * bLen2,
      };
      phase2.push({
        d: `M${fmt(origin.x)} ${fmt(origin.y)} L${fmt(bMid.x)} ${fmt(
          bMid.y
        )} L${fmt(bEnd.x)} ${fmt(bEnd.y)}`,
        width: fmt(rand(1.05, 1.35)),
      });
    }

    // Phase 3 outer blast segments
    const p3a = pt(rand(195, 240), rand(-0.22, 0.22));
    const p3b = pt(rand(260, 320), rand(-0.24, 0.24));
    phase3.push({
      d: `M${fmt(p2c.x)} ${fmt(p2c.y)} L${fmt(p3a.x)} ${fmt(p3a.y)} L${fmt(
        p3b.x
      )} ${fmt(p3b.y)}`,
      width: fmt(rand(2.0, 2.5)),
    });
  }

  // Connect inner ring (Phase 1)
  if (innerRingPts.length >= 3) {
    const innerD =
      innerRingPts
        .map((p, i) => `${i === 0 ? "M" : "L"}${fmt(p.x)} ${fmt(p.y)}`)
        .join(" ") + " Z";
    phase1.push({ d: innerD, width: 1.15, opacity: 0.78 });
  }

  // Connect one jagged mid ring (Phase 2)
  if (midRingPts.length >= 3) {
    const midD =
      midRingPts
        .map((p, i) => `${i === 0 ? "M" : "L"}${fmt(p.x)} ${fmt(p.y)}`)
        .join(" ") + " Z";
    phase2.push({ d: midD, width: 1.25, opacity: 0.72 });
  }

  return { phase1, phase2, phase3 };
}

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const crackLayerRef = useRef<HTMLDivElement>(null);
  const wipeRef = useRef<HTMLDivElement>(null);
  const ripple1Ref = useRef<HTMLDivElement>(null);
  const ripple2Ref = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressing, setPressing] = useState(false);
  const [crackPhase, setCrackPhase] = useState<0 | 1 | 2 | 3>(0);
  const [crackPos, setCrackPos] = useState({ x: 0, y: 0 });
  const [pattern, setPattern] = useState<CrackPattern | null>(null);

  // Restore saved theme & preload genjutsu audio on mount
  useEffect(() => {
    preloadGenjutsuAudio();
    try {
      const saved = window.localStorage.getItem("xavier-theme");
      if (saved === "light") {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
      } else {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    // Hold-to-crack state
    let holdActive = false;
    let holdStart = 0;
    let holdOriginX = 0;
    let holdOriginY = 0;
    let currentPhase: 0 | 1 | 2 | 3 = 0;
    let genjutsuPlayed = false;
    let shattering = false;
    let shatterStart = 0;
    let shatterMaxRadius = 0;

    const getMaxRadius = (x: number, y: number) => {
      const dx = Math.max(x, window.innerWidth - x);
      const dy = Math.max(y, window.innerHeight - y);
      return Math.hypot(dx, dy) + 32;
    };

    const setCircleEl = (
      el: HTMLDivElement | null,
      x: number,
      y: number,
      radius: number,
      opacity = 1
    ) => {
      if (!el) return;
      if (radius <= 0.5 || opacity <= 0.01) {
        el.style.opacity = "0";
        el.style.width = "0px";
        el.style.height = "0px";
        return;
      }
      const diameter = radius * 2;
      el.style.opacity = String(opacity);
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.width = `${diameter}px`;
      el.style.height = `${diameter}px`;
    };

    const setWipeCircle = (x: number, y: number, radius: number) => {
      setCircleEl(wipeRef.current, x, y, radius, 1);
    };

    const setRipples = (x: number, y: number, t: number, maxRadius: number) => {
      // Staggered inner ripple rings lagging behind the main wipe edge
      const t1 = Math.max(0, Math.min((t - 0.12) / 0.88, 1));
      const t2 = Math.max(0, Math.min((t - 0.24) / 0.76, 1));
      const e1 = 1 - Math.pow(1 - t1, 3);
      const e2 = 1 - Math.pow(1 - t2, 3);

      setCircleEl(ripple1Ref.current, x, y, e1 * maxRadius * 0.92, (1 - t1) * 0.85);
      setCircleEl(ripple2Ref.current, x, y, e2 * maxRadius * 0.78, (1 - t2) * 0.75);
    };

    const toggleTheme = () => {
      const root = document.documentElement;
      const isLight = root.classList.contains("light");
      if (isLight) {
        root.classList.remove("light");
        root.classList.add("dark");
        try {
          window.localStorage.setItem("xavier-theme", "dark");
        } catch {
          // ignore
        }
      } else {
        root.classList.remove("dark");
        root.classList.add("light");
        try {
          window.localStorage.setItem("xavier-theme", "light");
        } catch {
          // ignore
        }
      }
    };

    const cancelHold = () => {
      if (!holdActive || shattering) return;
      holdActive = false;
      currentPhase = 0;
      genjutsuPlayed = false;
      setCrackPhase(0);
    };

    const handleMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      if (holdActive && !shattering) {
        const moved = Math.hypot(
          e.clientX - holdOriginX,
          e.clientY - holdOriginY
        );
        if (moved > CANCEL_MOVE_PX) {
          cancelHold();
        }
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select")
      );
      setHovering(isInteractive);
    };

    const handleDown = (e: MouseEvent) => {
      if (e.button !== 0) return;

      // Ignore clicks on browser scrollbars (right/bottom edges)
      const onVerticalScrollbar =
        e.clientX >= document.documentElement.clientWidth;
      const onHorizontalScrollbar =
        e.clientY >= document.documentElement.clientHeight;
      if (onVerticalScrollbar || onHorizontalScrollbar) return;

      setPressing(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select")
      );
      if (isInteractive || shattering) return;

      holdActive = true;
      currentPhase = 0;
      genjutsuPlayed = false;
      holdStart = performance.now();
      holdOriginX = e.clientX;
      holdOriginY = e.clientY;
      mouseX = e.clientX;
      mouseY = e.clientY;
      setCrackPos({ x: e.clientX, y: e.clientY });
      setPattern(generateCrackPattern());
    };

    const handleUp = () => {
      setPressing(false);
      cancelHold();
    };

    const handleLeave = () => {
      setVisible(false);
      cancelHold();
    };

    const handleEnter = () => setVisible(true);

    const animate = (now: number) => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }

      if (holdActive && !shattering) {
        const elapsed = now - holdStart;

        // Fire genjutsu SFX slightly early so it peaks right as the wipe expands
        if (!genjutsuPlayed && elapsed >= PHASE_2_END_MS - GENJUTSU_LEAD_MS) {
          genjutsuPlayed = true;
          playGenjutsuSfx();
        }

        if (elapsed >= PHASE_2_END_MS) {
          // Phase 3: Shatter & theme swap
          currentPhase = 3;
          setCrackPhase(3);
          holdActive = false;
          shattering = true;
          shatterStart = now;
          shatterMaxRadius = getMaxRadius(holdOriginX, holdOriginY);
        } else if (elapsed >= PHASE_1_END_MS && currentPhase < 2) {
          // Phase 2: Expanding shatter web
          currentPhase = 2;
          setCrackPhase(2);
          playCrackSfx(2);
        } else if (elapsed >= HOLD_DELAY_MS && currentPhase < 1) {
          // Phase 1: Small core crack
          currentPhase = 1;
          setCrackPhase(1);
          playCrackSfx(1);
        }
      } else if (shattering) {
        const t = Math.min((now - shatterStart) / SHATTER_MS, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const radius = eased * shatterMaxRadius;
        setWipeCircle(holdOriginX, holdOriginY, radius);
        setRipples(holdOriginX, holdOriginY, t, shatterMaxRadius);

        if (t >= 1) {
          toggleTheme();
          shattering = false;
          currentPhase = 0;
          genjutsuPlayed = false;
          setCrackPhase(0);
          setWipeCircle(holdOriginX, holdOriginY, 0);
          setCircleEl(ripple1Ref.current, holdOriginX, holdOriginY, 0, 0);
          setCircleEl(ripple2Ref.current, holdOriginX, holdOriginY, 0, 0);
        }
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mousedown", handleDown);
    window.addEventListener("mouseup", handleUp);
    window.addEventListener("blur", handleUp);
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mousedown", handleDown);
      window.removeEventListener("mouseup", handleUp);
      window.removeEventListener("blur", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, []);

  return (
    <>
      {/* Procedurally randomized 3-phase glass crack SVG */}
      <div
        ref={crackLayerRef}
        aria-hidden="true"
        style={{
          left: `${crackPos.x}px`,
          top: `${crackPos.y}px`,
          transform: "translate(-50%, -50%)",
        }}
        className={`pointer-events-none fixed z-[9992] mix-blend-difference hidden md:block transition-opacity duration-150 ${
          crackPhase > 0 ? "opacity-100" : "opacity-0"
        }`}
      >
        <svg
          width="680"
          height="680"
          viewBox="-340 -340 680 680"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#f4f4f0] overflow-visible"
        >
          {pattern && crackPhase >= 1 && (
            <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="0" cy="0" r="2.6" fill="currentColor" />
              {pattern.phase1.map((s, idx) => (
                <path
                  key={`p1-${idx}`}
                  d={s.d}
                  strokeWidth={s.width}
                  opacity={s.opacity ?? 1}
                />
              ))}
            </g>
          )}

          {pattern && crackPhase >= 2 && (
            <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              {pattern.phase2.map((s, idx) => (
                <path
                  key={`p2-${idx}`}
                  d={s.d}
                  strokeWidth={s.width}
                  opacity={s.opacity ?? 1}
                />
              ))}
            </g>
          )}

          {pattern && crackPhase >= 3 && (
            <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              {pattern.phase3.map((s, idx) => (
                <path
                  key={`p3-${idx}`}
                  d={s.d}
                  strokeWidth={s.width}
                  opacity={s.opacity ?? 0.95}
                />
              ))}
            </g>
          )}
        </svg>
      </div>

      {/* Phase 3 shatter wipe overlay + 2 inner ripple rings */}
      <div
        ref={wipeRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9990] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4f4f0] mix-blend-difference opacity-0 hidden md:block"
      />
      <div
        ref={ripple1Ref}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9991] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[#f4f4f0] mix-blend-difference opacity-0 hidden md:block"
      />
      <div
        ref={ripple2Ref}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9991] -translate-x-1/2 -translate-y-1/2 rounded-full border-[2px] border-[#f4f4f0] mix-blend-difference opacity-0 hidden md:block"
      />

      {/* Highlighted trailing circle */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] rounded-full bg-[#f4f4f0] mix-blend-difference transition-[width,height,opacity] duration-200 ease-out hidden md:block ${
          visible && crackPhase === 0 ? "opacity-90" : "opacity-0"
        } ${
          pressing
            ? "h-8 w-8"
            : hovering
            ? "h-20 w-20"
            : "h-10 w-10"
        }`}
      />

      {/* Instant precision dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9999] h-1.5 w-1.5 rounded-full bg-[#f4f4f0] mix-blend-difference transition-opacity duration-150 hidden md:block ${
          visible && !hovering && crackPhase === 0 ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
