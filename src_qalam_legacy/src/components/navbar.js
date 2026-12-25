import { site } from "../config.js";
import { arrow, close } from "../utils/icons.js";

const links = [
  { href: "#philosophy", label: "الفلسفة", no: "01" },
  { href: "#services", label: "الخدمات", no: "02" },
  { href: "#process", label: "المنهجية", no: "03" },
  { href: "#work", label: "الأعمال", no: "04" },
  { href: "#contact", label: "التواصل", no: "05" },
];

function linkList(className = "") {
  return links
    .map(
      (link) => `<li>
        <a class="${className}" href="${link.href}" data-nav-link data-scroll>
          <span class="nav-link__no" aria-hidden="true">${link.no}</span>
          <span class="nav-link__label">${link.label}</span>
        </a>
      </li>`,
    )
    .join("");
}

export function Navbar() {
  return `
  <header class="site-header" data-header>
    <div class="site-header__inner">
      <a class="brand" href="#top" data-scroll aria-label="${site.nameAr} — العودة إلى أعلى الصفحة">
        <span class="brand__mark" aria-hidden="true">${site.nameAr}</span>
        <span class="brand__meta" aria-hidden="true">
          <span class="brand__lat">${site.nameLat}</span>
          <span class="brand__sub">STUDIO</span>
        </span>
      </a>

      <nav class="site-nav" aria-label="التنقل الرئيسي">
        <ul class="site-nav__list">${linkList("nav-link")}</ul>
      </nav>

      <div class="site-header__actions">
        <a class="nav-cta" href="#contact" data-scroll>
          <span class="nav-cta__dot" aria-hidden="true"></span>
          لنبدأ
        </a>
        <button
          class="menu-toggle"
          type="button"
          data-menu-open
          aria-expanded="false"
          aria-controls="site-menu"
        >
          <span class="menu-toggle__label">القائمة</span>
          <span class="menu-toggle__bars" aria-hidden="true"><span></span><span></span></span>
        </button>
      </div>
    </div>
    <div class="scroll-progress" aria-hidden="true"><span data-progress></span></div>
  </header>

  <dialog class="site-menu" id="site-menu" aria-labelledby="site-menu-title">
    <div class="site-menu__top">
      <span class="site-menu__brand">
        <span class="site-menu__ar" aria-hidden="true">${site.nameAr}</span>
        <span class="site-menu__lat" aria-hidden="true">${site.nameLat}</span>
      </span>
      <button class="site-menu__close" type="button" data-menu-close>
        <span>إغلاق</span>${close()}
      </button>
    </div>

    <nav class="site-menu__nav" aria-label="قائمة الجوال">
      <p class="eyebrow eyebrow--plain" id="site-menu-title">التنقل</p>
      <ul>${linkList("menu-link")}</ul>
    </nav>

    <div class="site-menu__foot">
      <p class="site-menu__tagline">كتابة أكاديمية، تنسيق احترافي، وتصميم بصري يليق بمحتواك.</p>
      <a class="btn btn--ink" href="#contact" data-menu-link>
        ابدأ مشروعك ${arrow()}
      </a>
    </div>
  </dialog>`;
}

export function initNavbar() {
  const header = document.querySelector("[data-header]");
  const menu = document.getElementById("site-menu");
  const openBtn = document.querySelector("[data-menu-open]");
  const closeBtn = document.querySelector("[data-menu-close]");
  const progress = document.querySelector("[data-progress]");
  if (!header || !menu || !openBtn) return;

  let lastY = window.scrollY;
  let ticking = false;
  let menuOpen = false;

  const setExpanded = (value) => {
    openBtn.setAttribute("aria-expanded", String(value));
  };

  const openMenu = () => {
    if (menu.open) return;
    menuOpen = true;
    menu.showModal();
    setExpanded(true);
    document.documentElement.classList.add("menu-open");
    lock(true);
  };

  const closeMenu = () => {
    if (!menu.open) return;
    menu.close();
  };

  const lock = (state) => {
    document.documentElement.classList.toggle("is-menu-locked", state);
    import("../utils/scroll.js").then(({ lockScroll }) => lockScroll(state));
  };

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(Math.max(y / max, 0), 1) : 0;

      header.classList.toggle("is-scrolled", y > 24);
      if (progress) progress.style.transform = `scaleX(${p.toFixed(4)})`;

      const delta = y - lastY;
      const shouldHide =
        delta > 4 && y > 320 && !menuOpen && !header.classList.contains("is-inverted");
      const shouldShow = delta < -4 || y < 120;

      if (shouldHide) header.classList.add("is-hidden");
      else if (shouldShow) header.classList.remove("is-hidden");

      lastY = y;
      ticking = false;
    });
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  openBtn.addEventListener("click", openMenu);
  closeBtn?.addEventListener("click", closeMenu);

  menu.addEventListener("close", () => {
    menuOpen = false;
    setExpanded(false);
    document.documentElement.classList.remove("menu-open");
    lock(false);
    openBtn.focus({ preventScroll: true });
  });

  menu.addEventListener("click", (event) => {
    if (event.target === menu) closeMenu();
  });

  menu.querySelectorAll("[data-menu-link], [data-menu-link] a, .menu-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      event.preventDefault();
      menu.close();
      import("../utils/scroll.js").then(({ scrollToTarget }) => {
        requestAnimationFrame(() => scrollToTarget(href));
      });
    });
  });

  // Scroll spy: keep the current chapter present in the navigation.
  const navLinks = [...document.querySelectorAll("[data-nav-link]")];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            if (active) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 },
    );
    sections.forEach((section) => spy.observe(section));
  }
}
