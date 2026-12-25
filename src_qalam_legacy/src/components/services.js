import { services } from "../config.js";
import { arrow } from "../utils/icons.js";

const art = {
  academic: `
    <svg class="svc-art svc-art--academic" viewBox="0 0 360 252" fill="none" aria-hidden="true">
      <g class="svc-art__layer svc-art__layer--back">
        <rect x="104" y="34" width="186" height="196" rx="2" fill="#F1EFE6" stroke="#29343B" stroke-opacity=".14"/>
      </g>
      <g class="svc-art__layer svc-art__layer--front">
        <rect x="92" y="26" width="186" height="196" rx="2" fill="#FBFAF6" stroke="#29343B" stroke-opacity=".2"/>
        <path d="M116 54h74" stroke="#29343B" stroke-opacity=".55" stroke-width="1.2"/>
        <path d="M116 62h44" stroke="#29343B" stroke-opacity=".2"/>
        <text x="116" y="121" fill="#29343B" font-family="Amiri, serif" font-size="44">الفكرة</text>
        <path d="M116 140h138M116 154h126M116 168h132M116 182h88" stroke="#29343B" stroke-opacity=".22"/>
        <path class="svc-art__ink" d="M116 199c22-7 34 7 54 1s30 6 46 0 28 4 38 1"
          stroke="#4A6270" stroke-width="1.5" stroke-linecap="round" pathLength="1"/>
        <circle cx="258" cy="202" r="1.8" fill="#718895"/>
      </g>
      <g class="svc-art__nib" transform="rotate(-18 287 90)">
        <path d="M287 58c8 8 12 16 12 24 0 7-4 12-9 15l-3 8-3-8c-5-3-9-8-9-15 0-8 4-16 12-24Z"
          fill="#F7F6F1" stroke="#29343B" stroke-opacity=".45" stroke-width="1.1"/>
        <path d="M287 70v20" stroke="#29343B" stroke-opacity=".4"/>
      </g>
    </svg>`,

  documents: `
    <svg class="svc-art svc-art--documents" viewBox="0 0 360 252" fill="none" aria-hidden="true">
      <g class="svc-art__layer svc-art__layer--back">
        <rect x="122" y="32" width="182" height="198" rx="2" fill="#F1EFE6" stroke="#29343B" stroke-opacity=".14" transform="rotate(4 213 131)"/>
      </g>
      <g class="svc-art__layer svc-art__layer--front">
        <rect x="86" y="24" width="184" height="200" rx="2" fill="#FBFAF6" stroke="#29343B" stroke-opacity=".2"/>
        <rect x="86" y="24" width="184" height="34" fill="#29343B"/>
        <text x="250" y="46" fill="#F7F6F1" font-family="IBM Plex Sans Arabic, sans-serif" font-size="11" text-anchor="end">فهرس المحتويات</text>
        <path d="M104 80h90M104 98h64M104 116h94M104 134h72" stroke="#29343B" stroke-opacity=".26"/>
        <path d="M206 80h46M186 98h66M210 116h42M192 134h60" stroke="#718895" stroke-opacity=".35" stroke-dasharray="1 4"/>
        <rect x="104" y="156" width="148" height="48" rx="1" stroke="#29343B" stroke-opacity=".22"/>
        <path d="M104 172h148M104 188h148M153 156v48M202 156v48" stroke="#29343B" stroke-opacity=".16"/>
        <path d="M112 166h28M160 166h28M210 166h28M112 182h22M160 182h30M210 182h20" stroke="#29343B" stroke-opacity=".35"/>
        <text x="250" y="218" fill="#29343B" fill-opacity=".4" font-family="Cormorant Garamond, serif" font-size="10" text-anchor="end">07</text>
      </g>
      <g class="svc-art__tab">
        <path d="M270 84h14v46h-14z" fill="#718895" fill-opacity=".65"/>
        <path d="M270 84h14v46h-14z" stroke="#29343B" stroke-opacity=".12"/>
      </g>
    </svg>`,

  presentations: `
    <svg class="svc-art svc-art--presentations" viewBox="0 0 360 252" fill="none" aria-hidden="true">
      <g class="svc-art__layer svc-art__layer--back">
        <rect x="80" y="58" width="216" height="124" rx="2" fill="#E3E1D7" stroke="#29343B" stroke-opacity=".12" transform="rotate(-5 188 120)"/>
      </g>
      <g class="svc-art__layer svc-art__layer--mid">
        <rect x="102" y="46" width="216" height="124" rx="2" fill="#F1EFE6" stroke="#29343B" stroke-opacity=".14" transform="rotate(2 210 108)"/>
      </g>
      <g class="svc-art__layer svc-art__layer--front">
        <rect x="88" y="42" width="216" height="126" rx="2" fill="#FBFAF6" stroke="#29343B" stroke-opacity=".22"/>
        <rect x="88" y="42" width="216" height="126" rx="2" fill="url(#deck-glow)"/>
        <path d="M108 66h60" stroke="#29343B" stroke-opacity=".5" stroke-width="1.2"/>
        <text x="108" y="102" fill="#29343B" font-family="Amiri, serif" font-size="27">سرد واضح</text>
        <path d="M108 114h96M108 126h74" stroke="#29343B" stroke-opacity=".2"/>
        <rect x="216" y="112" width="62" height="34" fill="#29343B" fill-opacity=".9"/>
        <path d="M224 138v-12M234 138v-20M244 138v-8M254 138v-25M264 138v-16" stroke="#F7F6F1" stroke-opacity=".8" stroke-width="3"/>
        <path d="M108 146h52" stroke="#718895" stroke-width="2"/>
        <circle cx="290" cy="54" r="2" fill="#718895"/>
      </g>
      <defs>
        <linearGradient id="deck-glow" x1="88" y1="42" x2="304" y2="168" gradientUnits="userSpaceOnUse">
          <stop stop-color="#F7F6F1" stop-opacity="0"/>
          <stop offset="1" stop-color="#B9C2B8" stop-opacity=".22"/>
        </linearGradient>
      </defs>
    </svg>`,
};

export function Services() {
  return `
  <section class="section services" id="services" aria-labelledby="services-title">
    <div class="container">
      <header class="section-head section-head--split">
        <div class="section-head__main">
          <p class="eyebrow" data-reveal>02 — الخدمات</p>
          <h2 class="display display--lg" id="services-title" data-split>
            ثلاث طرق لخدمة <em>المحتوى.</em>
          </h2>
        </div>
        <p class="section-head__note" data-reveal>
          كل خدمة تبدأ من فهم المتطلبات وتنتهي بملف منظم وقابل للاستخدام —
          لا بملف جميل فحسب.
        </p>
      </header>

      <div class="services__grid">
        ${services
          .map(
            (service) => `
          <article class="service" data-service-card data-reveal>
            <div class="service__top">
              <span class="service__index num" aria-hidden="true">${service.index}</span>
              <span class="service__lat">${service.titleLat}</span>
            </div>

            <div class="service__art" aria-hidden="true">${art[service.art]}</div>

            <div class="service__body">
              <h3 class="service__title">${service.title}</h3>
              <p class="service__summary">${service.summary}</p>
              <ul class="service__points">
                ${service.points.map((point) => `<li>${point}</li>`).join("")}
              </ul>
              <button
                class="service__cta link-underline"
                type="button"
                data-request-service="${service.id}"
              >
                اطلب هذه الخدمة ${arrow()}
              </button>
            </div>
          </article>`,
          )
          .join("")}
      </div>

      <p class="services__note" data-reveal>
        <span class="services__note-mark" aria-hidden="true">*</span>
        لا نقدّم أعمالاً تُسلَّم باسم شخص آخر. نعمل على المحتوى الذي يملك العميل
        حق استخدامه، وبمعايير اقتباس واضحة.
      </p>
    </div>
  </section>`;
}

export function initServices() {
  const cards = [...document.querySelectorAll("[data-service-card]")];
  if (!cards.length) return;

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!finePointer || reduced) return;

  for (const card of cards) {
    let frame = 0;
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.style.setProperty("--tilt-x", `${((0.5 - py) * 4).toFixed(2)}deg`);
        card.style.setProperty("--tilt-y", `${((px - 0.5) * 5).toFixed(2)}deg`);
        card.style.setProperty("--glow-x", `${(px * 100).toFixed(1)}%`);
        card.style.setProperty("--glow-y", `${(py * 100).toFixed(1)}%`);
      });
    });

    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  }
}
