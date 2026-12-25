import { inkWord } from "../utils/ink.js";
import { arrow, arrowUpLeft } from "../utils/icons.js";

export function Hero() {
  return `
  <section class="hero" id="top" data-hero aria-labelledby="hero-title">
    <div class="hero__stage" data-hero-stage>
      <div class="hero__ambient" aria-hidden="true"></div>

      <!-- Graceful fallback / loading poster. Hidden once WebGL is live. -->
      <div class="hero__poster" data-hero-poster aria-hidden="true">
        <div class="poster-book">
          <span class="poster-book__cover"></span>
          <span class="poster-book__page poster-book__page--left">
            <span class="poster-book__lines"></span>
            <span class="poster-book__folio num">11</span>
          </span>
          <span class="poster-book__page poster-book__page--right">
            <span class="poster-book__word">قَلَم</span>
            <span class="poster-book__lines poster-book__lines--short"></span>
            <span class="poster-book__folio num">12</span>
          </span>
          <span class="poster-book__gutter"></span>
          <span class="poster-book__ribbon"></span>
          <span class="poster-pen">
            <span class="poster-pen__cap"></span>
            <span class="poster-pen__body"></span>
            <span class="poster-pen__nib"></span>
          </span>
          <span class="poster-book__light"></span>
        </div>
        <span class="poster-ground"></span>
      </div>

      <div class="hero__canvas" data-hero-canvas aria-hidden="true"></div>
      <div class="hero__scrim" aria-hidden="true"></div>

      <div class="hero__edge-label" aria-hidden="true">
        <span class="lat">Academic Writing &amp; Creative Studio</span>
      </div>
      <div class="hero__index" aria-hidden="true">
        <span class="num">01</span><span class="hero__index-rule"></span><span>الغلاف</span>
      </div>
    </div>

    <div class="container hero__inner">
      <div class="hero__content">
        <p class="eyebrow hero__eyebrow" data-hero-fade>استوديو الكتابة والتصميم الأكاديمي</p>

        <div class="hero__brand" data-hero-brand>
          ${inkWord("قَلَم", { className: "hero__brand-ar" })}
          <span class="hero__brand-lat lat" aria-hidden="true">QALAM</span>
        </div>

        <h1 class="hero__title display" id="hero-title" data-hero-title data-split>
          نحوّل أفكارك إلى أعمال <em>تستحق القراءة.</em>
        </h1>

        <p class="hero__lede" data-hero-fade>
          كتابة أكاديمية، تنسيق احترافي، وتصميم بصري يليق بمحتواك.
        </p>

        <div class="hero__actions" data-hero-fade>
          <a class="btn btn--ink" href="#services" data-scroll>
            اكتشف خدماتنا ${arrow()}
          </a>
          <a class="link-underline" href="#work" data-scroll>
            نماذج من أعمالنا ${arrowUpLeft()}
          </a>
        </div>

        <ul class="hero__meta" data-hero-fade aria-label="مجالات العمل">
          <li><span class="num" aria-hidden="true">01</span> كتابة أكاديمية</li>
          <li><span class="num" aria-hidden="true">02</span> تنسيق مستندات</li>
          <li><span class="num" aria-hidden="true">03</span> عروض تقديمية</li>
        </ul>
      </div>

      <div class="hero__cue" data-hero-fade aria-hidden="true">
        <span class="hero__cue-line"></span>
        <span>مرّر للاستكشاف</span>
      </div>
    </div>
  </section>`;
}
