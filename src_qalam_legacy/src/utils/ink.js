/**
 * Ink wordmark: three stacked copies.
 * - bleed: a soft, slightly scaled stain that appears under the glyph
 * - ink:   the crisp glyph, revealed with a rough edge filter
 * - sr:    a single clean copy for assistive technology
 */
export function inkWord(text, { className = "", bleed = true } = {}) {
  return `<span class="ink-word ${className}" data-ink-word>
    ${
      bleed
        ? `<span class="ink-word__bleed" aria-hidden="true">${text}</span>`
        : ""
    }
    <span class="ink-word__ink" aria-hidden="true">${text}</span>
    <span class="sr-only">${text}</span>
  </span>`;
}
