"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "./gsap";

/**
 * Lenis smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync.
 * Anchor links respect each section's scroll-margin-top. Dialogs pause it via
 * the growdesk:lock / growdesk:unlock window events.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({ duration: 1.15, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const lock = () => lenis.stop();
    const unlock = () => lenis.start();
    window.addEventListener("growdesk:lock", lock);
    window.addEventListener("growdesk:unlock", unlock);

    return () => {
      window.removeEventListener("growdesk:lock", lock);
      window.removeEventListener("growdesk:unlock", unlock);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return null;
}
