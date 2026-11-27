const languageNames = {
  ja: "日本語",
  en: "English",
  bn: "বাংলা",
  ar: "العربية",
  hi: "हिन्दी",
  zh: "中文",
  ne: "नेपाली",
  ko: "한국어",
};
function applyLanguage(lang) {
  const dict = translations[lang] || translations.ja;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.dir = lang === "ar" ? "rtl" : "ltr";
  document.body.classList.toggle("rtl", lang === "ar");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined)
      el.innerHTML = dict[key].replace(/\\n/g, "<br>");
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });
  document
    .querySelectorAll("[data-language]")
    .forEach((el) => (el.value = lang));
  localStorage.setItem("jfg-language", lang);
}
function changeLanguage(lang) {
  applyLanguage(lang);
}
document.addEventListener("DOMContentLoaded", () => {
  const saved = localStorage.getItem("jfg-language") || "ja";
  applyLanguage(saved);
  document
    .querySelectorAll("[data-language]")
    .forEach((el) =>
      el.addEventListener("change", (e) => changeLanguage(e.target.value)),
    );
  const toggle = document.querySelector(".menu-toggle"),
    menu = document.querySelector(".nav-menu");
  if (toggle && menu)
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
  document.querySelectorAll(".nav-menu a").forEach((a) =>
    a.addEventListener("click", () => {
      menu?.classList.remove("open");
      if (toggle) {
        toggle.textContent = "☰";
        toggle.setAttribute("aria-expanded", "false");
      }
    }),
  );
  const form = document.querySelector("#contact-form");
  if (form)
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = localStorage.getItem("jfg-language") || "ja";
      document.querySelector("#form-result").textContent = (
        translations[lang] || translations.ja
      ).success;
      form.reset();
    });
});
