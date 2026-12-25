import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, splitWords } from "../utils/dom.js";

gsap.registerPlugin(ScrollTrigger);

/** Shared, read-only-ish state consumed by the WebGL camera. */
export const heroMotionState = {
  progress: 0,
  visible: true,
};

export function initHeroMotion() {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;

  const reduced = prefersReducedMotion();
  const title = hero.querySelector("[data-hero-title]");
  if (title) splitWords(title);

  ScrollTrigger.create({
    trigger: hero,
    start: "top top",
    end: "bottom top",
    onUpdate: (self) => {
      heroMotionState.progress = self.progress;
    },
    onToggle: (self) => {
      heroMotionState.visible = self.isActive;
    },
  });

  if (reduced) {
    hero.classList.add("is-static");
    return;
  }

  const words = title ? title.querySelectorAll(".w-i") : [];
  const ink = hero.querySelector(".ink-word__ink");
  const bleed = hero.querySelector(".ink-word__bleed");
  const eyebrow = hero.querySelector(".hero__eyebrow");
  const brand = hero.querySelector("[data-hero-brand]");
  const lede = hero.querySelector(".hero__lede");
  const actions = hero.querySelector(".hero__actions");
  const meta = hero.querySelector(".hero__meta");
  const cue = hero.querySelector(".hero__cue");
  const rail = hero.querySelector(".hero__edge-label");
  const index = hero.querySelector(".hero__index");

  gsap.set(words, { yPercent: 118 });
  gsap.set([eyebrow, lede, actions, meta, cue], { autoAlpha: 0, y: 22 });
  gsap.set([rail, index], { autoAlpha: 0 });
  if (ink) gsap.set(ink, { clipPath: "inset(0 0 0 100%)" });
  if (bleed) gsap.set(bleed, { autoAlpha: 0, scale: 1.045 });

  const tl = gsap.timeline({
    defaults: { ease: "expo.out" },
    delay: 0.25,
  });

  tl.to(eyebrow, { autoAlpha: 1, y: 0, duration: 1 }, 0)
    .to(rail, { autoAlpha: 0.75, duration: 1.4, ease: "sine.out" }, 0.1)
    .to(index, { autoAlpha: 0.8, duration: 1.2, ease: "sine.out" }, 0.2);

  if (brand) tl.to(brand, { autoAlpha: 1, duration: 0.01 }, 0.18);

  if (ink) {
    tl.to(
      ink,
      {
        clipPath: "inset(0 0 0 0%)",
        duration: 1.5,
        ease: "power3.inOut",
      },
      0.28,
    );
  }

  if (bleed) {
    tl.to(
      bleed,
      { autoAlpha: 0.34, scale: 1, duration: 1.4, ease: "power2.out" },
      0.5,
    ).to(bleed, { autoAlpha: 0.16, duration: 2.2, ease: "sine.out" }, 1.4);
  }

  if (words.length) {
    tl.to(
      words,
      {
        yPercent: 0,
        duration: 1.35,
        stagger: 0.05,
        ease: "expo.out",
      },
      0.5,
    );
  }

  tl.to(lede, { autoAlpha: 1, y: 0, duration: 1.1 }, 1.15)
    .to(actions, { autoAlpha: 1, y: 0, duration: 1 }, 1.32)
    .to(meta, { autoAlpha: 1, y: 0, duration: 1 }, 1.48)
    .to(cue, { autoAlpha: 1, y: 0, duration: 1 }, 1.7);

  // Scroll hand-off: copy recedes while the camera continues into the pages.
  gsap.to(".hero__content", {
    yPercent: -7,
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "72% top",
      scrub: true,
    },
  });

  gsap.to(".hero__cue", {
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "18% top",
      scrub: true,
    },
  });

  gsap.to(".hero__edge-label, .hero__index", {
    autoAlpha: 0,
    ease: "none",
    scrollTrigger: {
      trigger: hero,
      start: "top top",
      end: "35% top",
      scrub: true,
    },
  });
}
