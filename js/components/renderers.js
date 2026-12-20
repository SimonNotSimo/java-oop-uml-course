/* ==========================================================================
   VIEW RENDERERS — Granular & Full Section Templates for Zero-Lag DOM Updates
   ========================================================================== */

import { COURSE_GROUPS, COURSE_MODULES } from "../data/courseModules.js";
import { XO_WORKSHOP_META, XO_STEPS } from "../data/xoWorkshop.js";
import { QUIZ_DECKS } from "../data/quizzes.js";
import { CHEATSHEET_SECTIONS } from "../data/cheatsheet.js";
import {
  DIAGRAMS,
  STACK_HEAP_CODE_LINES,
  STACK_HEAP_STEPS,
  UML_TRANSLATION_CASES
} from "./diagrams.js";
import { escapeHtml, renderCodeWindow } from "./highlighter.js";

const LETTERS = ["A", "B", "C", "D", "E"];

const CHEVRON_SVG = `<svg class="disclosure-chevron" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function renderStackHeapStepper(stepIdx = 0) {
  const safeIdx = Math.max(0, Math.min(STACK_HEAP_STEPS.length - 1, stepIdx));
  const step = STACK_HEAP_STEPS[safeIdx];

  const pillsHtml = STACK_HEAP_STEPS.map(
    (s, i) => `
      <button
        type="button"
        class="stepper-pill ${i === safeIdx ? "active" : ""}"
        data-sh-step="${i}"
      >${escapeHtml(s.label)}</button>
    `
  ).join("");

  const traceHtml = STACK_HEAP_CODE_LINES.map((line, i) => {
    let cls = "";
    if (i === step.activeLine || (safeIdx === 0 && i === 0)) cls = "current";
    else if (i < step.activeLine) cls = "executed";
    return `<div class="trace-line ${cls}">${escapeHtml(line)}</div>`;
  }).join("");

  return `
    <section class="surface-card" id="stack-heap-stepper">
      <div class="section-heading-row">
        <h2 style="margin:0;">Simulateur Mémoire Pas-à-Pas : Pile (Stack) vs Tas (Heap)</h2>
        <div style="display:flex;gap:0.4rem;">
          <button
            type="button"
            class="btn-secondary"
            style="padding:0.32rem 0.7rem;font-size:0.8rem;"
            data-sh-step="${safeIdx - 1}"
            ${safeIdx === 0 ? "disabled" : ""}
          >← Préc.</button>
          <button
            type="button"
            class="btn-primary"
            style="padding:0.32rem 0.7rem;font-size:0.8rem;"
            data-sh-step="${safeIdx + 1}"
            ${safeIdx === STACK_HEAP_STEPS.length - 1 ? "disabled" : ""}
          >Suiv. →</button>
        </div>
      </div>

      <div class="stepper-bar">
        <div class="stepper-pills">${pillsHtml}</div>
      </div>

      <div class="stepper-trace-list" aria-label="Trace d'exécution Java">
        ${traceHtml}
      </div>

      <div class="diagram-frame">
        ${step.svg}
      </div>

      <div class="stepper-explain" role="status">
        <strong>Étape ${safeIdx + 1} / ${STACK_HEAP_STEPS.length} :</strong> ${escapeHtml(step.explanation)}
      </div>
    </section>
  `;
}

export function renderUmlTrainer(state) {
  const activeCase =
    UML_TRANSLATION_CASES.find((c) => c.id === state.umlCaseId) || UML_TRANSLATION_CASES[0];
  const solKey = `uml-sol-${activeCase.id}`;
  const isOpen = Boolean(state.openDisclosures[solKey]);

  const tabsHtml = UML_TRANSLATION_CASES.map(
    (c) => `
      <button
        type="button"
        class="stepper-pill ${c.id === activeCase.id ? "active" : ""}"
        data-uml-case="${c.id}"
      >${escapeHtml(c.tabLabel)}</button>
    `
  ).join("");

  return `
    <section class="surface-card" id="uml-trainer-widget">
      <h2>Atelier Interactif : Traduire un Énoncé / Schéma UML en Squelette Java</h2>
      <div class="stepper-bar">
        <div class="stepper-pills">${tabsHtml}</div>
      </div>
      <p style="font-weight:600;color:var(--text-primary);margin-bottom:0.6rem;">${escapeHtml(activeCase.prompt)}</p>
      <ul style="font-size:0.88rem;margin-bottom:1rem;">
        ${activeCase.checkpoints.map((cp) => `<li>${escapeHtml(cp)}</li>`).join("")}
      </ul>
      <div class="disclosure-box ${isOpen ? "open" : ""}" id="disclosure-${solKey}">
        <button
          type="button"
          class="disclosure-trigger"
          data-toggle-disclosure="${solKey}"
          aria-expanded="${isOpen}"
        >
          <span>Afficher le squelette Java attendu</span>
          <span class="disclosure-meta">
            <span class="disclosure-lines-pill">${activeCase.javaCode.split("\n").length} lignes</span>
            ${CHEVRON_SVG}
          </span>
        </button>
        <div class="disclosure-body" style="padding:0;">
          ${renderCodeWindow(activeCase.javaCode, { filename: "TraductionUML.java" })}
        </div>
      </div>
    </section>
  `;
}

function renderDiagramBlock(diagramId) {
  const diag = DIAGRAMS[diagramId];
  if (!diag) return "";
  return `
    <div class="diagram-frame">
      ${diag.svg}
      <p class="diagram-caption">${escapeHtml(diag.caption)}</p>
    </div>
  `;
}

export function renderQuestionCard({
  qId,
  badge,
  question,
  code,
  options,
  correctIndex,
  explanation,
  selectedIndex
}) {
  const answered = typeof selectedIndex === "number";
  const isCorrect = answered && selectedIndex === correctIndex;

  const optionsHtml = options
    .map((opt, idx) => {
      let stateClass = "";
      if (answered) {
        if (idx === selectedIndex && isCorrect) stateClass = "selected-correct";
        else if (idx === selectedIndex && !isCorrect) stateClass = "selected-wrong";
        else if (idx === correctIndex) stateClass = "reveal-correct";
      }
      return `
        <button
          type="button"
          class="option-btn ${stateClass}"
          data-question-id="${escapeHtml(qId)}"
          data-option-index="${idx}"
          id="opt-${escapeHtml(qId)}-${idx}"
        >
          <span class="option-letter">${LETTERS[idx] || idx + 1}</span>
          <span>${escapeHtml(opt)}</span>
        </button>
      `;
    })
    .join("");

  const feedbackHtml = answered
    ? `
      <div class="feedback-panel ${isCorrect ? "correct" : "wrong"}" role="status">
        <div class="feedback-verdict">
          ${isCorrect ? "✓ Exact !" : `✗ Pas tout à fait — Réponse attendue : ${LETTERS[correctIndex]}`}
        </div>
        <div>${escapeHtml(explanation)}</div>
      </div>
    `
    : "";

  return `
    <article class="minicheck-card" id="card-${escapeHtml(qId)}">
      <div class="minicheck-top-bar">
        ${badge ? `<span class="minicheck-badge">${escapeHtml(badge)}</span>` : "<span></span>"}
        ${answered ? `<button type="button" class="btn-retry-question" data-retry-question="${escapeHtml(qId)}">Réessayer</button>` : ""}
      </div>
      <h3>${escapeHtml(question)}</h3>
      ${code ? `<div style="margin-top:0.8rem;">${renderCodeWindow(code, { filename: "Extrait.java", showCopy: false })}</div>` : ""}
      <div class="options-grid">
        ${optionsHtml}
      </div>
      ${feedbackHtml}
    </article>
  `;
}

/* ==========================================================================
   1. COURS INTERACTIF (Persistent Sidebar + Swappable Content Column)
   ========================================================================== */
export function computeCourseSolvedCount(answers) {
  let solved = 0;
  for (const m of COURSE_MODULES) {
    const key = `mc-${m.id}`;
    if (typeof answers[key] === "number" && answers[key] === m.miniCheck?.correctIndex) {
      solved++;
    }
  }
  return solved;
}

export function renderCourseProgressHtml(answers) {
  const solved = computeCourseSolvedCount(answers);
  const total = COURSE_MODULES.length;
  const pct = Math.round((solved / total) * 100);
  return `
    <div class="sidebar-progress-row">
      <span>Progression Mini-Checks</span>
      <span>${solved} / ${total}</span>
    </div>
    <div class="progress-track" aria-hidden="true">
      <div class="progress-fill" style="width:${pct}%;"></div>
    </div>
  `;
}

export function renderCourseMainColumn(state) {
  const activeIndex = Math.max(
    0,
    COURSE_MODULES.findIndex((m) => m.id === state.activeModuleId)
  );
  const mod = COURSE_MODULES[activeIndex];
  const prevMod = activeIndex > 0 ? COURSE_MODULES[activeIndex - 1] : null;
  const nextMod = activeIndex < COURSE_MODULES.length - 1 ? COURSE_MODULES[activeIndex + 1] : null;

  const comparisonHtml = mod.comparison
    ? `
      <section class="surface-card">
        <h2>${escapeHtml(mod.comparison.title)}</h2>
        <div class="compare-grid">
          <div class="compare-pane before">
            <div class="compare-header">
              <span>✗ ${escapeHtml(mod.comparison.beforeTitle)}</span>
            </div>
            ${renderCodeWindow(mod.comparison.beforeCode, { filename: "Avant.java", showCopy: false })}
            <div class="compare-note">${escapeHtml(mod.comparison.beforeNote)}</div>
          </div>
          <div class="compare-pane after">
            <div class="compare-header">
              <span>✓ ${escapeHtml(mod.comparison.afterTitle)}</span>
            </div>
            ${renderCodeWindow(mod.comparison.afterCode, { filename: "ApresPOO.java", showCopy: true })}
            <div class="compare-note">${escapeHtml(mod.comparison.afterNote)}</div>
          </div>
        </div>
      </section>
    `
    : "";

  const codeExampleHtml = mod.codeExample
    ? `
      <section class="surface-card">
        <h2>Exemple de référence</h2>
        ${renderCodeWindow(mod.codeExample.code, { filename: mod.codeExample.filename })}
      </section>
    `
    : "";

  const diagramHtml =
    mod.diagramId === "stack-heap"
      ? renderStackHeapStepper(state.shStepIndex || 0)
      : mod.diagramId
        ? `
          <section class="surface-card">
            <h2>Représentation visuelle</h2>
            ${renderDiagramBlock(mod.diagramId)}
          </section>
        `
        : "";

  const umlTrainerHtml =
    mod.id === "uml-diagramme-classes" ? renderUmlTrainer(state) : "";

  const wtKey = `wt-${mod.id}`;
  const isWtOpen = Boolean(state.openDisclosures[wtKey]);
  const walkthroughHtml = mod.walkthrough
    ? `
      <div class="disclosure-box ${isWtOpen ? "open" : ""}" id="disclosure-${wtKey}">
        <button
          type="button"
          class="disclosure-trigger"
          data-toggle-disclosure="${wtKey}"
          aria-expanded="${isWtOpen}"
        >
          <span>Explication pas-à-pas : ${escapeHtml(mod.walkthrough.title)}</span>
          <span class="disclosure-meta">
            <span class="disclosure-lines-pill">${mod.walkthrough.steps.length} étapes</span>
            ${CHEVRON_SVG}
          </span>
        </button>
        <div class="disclosure-body">
          ${renderCodeWindow(mod.walkthrough.code, { filename: "Analyse.java" })}
          <ul class="walkthrough-steps" style="margin-top:0.95rem;">
            ${mod.walkthrough.steps
              .map(
                (s) => `
                <li class="walkthrough-step">
                  <span class="walkthrough-badge">${escapeHtml(s.badge)}</span>
                  <span>${s.text}</span>
                </li>
              `
              )
              .join("")}
          </ul>
        </div>
      </div>
    `
    : "";

  const trapHtml = mod.trap
    ? `
      <aside class="callout callout-trap">
        <div class="callout-header">
          <span class="callout-tag">Piège classique</span>
          <span>${escapeHtml(mod.trap.title)}</span>
        </div>
        <div>${mod.trap.bodyHtml}</div>
      </aside>
    `
    : "";

  const mcKey = `mc-${mod.id}`;
  const miniCheckHtml = mod.miniCheck
    ? renderQuestionCard({
        qId: mcKey,
        badge: "Mini-Check · Que va afficher ce code ?",
        question: mod.miniCheck.question,
        code: mod.miniCheck.code,
        options: mod.miniCheck.options,
        correctIndex: mod.miniCheck.correctIndex,
        explanation: mod.miniCheck.explanation,
        selectedIndex: state.answers[mcKey]
      })
    : "";

  return `
    <header class="page-header">
      <div class="page-kicker">Module ${escapeHtml(mod.number)} sur ${COURSE_MODULES.length} · Cours Interactif SESNum</div>
      <h1 class="page-title">${escapeHtml(mod.title)}</h1>
      <p class="page-lead">${escapeHtml(mod.subtitle)}</p>
      <ul class="objectives-compact">
        ${mod.objectives
          .map(
            (obj) => `
            <li class="objective-item">
              <span class="objective-check">✓</span>
              <span>${escapeHtml(obj)}</span>
            </li>
          `
          )
          .join("")}
      </ul>
    </header>

    <div class="block-stack">
      <section class="surface-card">
        <h2>L'essentiel à retenir</h2>
        ${mod.summaryHtml}
      </section>

      ${comparisonHtml}
      ${codeExampleHtml}
      ${diagramHtml}
      ${walkthroughHtml}
      ${umlTrainerHtml}
      ${trapHtml}
      ${miniCheckHtml}
    </div>

    <nav class="module-pager" aria-label="Navigation entre modules">
      ${
        prevMod
          ? `<button type="button" class="btn-secondary" data-nav-module="${prevMod.id}" id="btn-prev-module">← ${escapeHtml(prevMod.number)}. ${escapeHtml(prevMod.title.replace(/^Pilier \d — /, ""))}</button>`
          : `<span></span>`
      }
      ${
        nextMod
          ? `<button type="button" class="btn-primary" data-nav-module="${nextMod.id}" id="btn-next-module">${escapeHtml(nextMod.number)}. ${escapeHtml(nextMod.title.replace(/^Pilier \d — /, ""))} →</button>`
          : `<button type="button" class="btn-primary" data-nav-section="atelier-xo" id="btn-goto-workshop">Passer au Projet Jeu XO →</button>`
      }
    </nav>
  `;
}

export function renderCourseView(state) {
  const activeModId = state.activeModuleId;
  const filterQuery = (state.moduleFilter || "").trim().toLowerCase();

  const groupsHtml = COURSE_GROUPS.map((grp) => {
    const items = COURSE_MODULES.filter((m) => m.group === grp.id)
      .map((m) => {
        const isActive = m.id === activeModId;
        const checkKey = `mc-${m.id}`;
        const isSolved =
          typeof state.answers[checkKey] === "number" &&
          state.answers[checkKey] === m.miniCheck?.correctIndex;
        const haystack = `${m.number} ${m.title} ${m.keywords || ""}`.toLowerCase();
        const hiddenCls = filterQuery && !haystack.includes(filterQuery) ? "hidden-by-filter" : "";

        return `
          <button
            type="button"
            class="sidebar-item ${isActive ? "active" : ""} ${hiddenCls}"
            data-nav-module="${m.id}"
            data-search-text="${escapeHtml(haystack)}"
            id="sidebar-mod-${m.id}"
          >
            <span class="sidebar-step-index">${escapeHtml(m.number)}</span>
            <span class="sidebar-item-label">${escapeHtml(m.title.replace(/^Pilier \d — /, ""))}</span>
            <span class="sidebar-done-dot" id="done-dot-${m.id}" title="Mini-check validé">${isSolved ? "✓" : ""}</span>
          </button>
        `;
      })
      .join("");

    return `
      <div class="sidebar-group">
        <div class="sidebar-group-label">${escapeHtml(grp.label)}</div>
        ${items}
      </div>
    `;
  }).join("");

  return `
    <div class="workspace-grid" id="course-workspace">
      <aside class="sidebar-nav" aria-label="Sommaire des modules du cours">
        <div class="sidebar-progress-box hide-in-presentation" id="course-sidebar-progress">
          ${renderCourseProgressHtml(state.answers)}
        </div>
        <div class="sidebar-filter-wrap hide-in-presentation">
          <input
            type="search"
            class="sidebar-filter-input"
            id="course-filter-input"
            placeholder="Filtrer (ex: super, enum, UML)..."
            value="${escapeHtml(state.moduleFilter || "")}"
            aria-label="Filtrer les modules du cours"
          />
        </div>
        ${groupsHtml}
      </aside>

      <div class="content-column" id="course-content-col">
        ${renderCourseMainColumn(state)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   2. PROJET PRATIQUE : JEU XO (MORPION) EN TERMINAL (Player, Board, Game)
   ========================================================================== */
export function renderXoLiveSimulator(sim) {
  const moveCount = sim.board.filter((v) => v !== null).length;
  const cellsHtml = sim.board
    .map((val, idx) => {
      const cls = val === "X" ? "cell-x" : val === "O" ? "cell-o" : "";
      const winCls = sim.winLine && sim.winLine.includes(idx) ? "cell-win" : "";
      const row = Math.floor(idx / 3);
      const col = idx % 3;
      return `
        <button
          type="button"
          class="xo-cell ${cls} ${winCls}"
          data-xo-cell="${idx}"
          id="xo-sim-cell-${idx}"
          ${val || sim.winner || sim.draw ? "disabled" : ""}
          aria-label="Case (${row}, ${col}) : ${val || "-"}"
          title="grid[${row}][${col}]"
        >${val || "-"}</button>
      `;
    })
    .join("");

  let statusText = `Tour de ${sim.turn === "X" ? "Player 1 ('X')" : "Player 2 ('O')"} — moveCount = ${moveCount} / 9`;
  if (sim.winner) {
    statusText = `🎉 ${sim.winner === "X" ? "Player 1" : "Player 2"} wins! Alignement détecté par board.checkWin('${sim.winner}').`;
  } else if (sim.draw) {
    statusText = `🤝 It's a draw! board.isFull() → (moveCount == 9) vaut true.`;
  }

  return `
    <section class="surface-card" id="xo-simulator-section">
      <h2>Simulateur interactif de la classe Board (indices 0 à 2)</h2>
      <div class="xo-sim-wrap">
        <div class="xo-board-grid" role="group" aria-label="Grille Board 3x3 indices 0 à 2">
          ${cellsHtml}
        </div>
        <div style="flex:1;min-width:240px;">
          <p style="font-weight:600;color:var(--text-primary);margin-bottom:0.45rem;">${escapeHtml(statusText)}</p>
          <p style="font-size:0.87rem;margin-bottom:0.85rem;">Dernier appel : <code>${escapeHtml(sim.lastCall)}</code></p>
          <button type="button" class="btn-secondary" id="btn-xo-reset">board.initializeBoard()</button>
        </div>
      </div>
    </section>
  `;
}

export function renderWorkshopMainColumn(state) {
  const activeIdx = Math.max(
    0,
    XO_STEPS.findIndex((s) => s.id === state.activeStepId)
  );
  const step = XO_STEPS[activeIdx];
  const prevStep = activeIdx > 0 ? XO_STEPS[activeIdx - 1] : null;
  const nextStep = activeIdx < XO_STEPS.length - 1 ? XO_STEPS[activeIdx + 1] : null;

  const allSolutionKeys = step.files.map((f) => `sol-${step.id}-${f.filename}`);
  const allOpen = allSolutionKeys.every((k) => Boolean(state.openDisclosures[k]));

  const solutionsHtml = step.files
    .map((f) => {
      const key = `sol-${step.id}-${f.filename}`;
      const isOpen = Boolean(state.openDisclosures[key]);
      const badgeLabel = f.status === "new" ? "nouveau" : "modifié";
      const badgeHtml = `<span class="file-badge ${f.status}">${badgeLabel}</span>`;
      const lineCount = f.code.split("\n").length;

      return `
        <div class="disclosure-box ${isOpen ? "open" : ""}" id="disclosure-${escapeHtml(key)}" data-step-solution="${escapeHtml(step.id)}">
          <button
            type="button"
            class="disclosure-trigger"
            data-toggle-disclosure="${escapeHtml(key)}"
            aria-expanded="${isOpen}"
          >
            <span>Voir la solution : <code>${escapeHtml(f.filename)}</code> ${badgeHtml}</span>
            <span class="disclosure-meta">
              <span class="disclosure-lines-pill">${lineCount} lignes</span>
              ${CHEVRON_SVG}
            </span>
          </button>
          <div class="disclosure-body" style="padding:0;">
            ${renderCodeWindow(f.code, { filename: f.filename })}
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <header class="page-header">
      <div class="page-kicker">${escapeHtml(step.number)} sur ${XO_STEPS.length} · Atelier POO Console (2 Joueurs Humains)</div>
      <h1 class="page-title">${escapeHtml(step.title)}</h1>
      <p class="page-lead">${escapeHtml(step.goal)}</p>
      <div style="display:flex;flex-wrap:wrap;gap:0.42rem;margin-top:0.85rem;">
        ${step.concepts
          .map(
            (c) =>
              `<span style="font-size:0.77rem;font-weight:600;padding:0.2rem 0.58rem;border-radius:6px;background:var(--bg-subtle);border:1px solid var(--border-subtle);color:var(--text-secondary);">${escapeHtml(c)}</span>`
          )
          .join("")}
      </div>
    </header>

    <div class="block-stack">
      <section class="surface-card">
        <h2>Contexte &amp; Conception</h2>
        ${step.introHtml}
      </section>

      ${
        step.showDiagram
          ? `
            <section class="surface-card">
              <h2>Diagramme de classes UML cible</h2>
              ${renderDiagramBlock(XO_WORKSHOP_META.diagramId)}
            </section>
          `
          : ""
      }

      <section class="surface-card">
        <h2>Cahier des charges — À coder vous-même</h2>
        <ol style="margin-bottom:0;">
          ${step.tasks.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ol>
      </section>

      <aside class="callout callout-tip">
        <div class="callout-header">
          <span class="callout-tag">Conseil POO</span>
          <span>Bonne pratique d'architecture</span>
        </div>
        <p>${escapeHtml(step.tip)}</p>
      </aside>

      ${step.showSimulator ? renderXoLiveSimulator(state.xoSim) : ""}

      <section class="surface-card">
        <h2>Trace d'exécution attendue dans le terminal</h2>
        <pre class="terminal-preview">${escapeHtml(step.terminalOutput)}</pre>
      </section>

      <section class="block-stack" style="gap:0.8rem;">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;">
          <h2 style="margin:0;font-size:1.12rem;">Correction Java (repliée par défaut)</h2>
          <button
            type="button"
            class="btn-secondary"
            style="padding:0.4rem 0.82rem;font-size:0.81rem;"
            data-toggle-step-solutions="${step.id}"
            id="btn-toggle-all-solutions"
          >
            ${allOpen ? "Tout replier" : "Tout déplier"}
          </button>
        </div>
        ${solutionsHtml}
      </section>

      ${
        step.critiqueHtml
          ? `
            <aside class="callout callout-info">
              <div class="callout-header">
                <span class="callout-tag">Pour aller plus loin</span>
                <span>Connexion avec les autres modules du cours</span>
              </div>
              <div>${step.critiqueHtml}</div>
            </aside>
          `
          : ""
      }
    </div>

    <nav class="module-pager" aria-label="Navigation entre les étapes du projet">
      ${
        prevStep
          ? `<button type="button" class="btn-secondary" data-nav-step="${prevStep.id}">← ${escapeHtml(prevStep.number)} : ${escapeHtml(prevStep.shortTitle)}</button>`
          : `<span></span>`
      }
      ${
        nextStep
          ? `<button type="button" class="btn-primary" data-nav-step="${nextStep.id}">${escapeHtml(nextStep.number)} : ${escapeHtml(nextStep.shortTitle)} →</button>`
          : `<button type="button" class="btn-primary" data-nav-section="quiz">Tester vos acquis aux Quiz →</button>`
      }
    </nav>
  `;
}

export function renderWorkshopView(state) {
  const sidebarHtml = `
    <div class="sidebar-group">
      <div class="sidebar-group-label">Atelier Guidé XO (4 Étapes)</div>
      ${XO_STEPS.map((s, idx) => {
        const isActive = s.id === state.activeStepId;
        return `
          <button
            type="button"
            class="sidebar-item ${isActive ? "active" : ""}"
            data-nav-step="${s.id}"
            id="sidebar-step-${s.id}"
          >
            <span class="sidebar-step-index">0${idx + 1}</span>
            <span>${escapeHtml(s.shortTitle)}</span>
          </button>
        `;
      }).join("")}
    </div>
    <div class="sidebar-group hide-in-presentation">
      <div class="sidebar-group-label">Archive Java Complète</div>
      <a href="${XO_WORKSHOP_META.zipUrl}" download class="btn-secondary" style="width:100%;justify-content:center;text-decoration:none;font-size:0.83rem;">
        Télécharger XO.zip
      </a>
    </div>
  `;

  return `
    <div class="workspace-grid" id="workshop-workspace">
      <aside class="sidebar-nav" aria-label="Étapes du projet Jeu XO">
        ${sidebarHtml}
      </aside>

      <div class="content-column" id="workshop-content-col">
        ${renderWorkshopMainColumn(state)}
      </div>
    </div>
  `;
}

/* ==========================================================================
   3. QUIZ MULTIPLES (Surgical Question Card & Score Bar Updates)
   ========================================================================== */
export function computeDeckStats(deck, answers) {
  let answeredCount = 0;
  let correctCount = 0;
  for (const q of deck.questions) {
    const sel = answers[q.id];
    if (typeof sel === "number") {
      answeredCount++;
      if (sel === q.correctIndex) correctCount++;
    }
  }
  return {
    answeredCount,
    correctCount,
    total: deck.questions.length,
    pct: deck.questions.length > 0 ? Math.round((answeredCount / deck.questions.length) * 100) : 0
  };
}

export function renderDeckCardMetaText(deck, answers) {
  const { answeredCount, correctCount, total } = computeDeckStats(deck, answers);
  return answeredCount === 0
    ? deck.shortMeta
    : `Score : ${correctCount} / ${total} (${answeredCount} rép.)`;
}

export function renderQuizScoreBarHtml(activeDeck, answers) {
  const { correctCount, total, pct } = computeDeckStats(activeDeck, answers);
  return `
    <div>
      <strong style="font-size:0.98rem;">${escapeHtml(activeDeck.title)}</strong>
      <div style="font-size:0.84rem;color:var(--text-secondary);">${escapeHtml(activeDeck.description)}</div>
    </div>
    <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
      <div style="text-align:right;min-width:150px;">
        <div style="font-size:0.85rem;font-weight:700;margin-bottom:0.25rem;">Score : ${correctCount} / ${total}</div>
        <div class="progress-track" aria-hidden="true">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
      </div>
      <button type="button" class="btn-secondary" style="padding:0.42rem 0.82rem;font-size:0.81rem;" data-reset-deck="${activeDeck.id}" id="btn-reset-quiz">
        Réinitialiser ce quiz
      </button>
    </div>
  `;
}

export function renderQuizzesView(state) {
  const activeDeck =
    QUIZ_DECKS.find((d) => d.id === state.activeDeckId) || QUIZ_DECKS[0];
  const totalQuestionsAll = QUIZ_DECKS.reduce((acc, d) => acc + d.questions.length, 0);

  const deckCardsHtml = QUIZ_DECKS.map((deck) => {
    const isActive = deck.id === activeDeck.id;
    const statusMeta = renderDeckCardMetaText(deck, state.answers);

    return `
      <button
        type="button"
        class="quiz-deck-card ${isActive ? "active" : ""}"
        data-nav-deck="${deck.id}"
        id="deck-btn-${deck.id}"
      >
        <div class="quiz-deck-title">${escapeHtml(deck.title)}</div>
        <div class="quiz-deck-meta" id="deck-meta-${deck.id}">${escapeHtml(statusMeta)}</div>
      </button>
    `;
  }).join("");

  const totalQ = activeDeck.questions.length;
  const questionsHtml = activeDeck.questions
    .map((q, i) =>
      renderQuestionCard({
        qId: q.id,
        badge: `Question ${i + 1} sur ${totalQ}`,
        question: q.question,
        code: q.code,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        selectedIndex: state.answers[q.id]
      })
    )
    .join("");

  return `
    <div class="content-column-wide" style="max-width:1280px;margin:0 auto;">
      <header class="page-header">
        <div class="page-kicker">Entraînement &amp; Auto-évaluation · ${totalQuestionsAll} Questions</div>
        <h1 class="page-title">Quiz Thématiques &amp; Examen Blanc Java POO / UML</h1>
        <p class="page-lead">Sélectionnez une série ciblée ou lancez l'examen blanc mixte. Chaque réponse affiche instantanément une explication détaillée.</p>
      </header>

      <div class="quiz-deck-bar" role="tablist" aria-label="Choix du thème de quiz">
        ${deckCardsHtml}
      </div>

      <div class="quiz-score-bar" id="active-quiz-score-bar">
        ${renderQuizScoreBarHtml(activeDeck, state.answers)}
      </div>

      <div class="block-stack">
        ${questionsHtml}
      </div>
    </div>
  `;
}

/* ==========================================================================
   4. CHEATSHEET IMPRIMABLE (A4 / PDF)
   ========================================================================== */
export function renderCheatsheetView() {
  const cardsHtml = CHEATSHEET_SECTIONS.map((sec) => {
    const codeHtml = sec.code
      ? renderCodeWindow(sec.code, { filename: "Référence Java", showCopy: true })
      : "";

    const tableHtml = sec.table
      ? `
        <div style="overflow-x:auto;">
          <table class="cs-table">
            <thead>
              <tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${sec.table.rows
                .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
                .join("")}
            </tbody>
          </table>
        </div>
      `
      : "";

    return `
      <section class="cs-card ${sec.spanFull ? "span-full" : ""}" id="${escapeHtml(sec.id)}">
        <h2>${escapeHtml(sec.title)}</h2>
        ${codeHtml}
        ${tableHtml}
        ${sec.notesHtml || ""}
      </section>
    `;
  }).join("");

  return `
    <div class="content-column-wide">
      <div class="print-only-header">
        <h1>Lasse9 dyal POO — Fiche Mémo Java &amp; UML (SESNum / INPT)</h1>
        <span>Référence rapide : Syntaxe, Mémoire, 4 Piliers, Exceptions, Collections &amp; Diagrammes de classes</span>
      </div>

      <div class="cheatsheet-toolbar">
        <div style="max-width:68ch;">
          <div class="page-kicker">Synthèse Haute Densité · Format A4</div>
          <h1 class="page-title" style="margin-bottom:0.25rem;">Cheatsheet Java POO &amp; UML</h1>
          <p style="margin:0;font-size:0.94rem;">Toute la syntaxe, les contrats Java (<code>equals</code>/<code>hashCode</code>, <code>Comparable</code>, <code>enum</code>) et la traduction UML réunis sur une fiche prête à imprimer en couleurs claires.</p>
        </div>
        <button type="button" class="btn-primary" id="btn-print-cheatsheet">
          Imprimer / Exporter en PDF
        </button>
      </div>

      <div class="cheatsheet-grid">
        ${cardsHtml}
      </div>
    </div>
  `;
}
