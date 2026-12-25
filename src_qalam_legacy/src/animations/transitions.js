import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scrollToTarget } from "../utils/scroll.js";

/**
 * Page-level transitions and behaviours that do not belong to one section.
 */
export function initTransitions() {
  const header = document.querySelector("[data-header]");

  // In-page anchors: one calm, shared scroll behaviour.
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    if (link.closest("dialog")) return; // dialogs manage their own closing

    const href = link.getAttribute("href");
    if (!href || href === "#") return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    scrollToTarget(target);
  });

  // The header turns to paper when it travels over the ink section.
  const darkSection = document.querySelector("#contact");
  const footer = document.querySelector(".site-footer");
  if (header && darkSection && footer) {
    ScrollTrigger.create({
      trigger: darkSection,
      start: "top 12%",
      endTrigger: footer,
      end: "bottom 12%",
      onToggle: (self) => {
        header.classList.toggle("is-inverted", self.isActive);
      },
    });
  }
}
