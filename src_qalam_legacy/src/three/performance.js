/**
 * Device capability tiers and lifecycle helpers for the hero scene.
 * The scene should feel generous on capable hardware and never punish
 * a phone for being a phone.
 */

export function detectQuality() {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const width = window.innerWidth;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  const dpr = window.devicePixelRatio || 1;
  const mobile = coarse || width < 780;

  let tier = "high";
  if (mobile) tier = width < 620 ? "low" : "medium";
  if (mobile && cores >= 8 && memory >= 6 && width >= 620) tier = "medium";
  if (!mobile && (cores <= 4 || memory <= 4)) tier = "medium";
  if (memory <= 2 || cores <= 2) tier = "low";

  const presets = {
    high: {
      dprCap: 2,
      shadows: true,
      shadowType: "soft",
      shadowSize: 2048,
      shadowEvery: 3,
      pageSegX: 56,
      pageSegY: 72,
      dust: 90,
      antialias: true,
      anisotropy: 8,
    },
    medium: {
      dprCap: 1.7,
      shadows: true,
      shadowType: "soft",
      shadowSize: 1024,
      shadowEvery: 5,
      pageSegX: 36,
      pageSegY: 46,
      dust: 28,
      antialias: true,
      anisotropy: 4,
    },
    low: {
      dprCap: 1.45,
      shadows: true,
      shadowType: "basic",
      shadowSize: 512,
      shadowEvery: 8,
      pageSegX: 22,
      pageSegY: 28,
      dust: 0,
      antialias: false,
      anisotropy: 2,
    },
  };

  return { tier, mobile, cores, memory, dpr, width, ...presets[tier] };
}

export function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    const lose = gl.getExtension("WEBGL_lose_context");
    lose?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Pause rendering when the hero leaves the viewport or the tab is hidden.
 * Returns a cleanup function.
 */
export function observeVisibility(element, onChange) {
  let onScreen = true;
  let pageVisible = !document.hidden;

  const emit = () => onChange(onScreen && pageVisible);

  const observer = new IntersectionObserver(
    ([entry]) => {
      onScreen = entry.isIntersecting;
      emit();
    },
    { threshold: 0 },
  );
  observer.observe(element);

  const onVisibility = () => {
    pageVisible = !document.hidden;
    emit();
  };
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

/**
 * One-shot FPS watchdog. If the scene is consistently slow, drop resolution
 * and shadows rather than letting the whole page feel heavy.
 */
export function createFPSGuard({ grace = 2200, sample = 2600, threshold = 38, onSlow }) {
  let frames = 0;
  let start = performance.now();
  let sampling = false;
  let done = false;
  let raf = 0;

  const tick = (now) => {
    if (done) return;
    if (!sampling) {
      if (now - start >= grace) {
        sampling = true;
        start = now;
        frames = 0;
      }
    } else {
      frames += 1;
      const elapsed = now - start;
      if (elapsed >= sample) {
        const fps = (frames * 1000) / elapsed;
        done = true;
        if (fps < threshold) onSlow?.(fps);
        return;
      }
    }
    raf = requestAnimationFrame(tick);
  };

  raf = requestAnimationFrame(tick);

  return () => {
    done = true;
    cancelAnimationFrame(raf);
  };
}
