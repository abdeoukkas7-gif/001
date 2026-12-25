import { projects } from "../config.js";
import { arrow, arrowUpLeft, close } from "../utils/icons.js";

function reportMock() {
  return `
  <span class="mock mock--report">
    <span class="mock__sheet mock__sheet--back"><span class="mock__rules"></span></span>
    <span class="mock__sheet mock__sheet--front">
      <span class="mock__band"></span>
      <span class="mock__kicker">Qalam / Research</span>
      <span class="mock__headline">بنية البحث<br />ووضوح الحجة</span>
      <span class="mock__rule"></span>
      <span class="mock__meta">نموذج استرشادي</span>
    </span>
    <span class="mock__tag num">01</span>
  </span>`;
}

function documentMock() {
  return `
  <span class="mock mock--document">
    <span class="mock__sheet mock__sheet--back"><span class="mock__rules"></span></span>
    <span class="mock__sheet mock__sheet--front">
      <span class="mock__doc-head"></span>
      <span class="mock__h">المحتويات</span>
      <span class="mock__toc-row"><span>المقدمة</span><span class="num">03</span></span>
      <span class="mock__toc-row"><span>الإطار النظري</span><span class="num">07</span></span>
      <span class="mock__toc-row"><span>المنهجية</span><span class="num">14</span></span>
      <span class="mock__toc-row"><span>النتائج</span><span class="num">22</span></span>
      <span class="mock__table">
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
        <span></span><span></span><span></span>
      </span>
      <span class="mock__folio num">07</span>
    </span>
    <span class="mock__tag num">02</span>
  </span>`;
}

function deckMock() {
  return `
  <span class="mock mock--deck">
    <span class="mock__slide mock__slide--back"></span>
    <span class="mock__slide mock__slide--mid"></span>
    <span class="mock__slide mock__slide--front">
      <span class="mock__deck-kicker">Qalam / Presentation</span>
      <span class="mock__deck-title">سردٌ يُقرأ<br />من النظرة الأولى</span>
      <span class="mock__bars">
        <i style="--h: 34%"></i><i style="--h: 58%"></i><i style="--h: 42%"></i>
        <i style="--h: 76%"></i><i style="--h: 54%"></i><i style="--h: 88%"></i>
      </span>
      <span class="mock__page num">03 / 12</span>
    </span>
    <span class="mock__tag num">03</span>
  </span>`;
}

const mockFor = { report: reportMock, document: documentMock, deck: deckMock };

export function Portfolio() {
  return `
  <section class="section work" id="work" aria-labelledby="work-title">
    <div class="container">
      <header class="section-head section-head--split">
        <div class="section-head__main">
          <p class="eyebrow" data-reveal>04 — أعمال مختارة</p>
          <h2 class="display display--lg" id="work-title" data-split>
            نماذج تُظهر <em>طريقة العمل.</em>
          </h2>
        </div>
        <p class="section-head__note" data-reveal>
          ثلاثة نماذج استرشادية أُعدّت داخل الاستوديو. اختر أحدها لترى كيف
          نبني البنية، وننسّق التفاصيل، ونخرج الملف النهائي.
        </p>
      </header>

      <div class="work__grid">
        ${projects
          .map(
            (project) => `
          <button class="work-card" type="button" data-project="${project.id}" aria-haspopup="dialog">
            <span class="work-card__visual">
              ${mockFor[project.art]()}
              <span class="work-card__hover">
                <span class="work-card__hover-label">عرض التفاصيل ${arrowUpLeft()}</span>
              </span>
            </span>
            <span class="work-card__body">
              <span class="work-card__top">
                <span class="work-card__kicker">${project.kicker}</span>
                <span class="work-card__service">${project.service}</span>
              </span>
              <span class="work-card__title">${project.title}</span>
              <span class="work-card__summary">${project.summary}</span>
              <span class="work-card__cta" aria-hidden="true">
                اقرأ عن النموذج ${arrow()}
              </span>
            </span>
          </button>`,
          )
          .join("")}
      </div>

      <p class="work__disclaimer" data-reveal>
        <span aria-hidden="true">—</span>
        الأعمال المعروضة نماذج استرشادية من إعداد الاستوديو، وليست مشاريع
        لعملاء، ولم تُنشر أسماء أو شهادات لأي جهة.
      </p>

      <dialog class="project" id="project-dialog" aria-labelledby="project-title">
        <div class="project__panel">
          <button class="project__close" type="button" data-project-close>
            <span>إغلاق</span>${close()}
          </button>
          <div class="project__art" data-project-art aria-hidden="true"></div>
          <div class="project__content">
            <p class="eyebrow eyebrow--plain" data-project-kicker></p>
            <h2 class="project__title display" id="project-title" data-project-title></h2>
            <p class="project__summary" data-project-summary></p>
            <ul class="project__details" data-project-details></ul>
            <p class="project__note" data-project-note></p>
            <button class="btn btn--ink project__cta" type="button" data-project-request>
              اطلب نموذجاً مشابهاً ${arrow()}
            </button>
          </div>
        </div>
      </dialog>
    </div>
  </section>`;
}

export function initPortfolio() {
  const dialog = document.getElementById("project-dialog");
  const cards = [...document.querySelectorAll("[data-project]")];
  if (!dialog || !cards.length) return;

  const art = dialog.querySelector("[data-project-art]");
  const kicker = dialog.querySelector("[data-project-kicker]");
  const title = dialog.querySelector("[data-project-title]");
  const summary = dialog.querySelector("[data-project-summary]");
  const details = dialog.querySelector("[data-project-details]");
  const note = dialog.querySelector("[data-project-note]");
  const request = dialog.querySelector("[data-project-request]");
  const closeBtn = dialog.querySelector("[data-project-close]");

  let trigger = null;
  let current = null;

  const open = (project, opener) => {
    current = project;
    trigger = opener;
    art.innerHTML = mockFor[project.art]();
    kicker.textContent = project.kicker;
    title.textContent = project.title;
    summary.textContent = project.summary;
    details.innerHTML = project.details.map((item) => `<li>${item}</li>`).join("");
    note.textContent = project.note;
    request.dataset.requestService = project.serviceId;
    request.setAttribute("aria-label", `اطلب نموذجاً مشابهاً لـ${project.title}`);

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
      document.documentElement.classList.add("dialog-open");
      import("../utils/scroll.js").then(({ lockScroll }) => lockScroll(true));
      requestAnimationFrame(() => closeBtn?.focus({ preventScroll: true }));
    }
  };

  const close = () => {
    if (dialog.open) dialog.close();
  };

  const onClose = () => {
    document.documentElement.classList.remove("dialog-open");
    import("../utils/scroll.js").then(({ lockScroll }) => lockScroll(false));
    if (trigger) trigger.focus({ preventScroll: true });
    trigger = null;
    current = null;
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const project = projects.find((item) => item.id === card.dataset.project);
      if (project) open(project, card);
    });
  });

  closeBtn?.addEventListener("click", close);

  dialog.addEventListener("close", onClose);

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) close();
  });

  request?.addEventListener("click", () => {
    if (!current) return;
    const serviceId = current.serviceId;
    close();
    window.setTimeout(() => {
      document.dispatchEvent(
        new CustomEvent("qalam:request-service", { detail: { serviceId } }),
      );
    }, 80);
  });
}
