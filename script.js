const grid = document.getElementById("projectsGrid");
const projectIndex = document.getElementById("projectIndex");
const languageButtons = document.querySelectorAll("[data-language]");
const languageMenu = document.querySelector(".language-menu");
const languageToggle = document.querySelector(".language-toggle");
const languageOptions = document.getElementById("languageOptions");
const themeToggle = document.querySelector(".theme-toggle");
const heroStatement = document.querySelector(".hero-statement");
const heroFollowup = document.querySelector(".hero-followup");
const heroStatementText = heroStatement.textContent.trim();
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const HERO_TYPE_DELAY = 40;
const HERO_FOLLOWUP_DELAY = 250;
const SUPPORTED_LANGUAGES = ["ja", "id", "en"];
function readPreference(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch {}
}
let currentLanguage = readPreference("portfolio-language", "ja");
if (!SUPPORTED_LANGUAGES.includes(currentLanguage)) currentLanguage = "ja";
let heroTypingStarted = false;
let heroTypingActive = false;
let heroTypingTimer = null;
let heroFollowupTimer = null;
let scrollFrame = null;
const COPY = {
  ja: {
    documentTitle: "イワン ファウザン — Web制作・フロントエンド開発",
    documentDescription: "イワン ファウザンのWeb制作・フロントエンド開発ポートフォリオ",
    languageLabel: "言語を選択",
    aboutLabel: "自己紹介",
    projectsLabel: "プロジェクト",
    profileName: "イワン ファウザン",
    profilePhotoAlt: "イワン ファウザンのプロフィール写真",
    heroTagline: "2019年からIT・Web開発分野の職業訓練に携わり、デザインと実装の両面から、使いやすいWebサイトやWebアプリケーションづくりに取り組んでいます。",
    backToTop: "ページ上部へ ↑",
    projectsTitle: "制作実績",
    screenshotAlt: "のスクリーンショット",
    viewDemo: "デモを見る",
    flagship: "注目プロジェクト",
    inProgress: "制作中",
    preparingTrial: "トライアル準備中",
  },
  id: {
    documentTitle: "Iwan Fauzan — Web & Frontend Portfolio",
    documentDescription: "Portfolio web dan frontend Iwan Fauzan",
    languageLabel: "Pilih bahasa",
    aboutLabel: "Tentang saya",
    projectsLabel: "Proyek",
    profileName: "Iwan Fauzan",
    profilePhotoAlt: "Foto profil Iwan Fauzan",
    heroTagline: "Sejak 2019, saya terlibat dalam pelatihan vokasi di bidang IT dan pengembangan web. Saya mengerjakan situs serta aplikasi web yang mudah digunakan dari sisi desain dan implementasi.",
    backToTop: "Kembali ke atas ↑",
    projectsTitle: "Proyek",
    screenshotAlt: " — tangkapan layar",
    viewDemo: "Lihat demo",
    flagship: "Proyek unggulan",
    inProgress: "Sedang dibuat",
    preparingTrial: "Persiapan uji coba",
  },
  en: {
    documentTitle: "Iwan Fauzan — Web & Frontend Portfolio",
    documentDescription: "Iwan Fauzan's web and frontend portfolio",
    languageLabel: "Choose language",
    aboutLabel: "About me",
    projectsLabel: "Projects",
    profileName: "Iwan Fauzan",
    profilePhotoAlt: "Iwan Fauzan's profile photo",
    heroTagline: "Since 2019, I have worked in vocational training for IT and web development. I build usable websites and web applications from both design and implementation perspectives.",
    backToTop: "Back to top ↑",
    projectsTitle: "Projects",
    screenshotAlt: " — screenshot",
    viewDemo: "View demo",
    flagship: "Featured project",
    inProgress: "In progress",
    preparingTrial: "Preparing for trial",
  },
};

const EXTRA_COPY = {
  ja: { navigationLabel: "表示設定", resumeLabel: "履歴書を見る", storyLabel: "制作背景・担当範囲", darkLabel: "ダークモードに切り替え", lightLabel: "ライトモードに切り替え" },
  id: { navigationLabel: "Pengaturan tampilan", resumeLabel: "Lihat CV", storyLabel: "Proses & kontribusi", darkLabel: "Gunakan tema gelap", lightLabel: "Gunakan tema terang" },
  en: { navigationLabel: "Display settings", resumeLabel: "View resume", storyLabel: "Process & contribution", darkLabel: "Switch to dark mode", lightLabel: "Switch to light mode" },
};
function getCopy() { return { ...COPY[currentLanguage], ...EXTRA_COPY[currentLanguage] }; }
function getProjectCopy(project) {
  return { ...project, ...(project.translations?.[currentLanguage] || project.translations?.ja) };
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}
function renderProject(project) {
  const copy = getCopy();
  const localized = getProjectCopy(project);
  const article = document.createElement("article");
  article.className = "project-entry";
  article.id = "work-" + project.id;
  article.setAttribute("aria-labelledby", article.id + "-title");
  const screenshots = project.screenshots?.length ? project.screenshots : [project.thumbnail];
  function renderScreenshot(index) {
    const [width, height] = project.screenshotSizes?.[index] || [1200, 900];
    return `<figure class="project-shot" style="--shot-ratio: ${width / height}"><img src="${escapeHtml(screenshots[index])}" width="${width}" height="${height}" alt="${escapeHtml(localized.title + copy.screenshotAlt)} ${index + 1}" loading="lazy" decoding="async" /></figure>`;
  }
  const sections = project.caseStudy?.[currentLanguage] || project.caseStudy?.ja || [];
  const note = project.demoNote?.[currentLanguage] || project.demoNote?.ja;
  const source = project.designSource;
  const status = project.status === "preparing-trial" ? copy.preparingTrial : project.status === "in-progress" ? copy.inProgress : project.status === "flagship" ? copy.flagship : "";
  article.innerHTML = `
    <header>
      <p class="project-category">${escapeHtml(localized.category)}${status ? " · " + escapeHtml(status) : ""}</p>
      <h3 id="${article.id}-title">${escapeHtml(localized.title)}</h3>
      <p class="project-description">${escapeHtml(localized.description || localized.tagline)}</p>
      <p class="project-tags">${project.tags.map(escapeHtml).join(" · ")}</p>
      <div class="project-links">
        ${project.liveUrl ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener">${copy.viewDemo} ↗</a>` : ""}
        ${project.githubUrl ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener">GitHub ↗</a>` : ""}
      </div>
      ${note ? `<p class="project-demo-note">${escapeHtml(note)}</p>` : ""}
    </header>
    <div class="project-gallery${project.screenshotRows ? " project-gallery--composed" : ""}">
      ${project.screenshotRows
        ? project.screenshotRows.map(row => `<div class="project-shot-row">${row.map(renderScreenshot).join("")}</div>`).join("")
        : screenshots.map((src, index) => renderScreenshot(index)).join("")}
    </div>
    ${sections.length || source ? `<details class="project-story">
      <summary>${copy.storyLabel}</summary>
      <div class="project-story-content">
        ${sections.map(section => `<section class="project-story-section"><h4>${escapeHtml(section.title)}</h4><p>${escapeHtml(section.text)}</p></section>`).join("")}
        ${source ? `<p class="project-design-credit">${escapeHtml(source.labels[currentLanguage] || source.labels.ja)}: <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener">${escapeHtml(source.name)}</a></p>` : ""}
      </div>
    </details>` : ""}
  `;
  return article;
}
function renderGallery() {
  const openStories = new Set([...grid.querySelectorAll("details[open]")].map(details => details.closest("article").id));
  grid.replaceChildren(...PROJECTS.map(renderProject));
  projectIndex.replaceChildren(...PROJECTS.map(project => {
    const link = document.createElement("a");
    link.href = "#work-" + project.id;
    link.textContent = project.title;
    return link;
  }));
  grid.querySelectorAll("details").forEach(details => {
    details.open = openStories.has(details.closest("article").id);
  });
  updateActiveProject();
}
function updateActiveProject() {
  scrollFrame = null;
  const entries = [...grid.querySelectorAll(".project-entry")];
  let active = entries[0];
  for (const entry of entries) {
    if (entry.getBoundingClientRect().top <= window.innerHeight * 0.35) active = entry;
  }
  projectIndex.querySelectorAll("a").forEach(link => {
    const selected = link.hash === "#" + active?.id;
    link.classList.toggle("is-active", selected);
    if (selected) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
function scheduleActiveProject() {
  if (scrollFrame === null) scrollFrame = requestAnimationFrame(updateActiveProject);
}
function revealHeroFollowup() {
  window.clearTimeout(heroFollowupTimer);
  heroFollowupTimer = null;
  heroFollowup.classList.remove("is-awaiting");
  heroFollowup.removeAttribute("aria-hidden");
  heroFollowup.removeAttribute("inert");
}

function finishHeroTyping(revealDelay = 0) {
  if (!heroTypingActive) {
    if (heroFollowupTimer !== null) revealHeroFollowup();
    return;
  }
  window.clearTimeout(heroTypingTimer);
  heroTypingActive = false;
  heroStatement.textContent = heroStatementText;
  heroStatement.style.minHeight = "";
  heroStatement.removeAttribute("aria-label");
  if (revealDelay > 0 && !prefersReducedMotion.matches) {
    heroFollowupTimer = window.setTimeout(revealHeroFollowup, revealDelay);
  } else {
    revealHeroFollowup();
  }
}

function startHeroTyping() {
  if (heroTypingStarted) return;
  heroTypingStarted = true;
  if (prefersReducedMotion.matches) {
    revealHeroFollowup();
    return;
  }

  heroStatement.style.minHeight = `${Math.ceil(heroStatement.getBoundingClientRect().height)}px`;
  heroStatement.setAttribute("aria-label", heroStatementText);
  heroStatement.textContent = "";
  heroTypingActive = true;

  const characters = Array.from(heroStatementText);
  let index = 0;
  function writeNext() {
    if (!heroTypingActive) return;
    heroStatement.textContent += characters[index];
    index += 1;
    if (index < characters.length) {
      heroTypingTimer = window.setTimeout(writeNext, HERO_TYPE_DELAY);
    } else {
      finishHeroTyping(HERO_FOLLOWUP_DELAY);
    }
  }
  heroTypingTimer = window.setTimeout(writeNext, HERO_TYPE_DELAY);
}

prefersReducedMotion.addEventListener("change", () => {
  if (prefersReducedMotion.matches) {
    finishHeroTyping();
  }
});

function updateTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? getCopy().lightLabel : getCopy().darkLabel);
  themeToggle.title = themeToggle.getAttribute("aria-label");
}
function translatePage() {
  const copy = getCopy();
  document.documentElement.lang = currentLanguage;
  document.title = copy.documentTitle;
  document.querySelector('meta[name="description"]').content = copy.documentDescription;
  document.querySelectorAll("[data-i18n]").forEach(element => {
    element.textContent = copy[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-attr]").forEach(element => {
    const [attribute, key] = element.dataset.i18nAttr.split(":");
    element.setAttribute(attribute, copy[key]);
  });
  languageButtons.forEach(button => {
    const active = button.dataset.language === currentLanguage;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  const resumeLanguage = { ja: "JP", id: "ID", en: "EN" }[currentLanguage];
  document.getElementById("resumeLink").href = "assets/cv/CV-Iwan-" + resumeLanguage + ".pdf";
  updateTheme();
}
function setLanguage(language) {
  if (heroTypingStarted) finishHeroTyping();
  currentLanguage = SUPPORTED_LANGUAGES.includes(language) ? language : "ja";
  savePreference("portfolio-language", currentLanguage);
  translatePage();
  renderGallery();
}
function closeLanguageMenu() {
  languageOptions.hidden = true;
  languageToggle.setAttribute("aria-expanded", "false");
}
languageButtons.forEach(button => button.addEventListener("click", () => {
  setLanguage(button.dataset.language);
  closeLanguageMenu();
}));
languageToggle.addEventListener("click", () => {
  const open = languageToggle.getAttribute("aria-expanded") === "true";
  languageOptions.hidden = open;
  languageToggle.setAttribute("aria-expanded", String(!open));
});
document.addEventListener("click", event => {
  if (!languageMenu.contains(event.target)) closeLanguageMenu();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const wasOpen = !languageOptions.hidden;
    closeLanguageMenu();
    if (wasOpen) languageToggle.focus();
  }
});
themeToggle.addEventListener("click", () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  savePreference("portfolio-theme", theme);
  updateTheme();
});
window.addEventListener("scroll", scheduleActiveProject, { passive: true });
window.addEventListener("resize", scheduleActiveProject);
grid.addEventListener("load", scheduleActiveProject, true);
function resolveLegacyHash() {
  if (["#about", "#experience", "#skills"].includes(location.hash)) {
    history.replaceState(null, "", "#home");
    document.getElementById("home").scrollIntoView();
  }
}
setLanguage(currentLanguage);
resolveLegacyHash();
startHeroTyping();
window.addEventListener("hashchange", resolveLegacyHash);
window.addEventListener("load", () => {
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: "instant" });
  updateActiveProject();
});
