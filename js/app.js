/* ==========================================================================
   MAIN APPLICATION CONTROLLER — Zero-Lag Surgical DOM Updates & Hash Router
   ========================================================================== */

import { COURSE_MODULES } from "./data/courseModules.js";
import { XO_STEPS } from "./data/xoWorkshop.js";
import { QUIZ_DECKS } from "./data/quizzes.js";
import { resetCodeRegistry } from "./components/highlighter.js";
import {
  renderStackHeapStepper,
  renderUmlTrainer,
  renderQuestionCard,
  renderCourseProgressHtml,
  renderCourseMainColumn,
  renderCourseView,
  renderXoLiveSimulator,
  renderWorkshopMainColumn,
  renderWorkshopView,
  renderDeckCardMetaText,
  renderQuizScoreBarHtml,
  renderQuizzesView,
  renderCheatsheetView
} from "./components/renderers.js";

const VALID_SECTIONS = new Set(["cours", "atelier-xo", "quiz", "cheatsheet"]);

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

// Fast O(1) lookup index for all course mini-checks and quiz questions
const QUESTION_INDEX = new Map();
COURSE_MODULES.forEach((mod) => {
  if (mod.miniCheck) {
    QUESTION_INDEX.set(`mc-${mod.id}`, {
      qId: `mc-${mod.id}`,
      badge: "Mini-Check · Que va afficher ce code ?",
      moduleId: mod.id,
      deckId: null,
      ...mod.miniCheck
    });
  }
});
QUIZ_DECKS.forEach((deck) => {
  deck.questions.forEach((q, i) => {
    QUESTION_INDEX.set(q.id, {
      qId: q.id,
      badge: `Question ${i + 1} sur ${deck.questions.length}`,
      moduleId: null,
      deckId: deck.id,
      ...q
    });
  });
});

function createInitialXoSim() {
  return {
    board: Array(9).fill(null),
    turn: "X",
    winner: null,
    winLine: null,
    draw: false,
    lastCall: "new Board() → grid[3][3] initialisée à '-', moveCount = 0"
  };
}

const state = {
  section: "cours",
  activeModuleId: COURSE_MODULES[0].id,
  activeStepId: XO_STEPS[0].id,
  activeDeckId: QUIZ_DECKS[0].id,
  moduleFilter: "",
  presentationMode: false,
  darkMode: document.documentElement.classList.contains("dark"),
  openDisclosures: {},
  answers: loadSavedAnswers(),
  xoSim: createInitialXoSim()
};

function loadSavedAnswers() {
  try {
    const raw = localStorage.getItem("sesnum_java_poo_answers_v2");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveAnswers() {
  try {
    localStorage.setItem("sesnum_java_poo_answers_v2", JSON.stringify(state.answers));
  } catch {
    // Ignore storage errors in private browsing
  }
}

/* --------------------------------------------------------------------------
   HASH ROUTING
   -------------------------------------------------------------------------- */
function parseHash() {
  const raw = window.location.hash.replace(/^#\/?/, "").trim();
  if (!raw) return;

  const [sec, sub] = raw.split("/");
  if (!VALID_SECTIONS.has(sec)) return;

  state.section = sec;

  if (sec === "cours" && sub && COURSE_MODULES.some((m) => m.id === sub)) {
    state.activeModuleId = sub;
  } else if (sec === "atelier-xo" && sub && XO_STEPS.some((s) => s.id === sub)) {
    state.activeStepId = sub;
  } else if (sec === "quiz" && sub && QUIZ_DECKS.some((d) => d.id === sub)) {
    state.activeDeckId = sub;
  }
}

function syncHash() {
  let target = `#${state.section}`;
  if (state.section === "cours") target += `/${state.activeModuleId}`;
  else if (state.section === "atelier-xo") target += `/${state.activeStepId}`;
  else if (state.section === "quiz") target += `/${state.activeDeckId}`;

  if (window.location.hash !== target) {
    history.replaceState(null, "", target);
  }
}

/* --------------------------------------------------------------------------
   THEME & MODE PRÉSENTATION
   -------------------------------------------------------------------------- */
function applyThemeUI() {
  document.documentElement.classList.toggle("dark", state.darkMode);
  const btn = document.getElementById("btn-theme-toggle");
  if (btn) {
    btn.setAttribute("aria-pressed", String(state.darkMode));
    btn.title = state.darkMode
      ? "Passer au thème clair (recommandé sur vidéoprojecteur)"
      : "Passer au thème sombre";
    btn.innerHTML = state.darkMode
      ? `<span aria-hidden="true">☀</span><span class="btn-label-desktop">Clair</span>`
      : `<span aria-hidden="true">☾</span><span class="btn-label-desktop">Sombre</span>`;
  }
}

function toggleTheme() {
  state.darkMode = !state.darkMode;
  try {
    localStorage.setItem("sesnum_java_theme", state.darkMode ? "dark" : "light");
  } catch {
    // ignore
  }
  applyThemeUI();
}

function applyPresentationUI() {
  document.documentElement.classList.toggle("presentation-mode", state.presentationMode);
  const btn = document.getElementById("btn-presentation-mode");
  if (btn) {
    btn.classList.toggle("active", state.presentationMode);
    btn.setAttribute("aria-pressed", String(state.presentationMode));
  }
}

function togglePresentationMode() {
  state.presentationMode = !state.presentationMode;
  if (state.presentationMode) {
    state.openDisclosures = {};
    state.answers = {};
    state.moduleFilter = "";
  } else {
    state.answers = loadSavedAnswers();
  }
  applyPresentationUI();
  renderSection({ scrollTop: false });
}

/* --------------------------------------------------------------------------
   RENDER PIPELINE (Full Section vs Surgical Updates)
   -------------------------------------------------------------------------- */
function updateNavbarActiveTab() {
  document.querySelectorAll("[data-section-tab]").forEach((btn) => {
    const isActive = btn.getAttribute("data-section-tab") === state.section;
    btn.classList.toggle("active", isActive);
    if (isActive) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });
}

function updateDocumentTitle() {
  const titles = {
    cours: "Lasse9 dyal POO — Cours Interactif Java & UML",
    "atelier-xo": "Lasse9 dyal POO — Projet Jeu XO (Morpion)",
    quiz: "Lasse9 dyal POO — Quiz Java & UML",
    cheatsheet: "Lasse9 dyal POO — Cheatsheet PDF"
  };
  document.title = titles[state.section] || "Lasse9 dyal POO — Java, POO & UML (SESNum)";
}

function renderSection({ scrollTop = false } = {}) {
  resetCodeRegistry();
  updateNavbarActiveTab();
  updateDocumentTitle();
  syncHash();

  const container = document.getElementById("app-main");
  if (!container) return;

  if (state.section === "cours") {
    container.innerHTML = renderCourseView(state);
  } else if (state.section === "atelier-xo") {
    container.innerHTML = renderWorkshopView(state);
  } else if (state.section === "quiz") {
    container.innerHTML = renderQuizzesView(state);
  } else if (state.section === "cheatsheet") {
    container.innerHTML = renderCheatsheetView();
  }

  if (scrollTop) {
    window.scrollTo(0, 0);
  }
}

/**
 * Surgical swap of Course main column only: preserves sidebar scroll & filter input!
 */
function navigateCourseModule(moduleId) {
  if (!COURSE_MODULES.some((m) => m.id === moduleId)) return;
  state.activeModuleId = moduleId;
  syncHash();

  const contentCol = document.getElementById("course-content-col");
  if (!contentCol) {
    renderSection({ scrollTop: true });
    return;
  }

  document.querySelectorAll("[data-nav-module]").forEach((btn) => {
    if (btn.classList.contains("sidebar-item")) {
      btn.classList.toggle("active", btn.getAttribute("data-nav-module") === moduleId);
    }
  });

  contentCol.innerHTML = renderCourseMainColumn(state);
  window.scrollTo(0, 0);
}

/**
 * Surgical swap of XO Workshop main column only: preserves sidebar scroll!
 */
function navigateWorkshopStep(stepId) {
  if (!XO_STEPS.some((s) => s.id === stepId)) return;
  state.activeStepId = stepId;
  syncHash();

  const contentCol = document.getElementById("workshop-content-col");
  if (!contentCol) {
    renderSection({ scrollTop: true });
    return;
  }

  document.querySelectorAll("[data-nav-step]").forEach((btn) => {
    if (btn.classList.contains("sidebar-item")) {
      btn.classList.toggle("active", btn.getAttribute("data-nav-step") === stepId);
    }
  });

  contentCol.innerHTML = renderWorkshopMainColumn(state);
  window.scrollTo(0, 0);
}

/**
 * Surgical single-question card update (< 0.5ms, zero page rebuild or flicker)
 */
function updateSingleQuestionDOM(qId) {
  const desc = QUESTION_INDEX.get(qId);
  if (!desc) return;

  const cardEl = document.getElementById(`card-${qId}`);
  if (cardEl) {
    cardEl.outerHTML = renderQuestionCard({
      qId: desc.qId,
      badge: desc.badge,
      question: desc.question,
      code: desc.code,
      options: desc.options,
      correctIndex: desc.correctIndex,
      explanation: desc.explanation,
      selectedIndex: state.answers[qId]
    });
  }

  // Update Course sidebar checkmark & progress bar if it's a course mini-check
  if (desc.moduleId) {
    const dotEl = document.getElementById(`done-dot-${desc.moduleId}`);
    if (dotEl) {
      const solved =
        typeof state.answers[qId] === "number" && state.answers[qId] === desc.correctIndex;
      dotEl.textContent = solved ? "✓" : "";
    }
    const progEl = document.getElementById("course-sidebar-progress");
    if (progEl) {
      progEl.innerHTML = renderCourseProgressHtml(state.answers);
    }
  }

  // Update Quiz score bar & deck badge if it's a quiz question
  if (desc.deckId) {
    const deck = QUIZ_DECKS.find((d) => d.id === desc.deckId);
    if (deck) {
      const metaEl = document.getElementById(`deck-meta-${deck.id}`);
      if (metaEl) {
        metaEl.textContent = renderDeckCardMetaText(deck, state.answers);
      }
      if (state.activeDeckId === deck.id) {
        const barEl = document.getElementById("active-quiz-score-bar");
        if (barEl) {
          barEl.innerHTML = renderQuizScoreBarHtml(deck, state.answers);
        }
      }
    }
  }
}

/* --------------------------------------------------------------------------
   SURGICAL XO SIMULATOR UPDATE
   -------------------------------------------------------------------------- */
function refreshXoSimulatorDOM() {
  const simEl = document.getElementById("xo-simulator-section");
  if (simEl) {
    simEl.outerHTML = renderXoLiveSimulator(state.xoSim);
  }
}

function handleXoCellClick(idx) {
  const sim = state.xoSim;
  if (sim.board[idx] || sim.winner || sim.draw) return;

  const sym = sim.turn;
  sim.board[idx] = sym;
  const r = Math.floor(idx / 3);
  const c = idx % 3;
  sim.lastCall = `board.placeMove(${r}, ${c}, '${sym}') → true`;

  for (const line of WIN_LINES) {
    const [a, b, d] = line;
    if (sim.board[a] === sym && sim.board[b] === sym && sim.board[d] === sym) {
      sim.winner = sym;
      sim.winLine = line;
      refreshXoSimulatorDOM();
      return;
    }
  }

  if (sim.board.every((cell) => cell !== null)) {
    sim.draw = true;
  } else {
    sim.turn = sym === "X" ? "O" : "X";
  }

  refreshXoSimulatorDOM();
}

/* --------------------------------------------------------------------------
   CLIPBOARD COPY WITH FALLBACK
   -------------------------------------------------------------------------- */
async function handleCopyCode(btn) {
  const id = btn.getAttribute("data-copy-id");
  const raw = window.__CODE_SNIPPETS__ && window.__CODE_SNIPPETS__[id];
  if (!raw) return;

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(raw);
    } else {
      const ta = document.createElement("textarea");
      ta.value = raw;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    btn.textContent = "Copié ✓";
    setTimeout(() => {
      btn.textContent = "Copier";
    }, 1300);
  } catch {
    btn.textContent = "Erreur";
  }
}

/* --------------------------------------------------------------------------
   EVENT DELEGATION
   -------------------------------------------------------------------------- */
function bindEvents() {
  document.addEventListener("click", (e) => {
    const target = e.target;
    if (!(target instanceof Element)) return;

    // 1. Primary 4-section nav tabs
    const secTab = target.closest("[data-section-tab]");
    if (secTab) {
      const nextSec = secTab.getAttribute("data-section-tab");
      if (VALID_SECTIONS.has(nextSec) && nextSec !== state.section) {
        state.section = nextSec;
        renderSection({ scrollTop: true });
      }
      return;
    }

    // 2. Cross-section CTA buttons
    const navSecBtn = target.closest("[data-nav-section]");
    if (navSecBtn) {
      const nextSec = navSecBtn.getAttribute("data-nav-section");
      if (VALID_SECTIONS.has(nextSec)) {
        state.section = nextSec;
        renderSection({ scrollTop: true });
      }
      return;
    }

    // 3. Brand link -> Cours
    if (target.closest("#brand-home")) {
      e.preventDefault();
      if (state.section !== "cours") {
        state.section = "cours";
        renderSection({ scrollTop: true });
      } else {
        window.scrollTo(0, 0);
      }
      return;
    }

    // 4. Theme & Mode Présentation toggles
    if (target.closest("#btn-theme-toggle")) {
      toggleTheme();
      return;
    }
    if (target.closest("#btn-presentation-mode") || target.closest("#btn-exit-presentation")) {
      togglePresentationMode();
      return;
    }

    // 5. Course module navigation (surgical swap)
    const modBtn = target.closest("[data-nav-module]");
    if (modBtn) {
      navigateCourseModule(modBtn.getAttribute("data-nav-module"));
      return;
    }

    // 6. XO Workshop step navigation (surgical swap)
    const stepBtn = target.closest("[data-nav-step]");
    if (stepBtn) {
      navigateWorkshopStep(stepBtn.getAttribute("data-nav-step"));
      return;
    }

    // 7. Zero-lag disclosure toggle (direct class toggle, 0ms!)
    const discBtn = target.closest("[data-toggle-disclosure]");
    if (discBtn) {
      const key = discBtn.getAttribute("data-toggle-disclosure");
      const nextOpen = !state.openDisclosures[key];
      state.openDisclosures[key] = nextOpen;
      const box = document.getElementById(`disclosure-${key}`);
      if (box) {
        box.classList.toggle("open", nextOpen);
        discBtn.setAttribute("aria-expanded", String(nextOpen));
      }
      // Sync "Tout déplier / Tout replier" label if inside XO workshop
      const allBtn = document.getElementById("btn-toggle-all-solutions");
      if (allBtn && state.section === "atelier-xo") {
        const step = XO_STEPS.find((s) => s.id === state.activeStepId);
        if (step) {
          const allNowOpen = step.files.every((f) => Boolean(state.openDisclosures[`sol-${step.id}-${f.filename}`]));
          allBtn.textContent = allNowOpen ? "Tout replier" : "Tout déplier";
        }
      }
      return;
    }

    // 8. Zero-lag expand/collapse all solutions in current XO step
    const allSolBtn = target.closest("[data-toggle-step-solutions]");
    if (allSolBtn) {
      const stepId = allSolBtn.getAttribute("data-toggle-step-solutions");
      const step = XO_STEPS.find((s) => s.id === stepId);
      if (step) {
        const keys = step.files.map((f) => `sol-${step.id}-${f.filename}`);
        const shouldOpen = !keys.every((k) => Boolean(state.openDisclosures[k]));
        keys.forEach((k) => {
          state.openDisclosures[k] = shouldOpen;
          const box = document.getElementById(`disclosure-${k}`);
          if (box) {
            box.classList.toggle("open", shouldOpen);
            const trig = box.querySelector("[data-toggle-disclosure]");
            if (trig) trig.setAttribute("aria-expanded", String(shouldOpen));
          }
        });
        allSolBtn.textContent = shouldOpen ? "Tout replier" : "Tout déplier";
      }
      return;
    }

    // 9. Quiz deck selection
    const deckBtn = target.closest("[data-nav-deck]");
    if (deckBtn) {
      const nextDeck = deckBtn.getAttribute("data-nav-deck");
      if (nextDeck !== state.activeDeckId) {
        state.activeDeckId = nextDeck;
        renderSection({ scrollTop: false });
      }
      return;
    }

    // 10. Reset quiz deck
    const resetBtn = target.closest("[data-reset-deck]");
    if (resetBtn) {
      const deckId = resetBtn.getAttribute("data-reset-deck");
      const deck = QUIZ_DECKS.find((d) => d.id === deckId);
      if (deck) {
        deck.questions.forEach((q) => {
          delete state.answers[q.id];
        });
        if (!state.presentationMode) saveAnswers();
        renderSection({ scrollTop: false });
      }
      return;
    }

    // 11. Single question retry button (surgical update)
    const retryBtn = target.closest("[data-retry-question]");
    if (retryBtn) {
      const qId = retryBtn.getAttribute("data-retry-question");
      delete state.answers[qId];
      if (!state.presentationMode) saveAnswers();
      updateSingleQuestionDOM(qId);
      return;
    }

    // 12. Answer selection (surgical single-card update)
    const optBtn = target.closest("[data-question-id]");
    if (optBtn) {
      const qId = optBtn.getAttribute("data-question-id");
      const idx = Number(optBtn.getAttribute("data-option-index"));
      state.answers[qId] = idx;
      if (!state.presentationMode) saveAnswers();
      updateSingleQuestionDOM(qId);
      return;
    }

    // 13. Copy code button
    const copyBtn = target.closest("[data-copy-id]");
    if (copyBtn) {
      handleCopyCode(copyBtn);
      return;
    }

    // 14. XO simulator cells & reset (surgical update)
    const xoCell = target.closest("[data-xo-cell]");
    if (xoCell) {
      handleXoCellClick(Number(xoCell.getAttribute("data-xo-cell")));
      return;
    }
    if (target.closest("#btn-xo-reset")) {
      state.xoSim = createInitialXoSim();
      refreshXoSimulatorDOM();
      return;
    }

    // 15. Interactive Stack vs Heap stepper (surgical <0.2ms update)
    const shBtn = target.closest("[data-sh-step]");
    if (shBtn && !shBtn.hasAttribute("disabled")) {
      state.shStepIndex = Number(shBtn.getAttribute("data-sh-step"));
      const el = document.getElementById("stack-heap-stepper");
      if (el) el.outerHTML = renderStackHeapStepper(state.shStepIndex);
      return;
    }

    // 16. Interactive UML -> Java trainer scenario tabs (surgical <0.2ms update)
    const umlBtn = target.closest("[data-uml-case]");
    if (umlBtn) {
      state.umlCaseId = umlBtn.getAttribute("data-uml-case");
      const el = document.getElementById("uml-trainer-widget");
      if (el) el.outerHTML = renderUmlTrainer(state);
      return;
    }

    // 17. Print / Export PDF Cheatsheet
    if (target.closest("#btn-print-cheatsheet")) {
      window.print();
    }
  });

  // Zero-lag instant sidebar filter
  document.addEventListener("input", (e) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.id !== "course-filter-input") return;

    state.moduleFilter = target.value;
    const q = target.value.trim().toLowerCase();
    document.querySelectorAll("#course-workspace .sidebar-item[data-search-text]").forEach((btn) => {
      const hay = btn.getAttribute("data-search-text") || "";
      btn.classList.toggle("hidden-by-filter", Boolean(q) && !hay.includes(q));
    });
  });

  // Keyboard navigation (← / → for live classroom projection)
  document.addEventListener("keydown", (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;

    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const delta = e.key === "ArrowRight" ? 1 : -1;
      if (state.section === "cours") {
        const idx = COURSE_MODULES.findIndex((m) => m.id === state.activeModuleId);
        const next = COURSE_MODULES[idx + delta];
        if (next) navigateCourseModule(next.id);
      } else if (state.section === "atelier-xo") {
        const idx = XO_STEPS.findIndex((s) => s.id === state.activeStepId);
        const next = XO_STEPS[idx + delta];
        if (next) navigateWorkshopStep(next.id);
      }
    }
  });

  window.addEventListener("hashchange", () => {
    const prevSec = state.section;
    const prevMod = state.activeModuleId;
    const prevStep = state.activeStepId;
    parseHash();
    if (state.section === prevSec) {
      if (state.section === "cours" && state.activeModuleId !== prevMod) {
        navigateCourseModule(state.activeModuleId);
        return;
      }
      if (state.section === "atelier-xo" && state.activeStepId !== prevStep) {
        navigateWorkshopStep(state.activeStepId);
        return;
      }
    }
    renderSection({ scrollTop: false });
  });
}

function init() {
  parseHash();
  applyThemeUI();
  applyPresentationUI();
  bindEvents();
  renderSection({ scrollTop: false });
}

init();
