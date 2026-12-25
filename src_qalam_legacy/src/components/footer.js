import { site } from "../config.js";
import { arrowUpLeft } from "../utils/icons.js";

const footerLinks = [
  { href: "#philosophy", label: "الفلسفة" },
  { href: "#services", label: "الخدمات" },
  { href: "#process", label: "المنهجية" },
  { href: "#work", label: "الأعمال" },
  { href: "#contact", label: "التواصل" },
];

export function Footer() {
  return `
  <footer class="site-footer on-ink" aria-labelledby="footer-title">
    <div class="container">
      <div class="site-footer__top">
        <div class="site-footer__brand">
          <span class="site-footer__ar" aria-hidden="true">${site.nameAr}</span>
          <p class="site-footer__line" id="footer-title">مساحة للمعرفة، تُصاغ بعناية.</p>
          <p class="site-footer__lat lat" aria-hidden="true">QALAM — Academic Writing &amp; Creative Studio</p>
        </div>

        <nav class="site-footer__nav" aria-label="روابط التذييل">
          <p class="eyebrow eyebrow--plain">الموقع</p>
          <ul>
            ${footerLinks
              .map(
                (link) =>
                  `<li><a href="${link.href}" data-scroll>${link.label}</a></li>`,
              )
              .join("")}
          </ul>
        </nav>

        <div class="site-footer__contact">
          <p class="eyebrow eyebrow--plain">التواصل</p>
          <a class="site-footer__cta" href="#contact" data-scroll>
            أرسل تفاصيل مشروعك ${arrowUpLeft()}
          </a>
          ${
            site.contactEmail
              ? `<a class="site-footer__mail" href="mailto:${site.contactEmail}">${site.contactEmail}</a>`
              : `<p class="site-footer__note">قناة التواصل الرسمية قيد التفعيل.</p>`
          }
        </div>
      </div>

      <div class="site-footer__bottom">
        <p>© <span data-year>2026</span> QALAM. جميع الحقوق محفوظة.</p>
        <p class="site-footer__craft">صُمم وبُني بعناية على الورق الرقمي.</p>
        <a class="site-footer__top-link" href="#top" data-scroll>
          إلى الأعلى <span aria-hidden="true">↑</span>
        </a>
      </div>
    </div>
  </footer>`;
}

export function initFooter() {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
}
