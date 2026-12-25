/* QALAM — The Living Paper
 * Semantic content is assembled from components, motion is layered on top,
 * and the WebGL scene is loaded last so the page is usable immediately.
 */

import "@fontsource/amiri/arabic-400.css";
import "@fontsource/amiri/arabic-700.css";
import "@fontsource/ibm-plex-sans-arabic/300.css";
import "@fontsource/ibm-plex-sans-arabic/400.css";
import "@fontsource/ibm-plex-sans-arabic/500.css";
import "@fontsource/ibm-plex-sans-arabic/600.css";
import "@fontsource-variable/cormorant-garamond/index.css";

import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/layout.css";
import "./styles/animations.css";
import "./styles/responsive.css";

import { Navbar, initNavbar } from "./components/navbar.js";
import { Hero } from "./components/hero.js";
import { Introduction } from "./components/introduction.js";
import { Services, initServices } from "./components/services.js";
import { Process, initProcess } from "./components/process.js";
import { Portfolio, initPortfolio } from "./components/portfolio.js";
import { Why } from "./components/why.js";
import { Contact, initContact } from "./components/contact.js";
import { Footer, initFooter } from "./components/footer.js";

import { initSmoothScroll, refreshScroll } from "./utils/scroll.js";
import { initHeroMotion } from "./animations/heroMotion.js";
import { initScrollMotion } from "./animations/scrollMotion.js";
import { initTransitions } from "./animations/transitions.js";
import { prefersReducedMotion } from "./utils/dom.js";

const app = document.querySelector("#app");

if (app) {
  app.innerHTML = `
    ${Navbar()}
    <main id="main">
      ${Hero()}
      ${Introduction()}
      ${Services()}
      ${Process()}
      ${Portfolio()}
      ${Why()}
      ${Contact()}
    </main>
    ${Footer()}
  `;

  initSmoothScroll();
  initNavbar();
  initServices();
  initProcess();
  initPortfolio();
  initContact();
  initFooter();

  initHeroMotion();
  initScrollMotion();
  initTransitions();

  // Fonts alter line boxes and ScrollTrigger measurements.
  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      refreshScroll();
      window.setTimeout(refreshScroll, 400);
    });
  }

  window.addEventListener("load", () => refreshScroll());

  // --- Lazy WebGL layer ---------------------------------------------------
  const hero = document.querySelector("[data-hero]");
  const canvasHost = document.querySelector("[data-hero-canvas]");

  if (hero && canvasHost) {
    const boot = async () => {
      if (prefersReducedMotion()) {
        hero.classList.add("is-reduced-motion");
      }
      try {
        const { initHeroScene } = await import("./three/scene.js");
        await initHeroScene({ container: canvasHost, hero });
      } catch (error) {
        console.warn("[QALAM] WebGL scene unavailable, using paper fallback.", error);
        hero.classList.add("is-fallback");
      }
    };

    const start = () => {
      if ("requestIdleCallback" in window) {
        window.requestIdleCallback(boot, { timeout: 1600 });
      } else {
        window.setTimeout(boot, 450);
      }
    };

    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
  }
}
