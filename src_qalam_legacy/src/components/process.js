import { processSteps } from "../config.js";

export function Process() {
  return `
  <section class="section process" id="process" aria-labelledby="process-title">
    <div class="container">
      <header class="section-head section-head--split">
        <div class="section-head__main">
          <p class="eyebrow" data-reveal>03 — المنهجية</p>
          <h2 class="display display--lg" id="process-title" data-split>
            خمس مراحل. <em>لا اختصارات.</em>
          </h2>
        </div>
        <p class="section-head__note" data-reveal>
          العمل الجيد ليس لحظة إلهام واحدة. إنه تسلسل واضح يمكن متابعته
          ومراجعته في كل خطوة.
        </p>
      </header>

      <div class="process__layout">
        <aside class="process__aside">
          <div class="process__stage" data-process-stage aria-hidden="true">
            <div class="stage-sheet stage-sheet--3"></div>
            <div class="stage-sheet stage-sheet--2"></div>
            <div class="stage-sheet stage-sheet--1">
              <span class="stage-sheet__meta">QALAM — PROCESS</span>
              <span class="stage-sheet__no num" data-stage-no>01</span>
              <span class="stage-sheet__label" data-stage-label>الفكرة والمتطلبات</span>
              <span class="stage-sheet__rule"></span>
              <span class="stage-sheet__hint">مرحلة من خمس</span>
            </div>

            <div class="process__rail" aria-hidden="true">
              <span data-process-rail style="transform: scaleY(.2)"></span>
            </div>
          </div>
        </aside>

        <ol class="process__steps">
          ${processSteps
            .map(
              (step, index) => `
            <li class="step${index === 0 ? " is-active" : ""}" data-step="${index}" ${
              index === 0 ? 'aria-current="step"' : ""
            }>
              <div class="step__marker">
                <span class="step__no num">${step.no}</span>
                <span class="step__dot" aria-hidden="true"></span>
              </div>
              <div class="step__content">
                <h3 class="step__title">${step.title}</h3>
                <p class="step__text">${step.text}</p>
              </div>
            </li>`,
            )
            .join("")}
        </ol>
      </div>
    </div>
  </section>`;
}

export function initProcess() {
  const root = document.querySelector(".process__layout");
  if (!root) return;

  const steps = [...root.querySelectorAll("[data-step]")];
  const stage = root.querySelector("[data-process-stage]");
  const label = root.querySelector("[data-stage-label]");
  const number = root.querySelector("[data-stage-no]");
  const rail = root.querySelector("[data-process-rail]");
  if (!steps.length || !stage) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let active = -1;

  const setStep = (index) => {
    if (index === active) return;
    active = index;

    steps.forEach((step, i) => {
      step.classList.toggle("is-active", i === index);
      if (i === index) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });

    const data = processSteps[index];
    stage.style.setProperty("--step", String(index));
    stage.dataset.step = String(index);
    if (rail) rail.style.transform = `scaleY(${((index + 1) / steps.length).toFixed(3)})`;

    if (reduced) {
      if (label) label.textContent = data.title;
      if (number) number.textContent = data.no;
      return;
    }

    const targets = [label, number].filter(Boolean);
    if (targets.length) {
      import("gsap").then(({ gsap }) => {
        gsap.fromTo(
          targets,
          { yPercent: -18, autoAlpha: 0 },
          {
            yPercent: 0,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.05,
            ease: "expo.out",
            overwrite: true,
          },
        );
      });
    }
  };

  import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
    steps.forEach((step, index) => {
      ScrollTrigger.create({
        trigger: step,
        start: "top 62%",
        end: "bottom 45%",
        onToggle: (self) => {
          if (self.isActive) setStep(index);
        },
      });
    });
  });

  // Mobile: the sticky stage is not rendered; keep the visual list state tidy.
  setStep(0);
}
