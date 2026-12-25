/**
 * Smooth scrolling.
 * Lenis is only enabled for fine-pointer devices without reduced-motion;
 * touch devices keep their native, platform-correct momentum scrolling.
 */
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isCoarsePointer, prefersReducedMotion } from "../utils/dom.js";

gsap.registerPlugin(ScrollTrigger);

let lenis = null;
let tickerAttached = false;
let locked = false;

export function initSmoothScroll() {
  if (prefersReducedMotion() || isCoarsePointer()) return null;

  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.2,
    autoRaf: false,
    anchors: false,
  });

  lenis.on("scroll", ScrollTrigger.update);

  if (!tickerAttached) {
    gsap.ticker.add((time) => lenis?.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    tickerAttached = true;
  }

  return lenis;
}

export function getLenis() {
  return lenis;
}

export function scrollToTarget(target, options = {}) {
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (!el) return;

  const navOffset = options.offset ?? -76;
  const behavior = prefersReducedMotion() ? "auto" : "smooth";

  if (locked) {
    // A dialog is closing: let the browser release focus before scrolling.
    requestAnimationFrame(() => scrollToTarget(el, options));
    return;
  }

  if (lenis) {
    lenis.scrollTo(el, {
      offset: navOffset,
      duration: options.duration ?? 1.35,
      force: true,
    });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + navOffset;
    window.scrollTo({ top, behavior });
  }
}

export function lockScroll(shouldLock) {
  locked = shouldLock;
  document.documentElement.classList.toggle("is-locked", shouldLock);
  if (!lenis) return;
  if (shouldLock) lenis.stop();
  else lenis.start();
}

export function refreshScroll() {
  ScrollTrigger.refresh();
}
