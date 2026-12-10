/**
 * Maru 2.0 — صفحة خطة حفظ القرآن (المحطات العشر).
 * العرض فقط: كل المحتوى في maru-quran-data.js، والتفاعل عبر تفويض الأحداث في app.js.
 */

import * as arData from "./maru-quran-data.js";
import * as ruData from "./maru-quran-data-ru.js";
const { quranVideoUrl } = arData;

const UI = {
  ar: { dir: "rtl", watch: "شاهد شرح هذه المحطة في الفيديو", timing: "توقيت شرح المحطة في الفيديو", science: "السر:", station: "المحطة", start: "ابدأ من المحطة الأولى", play: "◀", week: "الخطة الأسبوعية", kit: "حقيبة البداية", note: "الخطة مرنة: طبّقها على جزء أو خمسة أجزاء، والمهم أن تكتمل دورة الأسبوع كاملة.", map: "الخريطة الكاملة", stations: "المحطات العشر", stationsText: "عشر محطات، نظام واحد متصل. طبّقها بالترتيب على الورد الذي تحفظه الآن، ولا تنتقل لمحطة قبل إتقان التي قبلها.", quick: "انتقال سريع بين المحطات", rhythm: "إيقاع سبعة أيام", weekTitle: "الخطة الأسبوعية المقترحة", weekText: "إيقاع واحد يُبقي الورد الجديد، والمحفوظ القريب، والمراجعة القديمة أحياءً معًا.", cols: ["اليوم", "المحطة / المهمة", "التطبيق العملي"], weekNote: "إن كنت تحفظ أقل من جزء، وزّع ما تحفظه على الأيام السبعة بالصور الكاملة، ولا تكسر دورة الأسبوع.", before: "قبل أن تبدأ", end: "خاتمة" },
  ru: { dir: "ltr", watch: "Смотреть объяснение станции в видео", timing: "Время объяснения в видео", science: "Секрет:", station: "Станция", start: "Начать с первой станции", play: "▶", week: "План на неделю", kit: "Что подготовить", note: "План гибкий: подходит и для одного джуза, и для пяти. Главное — завершать недельный круг.", map: "Весь путь", stations: "Десять станций", stationsText: "Проходите станции по порядку на текущем уроке и не переходите дальше, не освоив предыдущую.", quick: "Быстрый переход к станциям", rhythm: "Семидневный ритм", weekTitle: "План на неделю", weekText: "Новый урок, недавнее и давнее повторяются в одном ритме.", cols: ["День", "Станция или задача", "Что делать"], weekNote: "Если вы выучили меньше джуза, распределите его на семь дней целыми сурами.", before: "Перед началом", end: "Заключение" },
};

// Язык: из адреса (#/quran/ru, #/quran/ar), затем сохранённый, затем язык браузера.
export function resolveQuranLang(value) {
  const known = (lang) => lang === "ar" || lang === "ru";
  let lang = value;
  try {
    if (known(lang)) localStorage.setItem("maru-quran-lang", lang);
    else lang = localStorage.getItem("maru-quran-lang");
  } catch { /* хранилище недоступно */ }
  if (known(lang)) return lang;
  return navigator.language?.startsWith("ar") ? "ar" : "ru";
}

// Переводит общую оболочку сайта, пока открыт арабский раздел; lang = null возвращает всё как было.
const originals = new Map();
export function applyQuranChrome(lang) {
  originals.forEach((restore) => restore());
  originals.clear();
  if (!lang) return;
  const set = (selector, value, attr) => document.querySelectorAll(selector).forEach((el, i) => {
    const old = attr ? el.getAttribute(attr) : el.textContent;
    const write = (v) => {
      if (!attr) el.textContent = v;
      else if (v === null) el.removeAttribute(attr);
      else el.setAttribute(attr, v);
    };
    originals.set(`${selector}|${attr || ""}|${i}`, () => write(old));
    write(value);
  });
  set("html", lang, "lang");
  if (lang === "ru") {
    set(".qp-footer-bottom .arabic", "Просто в использовании, мощно внутри");
    set(".qp-footer-bottom .arabic", "ru", "lang");
    set(".qp-footer-bottom .arabic", "ltr", "dir");
    return;
  }
  for (const part of [".topbar", ".qp-footer", ".bottom-nav", "#offlineNotice"]) {
    set(part, "rtl", "dir");
    set(part, "ar", "lang");
  }
  const routes = { home: "الرئيسية", quest: "المغامرة", course: "الدروس", quran: "القرآن", practice: "التدريب", conversation: "الحوار", settings: "الإعدادات", basics: "الضمائر والأزمنة", dictionary: "القاموس", "offline-dictionary": "قاموس بلا إنترنت", stories: "القصص", achievements: "الإنجازات", offline: "النسخة غير المتصلة", progress: "تقدمي", notebook: "دفتر الكلمات" };
  for (const [route, label] of Object.entries(routes)) {
    set(`.qp-top-link[data-top-route="${route}"] span`, label);
    set(`.bottom-nav [data-route="${route}"] small`, label);
    set(`[data-footer-route="${route}"]`, label);
  }
  set(".skip-link", "انتقل إلى المحتوى");
  set(".brand small", "العربية المصرية");
  set("#offlineNotice span:last-child", "لا يوجد إنترنت · المحتوى المحمَّل يعمل");
  set(".qp-footer h3", "Maru 2.0");
  set(".qp-footer-grid > div:nth-child(2) h3", "الأقسام");
  set(".qp-footer-grid > div:nth-child(3) h3", "التطبيق");
  set(".qp-footer-grid p", "دورة للعربية المصرية وخطة لحفظ القرآن، تعمل بلا إنترنت بعد التحميل.");
  set(".qp-footer-bottom", "بسيط في الاستخدام، قوي في الداخل");
  const labels = { brandButton: "الرئيسية", dictionaryButton: "القاموس", libraryButton: "الصوتيات والكتاب", qpThemeButton: "الوضع الفاتح أو الداكن", paletteButton: "الألوان", searchButton: "بحث" };
  for (const [id, label] of Object.entries(labels)) {
    set(`#${id}`, label, "aria-label");
    set(`#${id}`, label, "title");
  }
  set("#installButton", "تثبيت");
}

const esc = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

function videoHref(seconds) {
  if (!quranVideoUrl) return "";
  const base = quranVideoUrl.replace(/[?&]t=\d+.*$/, "");
  return `${base}${base.includes("?") ? "&" : "?"}t=${Number(seconds) || 0}`;
}

function timeChip(station, t) {
  const inner = `<span aria-hidden="true">◷</span>${esc(station.time)}`;
  const href = videoHref(station.seconds);
  if (!href) {
    return `<span class="quran-time" title="${t.timing}">${inner}</span>`;
  }
  return `<a class="quran-time" href="${esc(href)}" target="_blank" rel="noopener" title="${t.watch}">${inner}</a>`;
}

// Арабские примеры внутри русского текста изолируются по направлению письма.
function text(station, value) {
  return Object.entries(station.arabic || {}).reduce(
    (html, [key, word]) => html.replace(key, `<bdi lang="ar" dir="rtl">${word}</bdi>`),
    esc(value),
  );
}

function stationCard(station, t) {
  return `
    <article class="quran-station" id="quran-station-${station.id}">
      <div class="quran-station-head">
        <span class="quran-station-num" aria-hidden="true">${station.id}</span>
        <h3>${esc(station.title)}</h3>
        ${timeChip(station, t)}
      </div>
      <p class="quran-station-desc">${text(station, station.desc)}</p>
      <ol class="quran-steps">
        ${station.steps.map((step) => `<li>${text(station, step)}</li>`).join("")}
      </ol>
      <p class="quran-science"><b>${t.science}</b> ${esc(station.science)}</p>
    </article>`;
}

function mapButton(station, t) {
  return `<button type="button" data-quran-scroll="quran-station-${station.id}" aria-label="${t.station} ${station.id}: ${esc(station.title)}"><b>${station.id}</b>${esc(station.short)}</button>`;
}

export function quranPlanView(lang = "ru") {
  const t = UI[lang];
  const data = lang === "ar" ? arData : ruData;
  const { quranHero, quranStats, quranStory, quranPrinciples, quranWeekly, quranKit, quranChallenge, quranDua } = data;
  const quranStations = arData.quranStations.map((station, i) => ({ ...station, ...data.quranStations[i] }));
  return `
  <div class="quran-page" lang="${lang}" dir="${t.dir}">
    <section class="qp-hero quran-hero" aria-labelledby="quranHeroTitle">
      <div class="qp-container">
        <nav class="quran-lang" aria-label="Язык · اللغة">
          <a href="#/quran/ar" lang="ar"${lang === "ar" ? ' aria-current="true"' : ""}>العربية</a>
          <a href="#/quran/ru" lang="ru"${lang === "ru" ? ' aria-current="true"' : ""}>Русский</a>
        </nav>
        <span class="quran-emblem" aria-hidden="true">۞</span>
        <p class="qp-kicker">${esc(quranHero.kicker)}</p>
        <h1 id="quranHeroTitle">${esc(quranHero.title)} <span class="quran-title-accent">${esc(quranHero.titleAccent)}</span></h1>
        <p class="quran-hero-lead">${esc(quranHero.lead)}</p>
        <p class="quran-hero-quote">${esc(quranHero.quote)}</p>
        <div class="qp-cta quran-cta">
          <button class="continue-button" type="button" data-quran-scroll="quran-station-1"><span aria-hidden="true">${t.play}</span> ${t.start}</button>
          <button type="button" data-quran-scroll="quran-week">${t.week}</button>
          <button type="button" data-quran-scroll="quran-kit">${t.kit}</button>
        </div>
      </div>
    </section>

    <div class="qp-container">
      <div class="qp-stats-wrap">
        <div class="qp-stats quran-stats">
          ${quranStats.map(([value, label]) => `<div class="qp-stat"><b>${esc(value)}</b><span>${esc(label)}</span></div>`).join("")}
        </div>
        <p class="qp-stats-note">${t.note}</p>
      </div>

      <section class="quran-intro" aria-labelledby="quranStoryTitle">
        <article class="quran-story">
          <p class="eyebrow">${esc(quranStory.eyebrow)}</p>
          <h2 id="quranStoryTitle">${esc(quranStory.title)}</h2>
          ${quranStory.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
          <blockquote>${esc(quranStory.quote)}</blockquote>
        </article>
        <div class="quran-principles">
          ${quranPrinciples.map((principle) => `
            <article class="quran-principle">
              <span class="quran-principle-icon" aria-hidden="true">${principle.icon}</span>
              <div>
                <strong>${esc(principle.title)}</strong>
                <span>${esc(principle.text)}</span>
              </div>
            </article>`).join("")}
        </div>
      </section>

      <section id="quran-stations" class="qp-section quran-stations-section" aria-labelledby="quranStationsTitle">
        <div class="qp-section-head">
          <span class="qp-kicker">${t.map}</span>
          <h2 id="quranStationsTitle">${t.stations}</h2>
          <p>${t.stationsText}</p>
        </div>

        <nav class="quran-map" aria-label="${t.quick}">
          ${quranStations.map((s) => mapButton(s, t)).join("")}
        </nav>

        <div class="quran-stations">
          ${quranStations.map((s) => stationCard(s, t)).join("")}
        </div>
      </section>

      <section id="quran-week" class="qp-section quran-week" aria-labelledby="quranWeekTitle">
        <div class="qp-section-head">
          <span class="qp-kicker">${t.rhythm}</span>
          <h2 id="quranWeekTitle">${t.weekTitle}</h2>
          <p>${t.weekText}</p>
        </div>

        <div class="plan-table quran-table">
          <table>
            <thead>
              <tr>${t.cols.map((c) => `<th scope="col">${c}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${quranWeekly.map((row) => `
                <tr${row.friday ? ' class="quran-friday"' : ""}>
                  <td>${esc(row.day)}</td>
                  <td>${esc(row.focus)}</td>
                  <td>${esc(row.details)}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <p class="quran-note">${t.weekNote}</p>
      </section>

      <section id="quran-kit" class="qp-section quran-kit-section" aria-labelledby="quranKitTitle">
        <div class="quran-kit-grid">
          <article class="quran-kit">
            <p class="eyebrow">${t.before}</p>
            <h2 id="quranKitTitle">${t.kit}</h2>
            <ul>
              ${quranKit.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>
          </article>

          <aside class="quran-challenge">
            <p class="eyebrow">${esc(quranChallenge.eyebrow)}</p>
            <h2>${esc(quranChallenge.title)}</h2>
            <p>${esc(quranChallenge.text)}</p>
            <button class="continue-button" type="button" data-quran-scroll="quran-stations">${esc(quranChallenge.button)} <span aria-hidden="true">↑</span></button>
          </aside>
        </div>
      </section>

      <section class="quran-dua" aria-label="${t.end}">
        <blockquote>${esc(quranDua.quote)}</blockquote>
        <p>${esc(quranDua.text)}</p>
      </section>
    </div>
  </div>`;
}
