// ---------- 1. Data: real articles from indonesiayouthfoundation.org ----------
// In WordPress this list comes from Posts automatically.
const site = "https://indonesiayouthfoundation.org/";

const categories = {
  education: { en: "Education",         id: "Pendidikan",          style: "parang gold" },
  youth:     { en: "Youth empowerment", id: "Pemberdayaan pemuda", style: "kawung red" },
  tourism:   { en: "Tourism",           id: "Pariwisata",          style: "ombak teal" },
  programs:  { en: "Program news",      id: "Kabar program",       style: "tumpal maroon" },
  opinion:   { en: "Opinion",           id: "Opini",               style: "kawung teal" },
  iyf:       { en: "IYF updates",       id: "Kabar IYF",           style: "parang red" }
};

const articles = [
  { date: "2026-04-07", category: "programs",  title: "BISF 2026: Youth Collaboration in the Digital Era", link: "bisf-2026-youth-collaboration-in-the-digital-era/" },
  { date: "2026-03-06", category: "education", title: "Battling Academic Pressure: Better GPA Next Semester", link: "battling-academic-pressure-better-gpa-next-semester/" },
  { date: "2026-03-01", category: "youth",     title: "When Love Ends, Grief Begins: A Wake-Up Call for Gen Z", link: "when-love-ends-grief-begins-a-wake-up-call-for-gen-z/" },
  { date: "2026-03-01", category: "education", title: "Ending Unemployment Anxiety: A New Era for the Indonesian Education System", link: "ending-unemployment-anxiety-a-new-era-for-the-indonesian-education-system/" },
  { date: "2026-03-01", category: "tourism",   title: "Discovering the Rare Rafflesia hasseltii Flower in West Sumatra", link: "discovering-the-rare-rafflesia-hasseltii-flower-in-west-sumatra/" },
  { date: "2026-02-20", category: "tourism",   title: "Tabola Bale Made Eastern Indonesia Go Viral", link: "tabola-bale-made-eastern-indonesia-go-viral/" },
  { date: "2026-02-20", category: "programs",  title: "Portfolio Workshop Hosted by ROYA and River Valley Irregulars", link: "portfolio-workshop-hosted-by-roya-and-river-valley-irregulars/" },
  { date: "2026-02-15", category: "programs",  title: "ROYA 2026 Marks a Breakthrough Moment for Youth Leadership", link: "roya-2026-marks-a-breakthrough-moment-for-youth-leadership/" },
  { date: "2026-01-19", category: "opinion",   title: "When Young People Take Green Action: Rootventure for Future Sustainability", link: "when-young-people-take-green-action-rootventure-for-future-sustainability/" },
  { date: "2025-10-29", category: "education", title: "IYSF 2025 Empowers Youth to Shape a Greener Indonesia", link: "iysf-2025-empowers-youth-to-shape-a-greener-indonesia/" },
  { date: "2025-08-27", category: "iyf",       title: "Indonesia Joins IACO Through IYF", link: "iaco/" }
];

// ---------- 2. Page state: what the visitor has chosen ----------
const firstBatch = 5;            // 1 wide card + 4 normal cards = 2 full rows on desktop
let language = "en";
let activeCategory = "all";
let visibleCount = firstBatch;

const filters = document.querySelector(".filters");
const grid = document.querySelector(".news-grid");
const resultCount = document.querySelector(".result-count");
const showMore = document.querySelector("#show-more");

// ---------- 3. News: draw filters and cards ----------
function drawFilters() {
  const all = { en: "All", id: "Semua" };
  const options = { all, ...categories };
  filters.innerHTML = Object.keys(options).map(key =>
    `<button type="button" data-category="${key}" aria-pressed="${key === activeCategory}">${options[key][language]}</button>`
  ).join("");
}

function drawNews() {
  const matches = articles.filter(a => activeCategory === "all" || a.category === activeCategory);
  const shown = matches.slice(0, visibleCount);
  const locale = language === "en" ? "en-GB" : "id-ID";

  grid.innerHTML = shown.map(a => {
    const category = categories[a.category];
    const date = new Date(a.date + "T00:00:00").toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" });
    return `<article class="news-card">
      <div class="pattern ${category.style}" aria-hidden="true"></div>
      <div class="news-body">
        <span class="tag">${category[language]}</span>
        <h3><a href="${site + a.link}">${a.title}</a></h3>
        <time datetime="${a.date}">${date}</time>
      </div>
    </article>`;
  }).join("");

  resultCount.textContent = language === "en"
    ? `Showing ${shown.length} of ${matches.length}`
    : `Menampilkan ${shown.length} dari ${matches.length}`;
  showMore.hidden = shown.length >= matches.length;
}

filters.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  activeCategory = button.dataset.category;
  visibleCount = firstBatch;
  filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === button));
  drawNews();
});

showMore.addEventListener("click", () => {
  const previous = visibleCount;
  visibleCount += 6;
  drawNews();
  grid.children[previous].querySelector("a").focus();   // keyboard users continue from the new cards
});

// ---------- 4. Menu ----------
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".main-nav");
const aboutButton = document.querySelector(".has-submenu > button");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}
function setSubmenu(open) {
  aboutButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
aboutButton.addEventListener("click", () => setSubmenu(aboutButton.getAttribute("aria-expanded") !== "true"));
nav.addEventListener("click", event => { if (event.target.closest("a")) { setMenu(false); setSubmenu(false); } });
document.addEventListener("click", event => { if (!event.target.closest(".has-submenu")) setSubmenu(false); });
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (aboutButton.getAttribute("aria-expanded") === "true") { setSubmenu(false); aboutButton.focus(); }
  else if (nav.classList.contains("open")) { setMenu(false); menuButton.focus(); }
});

// ---------- 5. Language: swap text using the data-id attribute ----------
const translated = document.querySelectorAll("[data-id]");
translated.forEach(el => { el.dataset.en = el.textContent; });   // remember the English text

document.querySelector(".language").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  language = button.dataset.lang;
  document.documentElement.lang = language;
  document.querySelectorAll(".language button").forEach(b => b.setAttribute("aria-pressed", b === button));
  translated.forEach(el => { el.textContent = el.dataset[language]; });
  drawFilters();
  drawNews();
});

drawFilters();
drawNews();
