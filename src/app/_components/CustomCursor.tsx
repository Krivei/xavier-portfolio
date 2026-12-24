"use client";

import { useEffect, useRef, useState } from "react";
import { playHeartbeat, stopAllHeartbeatAudio, initAudioContext } from "@/lib/sound";
import ItachiEyes from "./ItachiEyes";

interface RippleInstance {
  id: number;
  x: number;
  y: number;
  beat: 1 | 2 | 3;
  variant: "a" | "b";
}

export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const genjutsuAudioRef = useRef<HTMLAudioElement | null>(null);

  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressing, setPressing] = useState(false);

  // Sequence state: 0 = idle, 1..3 = heartbeat beats, 4 = Sharingan climax, 5 = reveal wipe
  const [stage, setStage] = useState<0 | 1 | 2 | 3 | 4 | 5>(0);
  const [targetTheme, setTargetTheme] = useState<"light" | "dark">("light");
  const [ripples, setRipples] = useState<RippleInstance[]>([]);

  // Restore saved theme & preload /sfx/genjutsu.mp3 safely on client mount
  useEffect(() => {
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

    const audio = new Audio("/sfx/genjutsu.mp3");
    audio.preload = "auto";
    audio.volume = 0.85;
    audio.load();
    genjutsuAudioRef.current = audio;

    // Preload Sharingan SVG so it renders instantly on first climax
    const preloadImg = new window.Image();
    preloadImg.src = "/sharingan_triple.svg";
  }, []);

  // Apply GPU-accelerated blur to #app-content based on stage
  useEffect(() => {
    const appContent = document.getElementById("app-content");
    if (!appContent) return;

    if (stage === 1) appContent.style.filter = "blur(2px)";
    else if (stage === 2) appContent.style.filter = "blur(4px)";
    else if (stage === 3 || stage === 4) appContent.style.filter = "blur(8px)";
    else appContent.style.filter = "blur(0px)";
  }, [stage]);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    let timers: number[] = [];
    let isHolding = false;
    let lockedInClimax = false;
    let rippleCounter = 0;

    const clearAllTimers = () => {
      timers.forEach((id) => window.clearTimeout(id));
      timers = [];
    };

    const applyTheme = (nextTheme: "light" | "dark") => {
      const root = document.documentElement;
      if (nextTheme === "light") {
        root.classList.remove("dark");
        root.classList.add("light");
      } else {
        root.classList.remove("light");
        root.classList.add("dark");
      }
      try {
        window.localStorage.setItem("xavier-theme", nextTheme);
      } catch {
        // Ignore
      }
    };

    const cancelSequence = () => {
      if (!isHolding || lockedInClimax) return;
      isHolding = false;
      clearAllTimers();
      stopAllHeartbeatAudio();
      setStage(0);
    };

    const spawnRipple = (x: number, y: number, beat: 1 | 2 | 3) => {
      const idA = ++rippleCounter;
      setRipples((prev) => [...prev, { id: idA, x, y, beat, variant: "a" }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== idA));
      }, 2100);

      // Second staggered echo ring ("dub") ~150ms later, cancelled if released early
      const echoTimer = window.setTimeout(() => {
        if (!isHolding && !lockedInClimax) return;
        const idB = ++rippleCounter;
        setRipples((prev) => [...prev, { id: idB, x, y, beat, variant: "b" }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== idB));
        }, 1900);
      }, 150);
      timers.push(echoTimer);
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, select")
      );
      setHovering(isInteractive);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;

      // Ignore clicks on browser scrollbars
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
      if (isInteractive || lockedInClimax) return;

      // Unlock AudioContext safely inside user pointer gesture
      initAudioContext();

      isHolding = true;
      clearAllTimers();

      const originX = e.clientX;
      const originY = e.clientY;
      const currentlyLight = document.documentElement.classList.contains("light");
      const nextTheme: "light" | "dark" = currentlyLight ? "dark" : "light";
      setTargetTheme(nextTheme);

      // Beat 1: t = 0.6s
      timers.push(
        window.setTimeout(() => {
          if (!isHolding) return;
          setStage(1);
          playHeartbeat(1);
          spawnRipple(originX, originY, 1);
        }, 600)
      );

      // Beat 2: t = 1.4s
      timers.push(
        window.setTimeout(() => {
          if (!isHolding) return;
          setStage(2);
          playHeartbeat(2);
          spawnRipple(originX, originY, 2);
        }, 1400)
      );

      // Beat 3: t = 2.2s
      timers.push(
        window.setTimeout(() => {
          if (!isHolding) return;
          setStage(3);
          playHeartbeat(3);
          spawnRipple(originX, originY, 3);
        }, 2200)
      );

      // Genjutsu Climax: t = 2.5s
      timers.push(
        window.setTimeout(() => {
          if (!isHolding) return;
          lockedInClimax = true;
          isHolding = false;
          setStage(4);

          if (genjutsuAudioRef.current) {
            genjutsuAudioRef.current.currentTime = 0;
            genjutsuAudioRef.current.play().catch(() => {
              // Ignore audio playback errors
            });
          }

          // Hold open eye for ~1.0s, switch theme while covered, then reveal
          const switchTimer = window.setTimeout(() => {
            applyTheme(nextTheme);
            setStage(5);

            const endTimer = window.setTimeout(() => {
              lockedInClimax = false;
              setStage(0);
            }, 520);
            timers.push(endTimer);
          }, 1000);
          timers.push(switchTimer);
        }, 2500)
      );
    };

    const handlePointerUp = () => {
      setPressing(false);
      cancelSequence();
    };

    const handlePointerLeave = () => {
      setVisible(false);
      cancelSequence();
    };

    const handlePointerEnter = () => setVisible(true);

    const animateCursor = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(animateCursor);
    };

    rafId = requestAnimationFrame(animateCursor);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerUp);
    window.addEventListener("blur", handlePointerUp);
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("pointerenter", handlePointerEnter);

    return () => {
      cancelAnimationFrame(rafId);
      clearAllTimers();
      stopAllHeartbeatAudio();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("blur", handlePointerUp);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("pointerenter", handlePointerEnter);
    };
  }, []);

  // Screen overlay color/opacity progression toward target theme
  const overlayBg = targetTheme === "dark" ? "#000000" : "#FFFFFF";
  const overlayOpacity =
    stage === 1
      ? 0.18
      : stage === 2
      ? 0.48
      : stage === 3 || stage === 4
      ? 1
      : 0;

  return (
    <>
      {/* Subtle brightness/darkness & solid Beat 3/4 cover overlay */}
      <div
        aria-hidden="true"
        style={{
          backgroundColor: overlayBg,
          opacity: overlayOpacity,
          transition:
            stage === 5
              ? "opacity 500ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "opacity 380ms ease-out",
        }}
        className="pointer-events-none fixed inset-0 z-[9985] hidden md:block"
      />

      {/* Negative water-ripple rings (2 varied rings per beat) */}
      {ripples.map((r) => (
        <div
          key={r.id}
          aria-hidden="true"
          style={{ left: `${r.x}px`, top: `${r.y}px` }}
          className={`genjutsu-ring z-[9988] hidden md:block genjutsu-ring-${r.beat}-${r.variant}`}
        />
      ))}

      {/* Genjutsu climax: Itachi's eyes open to a spinning Mangekyou Sharingan */}
      {stage === 4 && (
        <div
          aria-hidden="true"
          className="animate-genjutsu-eyes pointer-events-none fixed inset-0 z-[9992] hidden md:flex items-center justify-center"
        >
          <ItachiEyes targetTheme={targetTheme} />
        </div>
      )}
      {/* Highlighted trailing circle */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 left-0 z-[9998] rounded-full bg-[#f4f4f0] mix-blend-difference transition-[width,height,opacity] duration-200 ease-out hidden md:block ${
          visible && stage < 3 ? "opacity-90" : "opacity-0"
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
          visible && !hovering && stage < 3 ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
