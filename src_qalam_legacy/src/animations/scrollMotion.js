import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, splitWords } from "../utils/dom.js";

gsap.registerPlugin(ScrollTrigger);

export function initScrollMotion() {
  if (prefersReducedMotion()) return;

  // --- Editorial headlines, revealed word by word ------------------------
  document.querySelectorAll("[data-split]").forEach((heading) => {
    if (heading.closest(".hero")) return;
    const words = splitWords(heading);
    if (!words.length) return;

    gsap.set(words, { yPercent: 112 });
    ScrollTrigger.create({
      trigger: heading,
      start: "top 86%",
      once: true,
      onEnter: () => {
        gsap.to(words, {
          yPercent: 0,
          duration: 1.2,
          stagger: 0.035,
          ease: "expo.out",
          overwrite: true,
        });
      },
    });
  });

  // --- Quiet reveals for supporting copy ---------------------------------
  const reveals = [...document.querySelectorAll("[data-reveal]")];
  reveals.forEach((el) => {
    gsap.set(el, { autoAlpha: 0, y: 26 });
    ScrollTrigger.create({
      trigger: el,
      start: "top 89%",
      once: true,
      onEnter: () => {
        gsap.to(el, {
          autoAlpha: 1,
          y: 0,
          duration: 1.15,
          ease: "expo.out",
          overwrite: true,
        });
      },
    });
  });

  // --- Selected work arrives as a sequence of printed sheets -------------
  const workCards = [...document.querySelectorAll(".work-card")];
  if (workCards.length) {
    gsap.set(workCards, { autoAlpha: 0, y: 46 });
    ScrollTrigger.create({
      trigger: ".work__grid",
      start: "top 84%",
      once: true,
      onEnter: () => {
        gsap.to(workCards, {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.13,
          ease: "expo.out",
        });
      },
    });
  }

  // --- Signature: ink arrives, then the nib stroke -----------------------
  const signature = document.querySelector("[data-signature]");
  if (signature) {
    const ink = signature.querySelector(".ink-word__ink");
    const bleed = signature.querySelector(".ink-word__bleed");
    const strokes = signature.querySelectorAll(".signature__stroke");
    const dot = signature.querySelector(".signature__dot");

    if (ink) gsap.set(ink, { clipPath: "inset(0 0 0 100%)" });
    if (bleed) gsap.set(bleed, { autoAlpha: 0.12 });
    if (strokes.length) gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
    if (dot) gsap.set(dot, { scale: 0, transformOrigin: "center" });

    ScrollTrigger.create({
      trigger: signature,
      start: "top 84%",
      once: true,
      onEnter: () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.inOut" } });
        if (ink) {
          tl.to(ink, { clipPath: "inset(0 0 0 0%)", duration: 1.9 }, 0);
        }
        if (bleed) {
          tl.to(bleed, { autoAlpha: 0.3, duration: 1.2, ease: "power2.out" }, 0.4);
        }
        if (strokes.length) {
          tl.to(
            strokes,
            {
              strokeDashoffset: 0,
              duration: 1.25,
              stagger: 0.28,
              ease: "power2.inOut",
            },
            0.55,
          );
        }
        if (dot) {
          tl.to(dot, { scale: 1, duration: 0.4, ease: "back.out(2.2)" }, 1.55);
        }
      },
    });
  }

  // Font changes shift line boxes; re-measure once everything settles.
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
}
