"use client";

import { DESKTOP, ease, gsap, MOTION_OK, ScrollTrigger, useGSAP } from "./gsap";

/**
 * All page animation in one place. Every element's natural CSS state is its
 * final state, so with reduced motion (or no JS) the page is simply static.
 * Animations use gsap.from / fromTo, which ScrollTrigger reverts on cleanup.
 *
 * Elements that carry a CSS `transition` (cards, tiles, buttons) are animated
 * with `rise()` instead: an explicit end state, CSS transitions switched off
 * while GSAP drives them, and the inline styles cleared afterwards so hover
 * effects work again. A plain from() on them is not safe: when ScrollTrigger
 * refreshes it re-reads the end values mid CSS-transition and animates
 * hidden -> hidden.
 */
export function PageMotion() {
  useGSAP(() => {
    document.documentElement.classList.add("js");
    const q = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);

    // --- always on: state, not motion ----------------------------------------
    const header = document.querySelector("header");
    const markScrolled = (y: number) => header?.classList.toggle("scrolled", y > 40);
    markScrolled(window.scrollY);
    ScrollTrigger.create({ start: 0, end: "max", onUpdate: (self) => markScrolled(self.scroll()) });

    // The bento's CSS animations (typing, results) start when it is on screen.
    const bento = document.querySelector(".bento");
    if (bento) ScrollTrigger.create({ trigger: bento, start: "top 75%", once: true, onEnter: () => bento.classList.add("is-live") });

    const mm = gsap.matchMedia();

    /** Reveal elements that have CSS transitions; see the note at the top. */
    const rise = (sel: string, from: gsap.TweenVars, opts: { start?: string; stagger?: number; duration?: number } = {}) => {
      gsap.set(sel, { ...from, autoAlpha: 0, transition: "none" });
      const to: gsap.TweenVars = { autoAlpha: 1, x: 0, y: 0, scale: 1 };
      ScrollTrigger.batch(sel, {
        start: opts.start ?? "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, { ...to, duration: opts.duration ?? 1.1, ease: ease.out, stagger: opts.stagger ?? 0.1, overwrite: true, clearProps: "all" }),
      });
    };

    mm.add(MOTION_OK, () => {
      // reading progress
      gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // --- hero: plays on load ------------------------------------------------
      const hero = gsap.timeline({ defaults: { ease: ease.out } });
      hero
        .from("header .bar", { y: -30, autoAlpha: 0, duration: 1 })
        .from(".hero .pill", { y: 20, autoAlpha: 0, duration: 0.8 }, 0.15)
        .from(".hero h1 [data-word]", { yPercent: 115, rotate: 3, duration: 1.1, stagger: 0.045 }, 0.25)
        .from(".hero .sub", { y: 24, autoAlpha: 0, duration: 1 }, 0.7)
        .fromTo(
          ".hero .cta-row > *",
          { y: 20, autoAlpha: 0, transition: "none" },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.1, clearProps: "all" },
          0.85,
        )
        .from(
          ".hero-video",
          { y: 60, scale: 0.86, rotateY: -14, rotateX: 8, autoAlpha: 0, duration: 1.6, ease: "expo.out" },
          0.35,
        );

      // --- generic reveals: section heads, list items ----------------------------
      gsap.set("[data-reveal]", { y: 36, autoAlpha: 0 });
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 1, ease: ease.out, stagger: 0.09, overwrite: true }),
      });

      // --- modules: cards rise in sequence ------------------------------------------
      rise(".mod", { y: 70 }, { start: "top 90%", stagger: 0.14, duration: 1.2 });

      // --- AI panel: the four steps play out like a conversation --------------------
      gsap
        .timeline({ scrollTrigger: { trigger: ".aipanel", start: "top 75%", once: true }, defaults: { ease: ease.out } })
        .from(".aipanel", { y: 50, scale: 0.96, autoAlpha: 0, duration: 1.1 })
        .from(".aipanel .step, .aipanel .aq", { x: -16, autoAlpha: 0, duration: 0.6, stagger: 0.12 }, 0.3)
        .from(".aipanel .src", { scale: 0.8, autoAlpha: 0, duration: 0.5, stagger: 0.07, ease: "back.out(2)" }, 0.6)
        .from(".aipanel .arow", { x: 24, autoAlpha: 0, duration: 0.7, stagger: 0.12 }, 0.85)
        .from(".aipanel .asug", { y: 20, autoAlpha: 0, duration: 0.8 }, 1.25)
        .from(".aipanel .anote", { autoAlpha: 0, duration: 0.6 }, 1.5);

      // --- why: bento tiles assemble ---------------------------------------------------
      rise(".bt", { y: 60, scale: 0.94 }, { start: "top 90%", stagger: 0.09 });

      // --- product tour: the frame opens up as it reaches the middle of the screen -----
      gsap.fromTo(
        ".video",
        { scale: 0.84, borderRadius: 48 },
        { scale: 1, borderRadius: 26, ease: "none", scrollTrigger: { trigger: ".video", start: "top bottom", end: "center center", scrub: 0.6 } },
      );

      // --- how it works: cards, then numbers pop ------------------------------------------
      rise(".flow .card", { y: 50 }, { start: "top 88%", stagger: 0.15, duration: 1 });
      gsap.from(".flow .ico", {
        scale: 0,
        rotate: -90,
        duration: 0.7,
        delay: 0.25,
        ease: "back.out(2.2)",
        stagger: 0.15,
        scrollTrigger: { trigger: ".flow", start: "top 88%", once: true },
      });

      // --- pricing: card rises, price counts up, features tick in ------------------------
      const price = document.querySelector<HTMLElement>("[data-count]");
      const target = Number(price?.dataset.count ?? 0);
      const counter = { v: 0 };
      gsap
        .timeline({ scrollTrigger: { trigger: ".pcard", start: "top 78%", once: true }, defaults: { ease: ease.out } })
        .from(".pcard", { y: 70, scale: 0.97, autoAlpha: 0, duration: 1.2 })
        .to(counter, {
          v: target,
          duration: 1.4,
          ease: "power3.out",
          onUpdate: () => {
            if (price) price.textContent = String(Math.round(counter.v));
          },
        }, 0.3)
        .from(".pfeat li", { x: 18, autoAlpha: 0, duration: 0.6, stagger: 0.06 }, 0.45);

      // --- faq -------------------------------------------------------------------------------
      gsap.from(".faq details", {
        y: 26,
        autoAlpha: 0,
        duration: 0.8,
        ease: ease.out,
        stagger: 0.07,
        scrollTrigger: { trigger: ".faq", start: "top 85%", once: true },
      });

      // --- final CTA: the panel unmasks from the centre ------------------------------------
      gsap
        .timeline({ scrollTrigger: { trigger: ".final", start: "top 80%", once: true }, defaults: { ease: ease.out } })
        .fromTo(".final", { clipPath: "inset(14% 10% 14% 10% round 30px)" }, { clipPath: "inset(0% 0% 0% 0% round 30px)", duration: 1.3, ease: "expo.inOut" })
        // Includes the button, which has a CSS transition: explicit end state + clearProps (see note at top).
        .fromTo(
          ".final > *",
          { y: 30, autoAlpha: 0, transition: "none" },
          { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.12, clearProps: "all" },
          0.6,
        );

      gsap.from(".fgrid > *", {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        ease: ease.out,
        stagger: 0.1,
        scrollTrigger: { trigger: "footer", start: "top 90%", once: true },
      });

      return () => {
        if (price) price.textContent = String(target);
      };
    });

    // --- desktop-only depth: parallax is skipped on phones -----------------------------------
    mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
      gsap.to(".hero-media", {
        yPercent: -12,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-text", {
        y: -60,
        autoAlpha: 0.2,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });
      q(".mpar").forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -4 },
          { yPercent: 4, ease: "none", scrollTrigger: { trigger: el.closest(".mod"), start: "top bottom", end: "bottom top", scrub: true } },
        );
      });
      gsap.from(".aipanel", {
        rotateY: -8,
        transformPerspective: 1400,
        ease: "none",
        scrollTrigger: { trigger: "#ai", start: "top bottom", end: "center center", scrub: true },
      });
    });

    return () => mm.revert();
  });

  return <div className="progress" aria-hidden="true" />;
}
