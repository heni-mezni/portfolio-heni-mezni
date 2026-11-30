"use client";

import { useEffect, useRef } from "react";

export function HolographicOrb() {
  const orbRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const orb = orbRef.current;
    const hero = orb?.closest(".hero-section");
    if (!(hero instanceof HTMLElement) || !orb) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reducedMotion.matches || !finePointer.matches) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      orb.style.setProperty("--orb-rotate-x", `${(-y * 14).toFixed(2)}deg`);
      orb.style.setProperty("--orb-rotate-y", `${(x * 18).toFixed(2)}deg`);
    };
    const reset = () => {
      orb.style.setProperty("--orb-rotate-x", "0deg");
      orb.style.setProperty("--orb-rotate-y", "0deg");
    };
    const parallax = () => {
      const bounds = hero.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height) - 0.5));
      orb.style.setProperty("--orb-scroll-y", `${(progress * 34).toFixed(1)}px`);
    };

    hero.addEventListener("pointermove", move, { passive: true });
    hero.addEventListener("pointerleave", reset, { passive: true });
    window.addEventListener("scroll", parallax, { passive: true });
    parallax();
    return () => {
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", reset);
      window.removeEventListener("scroll", parallax);
    };
  }, []);

  return (
    <div className="holographic-orb" ref={orbRef} aria-hidden="true">
      <div className="holographic-orb-sphere">
        <span className="holographic-core" />
        <span className="holographic-ring holographic-ring-one" />
        <span className="holographic-ring holographic-ring-two" />
        <span className="holographic-ring holographic-ring-three" />
        <span className="holographic-particle particle-one" />
        <span className="holographic-particle particle-two" />
        <span className="holographic-particle particle-three" />
        <span className="holographic-particle particle-four" />
        <span className="holographic-particle particle-five" />
        <span className="holographic-particle particle-six" />
      </div>
    </div>
  );
}

export function PointerEffects() {
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!glow || !ring) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reducedMotion.matches || !finePointer.matches) return;

    let targetX = -120;
    let targetY = -120;
    let glowX = targetX;
    let glowY = targetY;
    let frame: number | null = null;
    let activeMagnet: HTMLElement | null = null;

    const animate = () => {
      glowX += (targetX - glowX) * 0.18;
      glowY += (targetY - glowY) * 0.18;
      glow.style.transform = `translate3d(${glowX}px, ${glowY}px, 0) translate(-50%, -50%)`;
      if (Math.abs(targetX - glowX) > 0.2 || Math.abs(targetY - glowY) > 0.2) {
        frame = window.requestAnimationFrame(animate);
      } else {
        frame = null;
      }
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      targetX = event.clientX;
      targetY = event.clientY;
      ring.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      ring.classList.add("is-visible");
      if (frame === null) frame = window.requestAnimationFrame(animate);

      const nextMagnet = event.target instanceof Element
        ? event.target.closest<HTMLElement>(".button, .header-contact")
        : null;
      if (activeMagnet !== nextMagnet) {
        activeMagnet?.style.setProperty("--magnet-x", "0px");
        activeMagnet?.style.setProperty("--magnet-y", "0px");
        activeMagnet = nextMagnet;
      }
      if (activeMagnet) {
        const bounds = activeMagnet.getBoundingClientRect();
        const x = Math.max(-6, Math.min(6, (event.clientX - (bounds.left + bounds.width / 2)) * 0.08));
        const y = Math.max(-6, Math.min(6, (event.clientY - (bounds.top + bounds.height / 2)) * 0.08));
        activeMagnet.style.setProperty("--magnet-x", `${x.toFixed(2)}px`);
        activeMagnet.style.setProperty("--magnet-y", `${y.toFixed(2)}px`);
      }
      ring.classList.toggle("is-interactive", Boolean(nextMagnet));
    };

    const leave = () => {
      targetX = -120;
      targetY = -120;
      ring.classList.remove("is-interactive", "is-visible");
      activeMagnet?.style.setProperty("--magnet-x", "0px");
      activeMagnet?.style.setProperty("--magnet-y", "0px");
      activeMagnet = null;
      if (frame === null) frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      if (frame !== null) window.cancelAnimationFrame(frame);
      activeMagnet?.style.removeProperty("--magnet-x");
      activeMagnet?.style.removeProperty("--magnet-y");
    };
  }, []);

  return (
    <div className="pointer-effects" aria-hidden="true">
      <div className="pointer-glow" ref={glowRef} />
      <div className="pointer-ring" ref={ringRef} />
    </div>
  );
}
