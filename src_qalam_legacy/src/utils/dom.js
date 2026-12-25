/** Small DOM + motion helpers shared across the site. */

export const qs = (selector, scope = document) => scope.querySelector(selector);
export const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

export function on(target, type, handler, options) {
  target.addEventListener(type, handler, options);
  return () => target.removeEventListener(type, handler, options);
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isCoarsePointer() {
  return window.matchMedia("(pointer: coarse)").matches;
}

/** Debounce for resize handlers. */
export function debounce(fn, wait = 150) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function lerp(from, to, amount) {
  return from + (to - from) * amount;
}

/**
 * Split a block element into word masks, preserving inline markup such as <em>.
 * Arabic is shaped per word, so we never split inside a word.
 * The visual copy is hidden from assistive tech; a single clean copy is kept.
 */
export function splitWords(el) {
  if (!el || el.dataset.splitReady === "true") return [];

  const source = el.textContent.replace(/\s+/g, " ").trim();
  if (!source) return [];

  const wrapper = document.createElement("span");
  wrapper.className = "split-copy";
  wrapper.setAttribute("aria-hidden", "true");

  while (el.firstChild) wrapper.appendChild(el.firstChild);

  const walker = document.createTreeWalker(wrapper, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  for (const node of textNodes) {
    const parts = node.textContent.split(/(\s+)/);
    const frag = document.createDocumentFragment();

    for (const part of parts) {
      if (!part) continue;
      if (/^\s+$/.test(part)) {
        frag.appendChild(document.createTextNode(part));
        continue;
      }
      const word = document.createElement("span");
      word.className = "w";
      const inner = document.createElement("span");
      inner.className = "w-i";
      inner.textContent = part;
      word.appendChild(inner);
      frag.appendChild(word);
    }

    node.replaceWith(frag);
  }

  const sr = document.createElement("span");
  sr.className = "sr-only";
  sr.textContent = source;

  el.replaceChildren(sr, wrapper);
  el.dataset.splitReady = "true";

  return [...wrapper.querySelectorAll(".w-i")];
}

/** Format a help message for the form status area. */
export function normalizeText(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}
