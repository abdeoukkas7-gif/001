import { principles } from "../config.js";

export function Why() {
  return `
  <section class="section why" id="why" aria-labelledby="why-title">
    <div class="container">
      <div class="why__layout">
        <header class="why__head">
          <p class="eyebrow" data-reveal>05 — لماذا قَلَم</p>
          <h2 class="display display--lg" id="why-title" data-split>
            الجودة ليست لمسة أخيرة.
            <em>إنها طريقة في العمل.</em>
          </h2>
          <p class="why__lede" data-reveal>
            خمسة التزامات نعود إليها في كل مشروع، صغيراً كان أو كبيراً.
            ليست شعارات؛ إنها معايير نراجع بها العمل قبل أن يصل إليك.
          </p>
          <p class="why__mark" aria-hidden="true">ق</p>
        </header>

        <ol class="principles">
          ${principles
            .map(
              (item) => `
            <li class="principle" data-reveal>
              <span class="principle__no num" aria-hidden="true">${item.no}</span>
              <div class="principle__body">
                <h3 class="principle__title">${item.title}</h3>
                <p class="principle__text">${item.text}</p>
              </div>
            </li>`,
            )
            .join("")}
        </ol>
      </div>
    </div>
  </section>`;
}
