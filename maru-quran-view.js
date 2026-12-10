/**
 * Maru 2.0 — صفحة خطة حفظ القرآن (المحطات العشر).
 * العرض فقط: كل المحتوى في maru-quran-data.js، والتفاعل عبر تفويض الأحداث في app.js.
 */

import {
  quranChallenge,
  quranDua,
  quranHero,
  quranKit,
  quranPrinciples,
  quranStats,
  quranStations,
  quranStory,
  quranVideoUrl,
  quranWeekly,
} from "./maru-quran-data.js";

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

function timeChip(station) {
  const inner = `<span aria-hidden="true">◷</span>${esc(station.time)}`;
  const href = videoHref(station.seconds);
  if (!href) {
    return `<span class="quran-time" title="توقيت شرح المحطة في الفيديو">${inner}</span>`;
  }
  return `<a class="quran-time" href="${esc(href)}" target="_blank" rel="noopener" title="شاهد شرح هذه المحطة في الفيديو">${inner}</a>`;
}

function stationCard(station) {
  return `
    <article class="quran-station" id="quran-station-${station.id}">
      <div class="quran-station-head">
        <span class="quran-station-num" aria-hidden="true">${station.id}</span>
        <h3>${esc(station.title)}</h3>
        ${timeChip(station)}
      </div>
      <p class="quran-station-desc">${esc(station.desc)}</p>
      <ol class="quran-steps">
        ${station.steps.map((step) => `<li>${esc(step)}</li>`).join("")}
      </ol>
      <p class="quran-science"><b>السر:</b> ${esc(station.science)}</p>
    </article>`;
}

function mapButton(station) {
  return `<button type="button" data-quran-scroll="quran-station-${station.id}" aria-label="المحطة ${station.id}: ${esc(station.title)}"><b>${station.id}</b>${esc(station.short)}</button>`;
}

export function quranPlanView() {
  return `
  <div class="quran-page" lang="ar" dir="rtl">
    <section class="qp-hero quran-hero" aria-labelledby="quranHeroTitle">
      <div class="qp-container">
        <span class="quran-emblem" aria-hidden="true">۞</span>
        <p class="qp-kicker">${esc(quranHero.kicker)}</p>
        <h1 id="quranHeroTitle">${esc(quranHero.title)} <span class="quran-title-accent">${esc(quranHero.titleAccent)}</span></h1>
        <p class="quran-hero-lead">${esc(quranHero.lead)}</p>
        <p class="quran-hero-quote">${esc(quranHero.quote)}</p>
        <div class="qp-cta quran-cta">
          <button class="continue-button" type="button" data-quran-scroll="quran-station-1"><span aria-hidden="true">▶</span> ابدأ من المحطة الأولى</button>
          <button type="button" data-quran-scroll="quran-week">الخطة الأسبوعية</button>
          <button type="button" data-quran-scroll="quran-kit">حقيبة البداية</button>
        </div>
      </div>
    </section>

    <div class="qp-container">
      <div class="qp-stats-wrap">
        <div class="qp-stats quran-stats">
          ${quranStats.map(([value, label]) => `<div class="qp-stat"><b>${esc(value)}</b><span>${esc(label)}</span></div>`).join("")}
        </div>
        <p class="qp-stats-note">الخطة مرنة: طبّقها على جزء أو خمسة أجزاء، والمهم أن تكتمل دورة الأسبوع كاملة.</p>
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
          <span class="qp-kicker">الخريطة الكاملة</span>
          <h2 id="quranStationsTitle">المحطات العشر</h2>
          <p>عشر محطات، نظام واحد متصل. طبّقها بالترتيب على الورد الذي تحفظه الآن، ولا تنتقل لمحطة قبل إتقان التي قبلها.</p>
        </div>

        <nav class="quran-map" aria-label="انتقال سريع بين المحطات">
          ${quranStations.map(mapButton).join("")}
        </nav>

        <div class="quran-stations">
          ${quranStations.map(stationCard).join("")}
        </div>
      </section>

      <section id="quran-week" class="qp-section quran-week" aria-labelledby="quranWeekTitle">
        <div class="qp-section-head">
          <span class="qp-kicker">إيقاع سبعة أيام</span>
          <h2 id="quranWeekTitle">الخطة الأسبوعية المقترحة</h2>
          <p>إيقاع واحد يُبقي الورد الجديد، والمحفوظ القريب، والمراجعة القديمة أحياءً معًا.</p>
        </div>

        <div class="plan-table quran-table">
          <table>
            <thead>
              <tr><th scope="col">اليوم</th><th scope="col">المحطة / المهمة</th><th scope="col">التطبيق العملي</th></tr>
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
        <p class="quran-note">إن كنت تحفظ أقل من جزء، وزّع ما تحفظه على الأيام السبعة بالصور الكاملة، ولا تكسر دورة الأسبوع.</p>
      </section>

      <section id="quran-kit" class="qp-section quran-kit-section" aria-labelledby="quranKitTitle">
        <div class="quran-kit-grid">
          <article class="quran-kit">
            <p class="eyebrow">قبل أن تبدأ</p>
            <h2 id="quranKitTitle">حقيبة البداية</h2>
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

      <section class="quran-dua" aria-label="خاتمة">
        <blockquote>${esc(quranDua.quote)}</blockquote>
        <p>${esc(quranDua.text)}</p>
      </section>
    </div>
  </div>`;
}
