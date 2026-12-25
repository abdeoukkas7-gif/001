import { services, site } from "../config.js";
import { copy, mail } from "../utils/icons.js";
import { inkWord } from "../utils/ink.js";

const hasEndpoint = Boolean(site.contactEndpoint);

export function Contact() {
  return `
  <section class="section contact on-ink" id="contact" aria-labelledby="contact-title">
    <div class="contact__ambient" aria-hidden="true"></div>

    <div class="container">
      <div class="contact__grid">
        <div class="contact__intro">
          <p class="eyebrow" data-reveal>06 — التواصل</p>

          <h2 class="contact__title display" id="contact-title" data-split>
            لديك فكرة <em>تستحق أن تُقرأ؟</em>
          </h2>

          <p class="contact__lede" data-reveal>
            أخبرنا بالخدمة التي تحتاجها، وحجم العمل، والموعد الذي تفكر فيه.
            سنعود إليك باقتراح واضح للنطاق والخطوات — دون التزام طويل.
          </p>

          <div class="signature" data-signature aria-label="توقيع قَلَم">
            ${inkWord("قَلَم", { className: "signature__word" })}
            <svg class="signature__swash" viewBox="0 0 340 64" fill="none" aria-hidden="true">
              <path
                class="signature__stroke"
                d="M12 40c44-22 82 10 132-2 42-10 78-8 118 2 22 5 40 3 66-8"
                pathLength="1"
              />
              <path
                class="signature__stroke signature__stroke--thin"
                d="M36 51c60-11 112 6 174-3 32-4 62-4 96 5"
                pathLength="1"
              />
              <circle class="signature__dot" cx="322" cy="35" r="2.4" />
            </svg>
            <span class="signature__meta">QALAM — Signature</span>
          </div>

          <dl class="contact__facts">
            <div data-reveal>
              <dt>الخطوة التالية</dt>
              <dd>نراجع طلبك ونعود إليك باقتراح واضح للنطاق والموعد.</dd>
            </div>
            <div data-reveal>
              <dt>ملاحظة</dt>
              <dd>
                نعمل على المحتوى الذي يملك العميل حق استخدامه، وبمعايير اقتباس
                واضحة.
              </dd>
            </div>
            ${
              site.contactEmail
                ? `<div data-reveal>
                    <dt>البريد المباشر</dt>
                    <dd><a class="contact__mail" href="mailto:${site.contactEmail}">${site.contactEmail}</a></dd>
                  </div>`
                : ""
            }
          </dl>
        </div>

        <div class="contact__form-wrap" data-reveal>
          <form class="contact-form" data-contact-form novalidate>
            <div class="contact-form__head">
              <h3 class="contact-form__title">أخبرنا عن مشروعك</h3>
              <p class="contact-form__sub">حقول قصيرة، واستجابة أوضح.</p>
            </div>

            <div class="field" data-field="name">
              <label for="contact-name">الاسم <span aria-hidden="true">*</span></label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autocomplete="name"
                maxlength="80"
                required
                aria-describedby="err-name"
              />
              <p class="field__error" id="err-name"></p>
            </div>

            <div class="field" data-field="email">
              <label for="contact-email">البريد الإلكتروني <span aria-hidden="true">*</span></label>
              <input
                id="contact-email"
                name="email"
                type="email"
                inputmode="email"
                autocomplete="email"
                maxlength="120"
                required
                dir="ltr"
                aria-describedby="err-email"
              />
              <p class="field__error" id="err-email"></p>
            </div>

            <div class="field field--select" data-field="service">
              <label for="contact-service">نوع الخدمة <span aria-hidden="true">*</span></label>
              <select
                id="contact-service"
                name="service"
                required
                aria-describedby="err-service"
              >
                <option value="" selected disabled>اختر الخدمة</option>
                ${services
                  .map(
                    (service) =>
                      `<option value="${service.id}">${service.title} — ${service.titleLat}</option>`,
                  )
                  .join("")}
              </select>
              <span class="field__chevron" aria-hidden="true"></span>
              <p class="field__error" id="err-service"></p>
            </div>

            <div class="field" data-field="details">
              <label for="contact-details">تفاصيل الطلب <span aria-hidden="true">*</span></label>
              <textarea
                id="contact-details"
                name="details"
                rows="5"
                maxlength="4000"
                required
                aria-describedby="hint-details err-details"
              ></textarea>
              <p class="field__hint" id="hint-details">
                النوع، الحجم التقريبي، الموعد المطلوب، وأي مراجع أو ملفات لديك.
              </p>
              <p class="field__error" id="err-details"></p>
            </div>

            <div class="field field--check" data-field="consent">
              <input id="contact-consent" name="consent" type="checkbox" required aria-describedby="err-consent" />
              <label for="contact-consent">
                أوافق على استخدام بياناتي للرد على هذا الطلب فقط.
              </label>
              <p class="field__error" id="err-consent"></p>
            </div>

            <div class="field field--honeypot" aria-hidden="true">
              <label for="contact-company">Company</label>
              <input id="contact-company" name="company" type="text" tabindex="-1" autocomplete="off" />
            </div>

            ${
              hasEndpoint
                ? ""
                : `<p class="form__channel-note" data-channel-note>
                    الإرسال الآلي غير مفعّل في هذه النسخة. عند الإرسال سنجهّز طلبك
                    كاملاً لتنسخه وترسله عبر قناة الاستوديو الرسمية.
                  </p>`
            }

            <button class="btn btn--ink contact-form__submit" type="submit" data-submit>
              <span data-submit-label>أرسل الطلب</span>
            </button>

            <p class="contact-form__privacy">
              تُستخدم البيانات للرد على هذا الطلب فقط، ولا تُنشر أو تُشارك.
            </p>

            <div class="form__status" data-form-status role="status" aria-live="polite"></div>

            <div class="form__prepared" data-prepared hidden>
              <p class="form__prepared-title">طلبك جاهز</p>
              <pre class="form__prepared-text" data-prepared-text></pre>
              <div class="form__prepared-actions">
                <button class="form__copy" type="button" data-copy>
                  ${copy()}<span data-copy-label>نسخ الطلب</span>
                </button>
                <a class="form__mailto" href="#" data-mailto hidden>${mail()}<span>البريد</span></a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>`;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function initContact() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const status = form.querySelector("[data-form-status]");
  const submit = form.querySelector("[data-submit]");
  const submitLabel = form.querySelector("[data-submit-label]");
  const prepared = form.querySelector("[data-prepared]");
  const preparedText = form.querySelector("[data-prepared-text]");
  const copyBtn = form.querySelector("[data-copy]");
  const copyLabel = form.querySelector("[data-copy-label]");
  const mailto = form.querySelector("[data-mailto]");
  const select = form.elements.namedItem("service");
  const channelNote = form.querySelector("[data-channel-note]");
  const defaultSubmitText = submitLabel?.textContent ?? "أرسل الطلب";

  if (!status || !submit) return;

  const serviceLabel = (value) =>
    services.find((service) => service.id === value)?.title ?? "غير محدد";

  const setFieldError = (name, message) => {
    const input = form.elements.namedItem(name);
    const field = form.querySelector(`[data-field="${name}"]`);
    const error = form.querySelector(`#err-${name}`);
    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
    if (error) error.textContent = message || "";
    field?.classList.toggle("has-error", Boolean(message));
  };

  const read = () => ({
    name: String(form.elements.namedItem("name")?.value ?? "").trim(),
    email: String(form.elements.namedItem("email")?.value ?? "").trim(),
    service: String(form.elements.namedItem("service")?.value ?? "").trim(),
    details: String(form.elements.namedItem("details")?.value ?? "").trim(),
    consent: Boolean(form.elements.namedItem("consent")?.checked),
    company: String(form.elements.namedItem("company")?.value ?? "").trim(),
  });

  const validate = () => {
    const values = read();
    const errors = {};

    if (values.name.length < 2) errors.name = "اكتب الاسم (حرفان على الأقل).";
    else if (values.name.length > 80) errors.name = "الاسم أطول من اللازم.";

    if (!values.email) errors.email = "أدخل البريد الإلكتروني.";
    else if (!EMAIL_RE.test(values.email))
      errors.email = "أدخل بريداً إلكترونياً صحيحاً، مثل name@domain.com.";

    if (!values.service) errors.service = "اختر نوع الخدمة المطلوبة.";

    if (values.details.length < 20)
      errors.details = "أضف تفاصيل أوضح (20 حرفاً على الأقل).";
    else if (values.details.length > 4000)
      errors.details = "التفاصيل أطول من الحد المسموح.";

    if (!values.consent) errors.consent = "يلزم تأكيد الموافقة للمتابعة.";

    Object.entries(errors).forEach(([name, message]) => setFieldError(name, message));
    Object.keys({ name: 1, email: 1, service: 1, details: 1, consent: 1 })
      .filter((name) => !errors[name])
      .forEach((name) => setFieldError(name, ""));

    return { values, errors, valid: Object.keys(errors).length === 0 };
  };

  const compose = (values) => {
    const lines = [
      "طلب جديد — قَلَم | QALAM",
      "",
      `الاسم: ${values.name}`,
      `البريد: ${values.email}`,
      `الخدمة: ${serviceLabel(values.service)}`,
      "",
      "تفاصيل الطلب:",
      values.details,
      "",
      "— أُرسل من نموذج الموقع",
    ];
    return lines.join("\n");
  };

  const setLoading = (loading) => {
    submit.disabled = loading;
    submit.setAttribute("aria-busy", String(loading));
    form.classList.toggle("is-sending", loading);
    if (submitLabel) submitLabel.textContent = loading ? "جارٍ الإرسال…" : defaultSubmitText;
  };

  const setStatus = (message, state = "info") => {
    status.textContent = message;
    status.dataset.state = state;
    status.classList.toggle("is-visible", Boolean(message));
  };

  const showPrepared = (values) => {
    if (!prepared || !preparedText) return;
    prepared.hidden = false;
    preparedText.textContent = compose(values);
    if (mailto) {
      if (site.contactEmail) {
        const subject = `طلب خدمة — ${serviceLabel(values.service)}`;
        mailto.hidden = false;
        mailto.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
          subject,
        )}&body=${encodeURIComponent(compose(values))}`;
      } else {
        mailto.hidden = true;
      }
    }
  };

  const resetPrepared = () => {
    if (prepared) prepared.hidden = true;
    if (preparedText) preparedText.textContent = "";
    if (copyLabel) copyLabel.textContent = "نسخ الطلب";
  };

  const submitForm = async (event) => {
    event.preventDefault();
    if (submit.disabled) return;

    const { values, errors, valid } = validate();
    if (!valid) {
      setStatus("راجع الحقول المحددة قبل الإرسال.", "error");
      const first = Object.keys(errors)[0];
      const input = form.elements.namedItem(first);
      input?.focus({ preventScroll: false });
      return;
    }

    setStatus("");

    // Honeypot: quietly ignore bots without pretending a request was sent.
    if (values.company) return;

    // No endpoint configured yet: prepare an honest, copyable request.
    if (!site.contactEndpoint) {
      showPrepared(values);
      setStatus(
        "قناة الإرسال الآلية غير مفعّلة بعد. جهّزنا طلبك كاملاً — انسخه وأرسله عبر قناة الاستوديو الرسمية.",
        "info",
      );
      requestAnimationFrame(() => {
        copyBtn?.focus({ preventScroll: true });
        prepared?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
      return;
    }

    setLoading(true);
    resetPrepared();

    try {
      const response = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          service: serviceLabel(values.service),
          serviceId: values.service,
          details: values.details,
          consent: values.consent,
          _subject: `طلب جديد — ${serviceLabel(values.service)}`,
        }),
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      form.reset();
      setFieldError("name", "");
      setFieldError("email", "");
      setFieldError("service", "");
      setFieldError("details", "");
      setFieldError("consent", "");
      resetPrepared();
      setStatus(
        "وصل طلبك. سنراجعه ونعود إليك عبر البريد الذي أدخلته.",
        "success",
      );
    } catch (error) {
      console.warn("[QALAM] Contact endpoint failed:", error);
      showPrepared(values);
      setStatus(
        "تعذّر إرسال الطلب الآن. لم تُفقد بياناتك — الطلب جاهز أدناه لتنسخه وترسله مباشرة.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  form.addEventListener("submit", submitForm);

  form.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") setFieldError(input.name, "");
    });
    input.addEventListener("change", () => {
      if (input.getAttribute("aria-invalid") === "true") setFieldError(input.name, "");
    });
  });

  copyBtn?.addEventListener("click", async () => {
    const text = preparedText?.textContent ?? "";
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (copyLabel) copyLabel.textContent = "تم النسخ";
    } catch {
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      try {
        document.execCommand("copy");
        if (copyLabel) copyLabel.textContent = "تم النسخ";
      } catch {
        if (copyLabel) copyLabel.textContent = "حدّد النص وانسخه";
      }
      helper.remove();
    }
    window.setTimeout(() => {
      if (copyLabel) copyLabel.textContent = "نسخ الطلب";
    }, 2400);
  });

  const selectService = (serviceId) => {
    if (!select || !serviceId) return;
    if (![...select.options].some((option) => option.value === serviceId)) return;
    select.value = serviceId;
    setFieldError("service", "");
    const field = form.querySelector('[data-field="service"]');
    field?.classList.add("is-highlighted");
    window.setTimeout(() => field?.classList.remove("is-highlighted"), 1800);
    channelNote?.classList.add("is-highlighted");
  };

  document.addEventListener("qalam:request-service", (event) => {
    const serviceId = event.detail?.serviceId;
    selectService(serviceId);
    import("../utils/scroll.js").then(({ scrollToTarget }) => {
      scrollToTarget("#contact");
      requestAnimationFrame(() => select?.focus({ preventScroll: true }));
    });
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-request-service]");
    if (!trigger) return;
    if (trigger.closest("form") || trigger.closest(".project")) return;
    event.preventDefault();
    document.dispatchEvent(
      new CustomEvent("qalam:request-service", {
        detail: { serviceId: trigger.dataset.requestService },
      }),
    );
  });
}
