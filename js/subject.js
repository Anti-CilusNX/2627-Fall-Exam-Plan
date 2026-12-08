// Subject Revision Workspace Logic
(function () {
  const {
    loadState,
    saveState,
    initTheme,
    getDaysUntil,
    formatExamDate,
    getCountdownBadge,
    getSubjectProgress,
    escapeHtml
  } = window.RevisionApp;

  const subjects = window.SUBJECTS || [];
  const config = window.EXAM_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const subjectId = params.get("id") || (subjects[0] && subjects[0].id);
  const subject = subjects.find(s => s.id === subjectId);

  let activeTab = "slides"; // "slides" | "summary" | "notes" | "formulas" | "paper" | "exercises"
  let selectedSlideId = null;
  let slideCategory = "All";
  let slideQuery = "";
  let notesQuery = "";
  let formulaTopic = "All";
  let formulaQuery = "";
  let exerciseFilter = "all"; // "all" | "review" | "mastered"
  let summaryQuery = "";
  let paperTimerInterval = null;
  let paperSecondsLeft = null;
  let paperTimerRunning = false;
  const paperScores = {}; // { [questionId]: number }
  const paperMcqPicked = {}; // { [questionId]: optIdx }
  const mcqAttempted = {}; // { [questionId]: selectedIndex }
  const flashcardRevealed = {}; // { [questionId]: boolean }

  function encodeFilePath(path) {
    return String(path || "")
      .split("/")
      .map(seg => encodeURIComponent(seg))
      .join("/");
  }

  function renderLatex(tex, displayMode) {
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(tex, {
          displayMode: !!displayMode,
          throwOnError: false,
          strict: false
        });
      } catch {
        // Fallback below
      }
    }
    return `<span class="formula-math-fallback">${escapeHtml(tex)}</span>`;
  }

  // Renders prose containing $$display math$$ and $inline math$ with KaTeX safely
  function renderRichText(text) {
    const raw = String(text ?? "");
    const tokens = [];
    // Extract display math $$...$$ first, then inline $...$
    let processed = raw.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push({ tex: tex.trim(), display: true });
      return `@@MATH_${idx}@@`;
    });
    processed = processed.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push({ tex: tex.trim(), display: false });
      return `@@MATH_${idx}@@`;
    });
    let safe = escapeHtml(processed);
    // Support simple **bold** formatting
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Restore rendered LaTeX tokens
    safe = safe.replace(/@@MATH_(\d+)@@/g, (_, idxStr) => {
      const tok = tokens[Number(idxStr)];
      return tok ? renderLatex(tok.tex, tok.display) : "";
    });
    return safe;
  }

  function formatTimer(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    const pad = n => String(n).padStart(2, "0");
    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  }

  function initSwitcher() {
    const switcher = document.getElementById("subjectSwitcher");
    if (!switcher) return;
    switcher.innerHTML = subjects
      .map(
        s =>
          `<option value="${escapeHtml(s.id)}" ${s.id === subjectId ? "selected" : ""}>${escapeHtml(
            s.code
          )}: ${escapeHtml(s.name)}</option>`
      )
      .join("");

    switcher.addEventListener("change", e => {
      window.location.href = `subject.html?id=${encodeURIComponent(e.target.value)}`;
    });
  }

  function renderNotFound() {
    document.getElementById("subjectRoot").innerHTML = `
      <div class="empty-state">
        <h2>Subject not found</h2>
        <p>The requested subject could not be located.</p>
        <a href="index.html" class="btn btn-primary">Back to Dashboard</a>
      </div>
    `;
  }

  function renderHero(state) {
    const days = getDaysUntil(subject.examDate);
    const badge = getCountdownBadge(days);
    const prog = getSubjectProgress(subject, state);

    return `
      <section class="subject-hero" style="--subject-accent: ${escapeHtml(subject.accent || "#2563eb")}">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="index.html">&larr; All Subjects</a>
          <span>/</span>
          <span>${escapeHtml(subject.code)}</span>
        </nav>

        <div class="subject-hero-row">
          <div>
            <span class="subject-code">${escapeHtml(subject.code)}</span>
            <h1 class="subject-hero-title">${escapeHtml(subject.name)}</h1>
            <p class="subject-overview">${escapeHtml(subject.overview || "")}</p>
          </div>
          <div style="text-align: right; min-width: 190px;">
            <span class="badge ${badge.cls}" style="margin-bottom: 10px;">${escapeHtml(badge.label)}</span>
            <div class="progress-row">
              <div class="progress-header">
                <span>Subject Progress</span>
                <strong id="heroProgressPct">${prog.pct}%</strong>
              </div>
              <div class="progress-track">
                <div id="heroProgressFill" class="progress-fill" style="width: ${prog.pct}%; background: ${escapeHtml(
                  subject.accent || "#2563eb"
                )};"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="subject-hero-meta">
          <span><strong>Exam Date:</strong> ${escapeHtml(formatExamDate(subject.examDate))}</span>
          ${subject.examTime ? `<span><strong>Time:</strong> ${escapeHtml(subject.examTime)}</span>` : ""}
          ${subject.venue ? `<span><strong>Venue:</strong> ${escapeHtml(subject.venue)}</span>` : ""}
        </div>
      </section>
    `;
  }

  function updateHeroProgress() {
    const state = loadState();
    const prog = getSubjectProgress(subject, state);
    const pctEl = document.getElementById("heroProgressPct");
    const fillEl = document.getElementById("heroProgressFill");
    if (pctEl) pctEl.textContent = `${prog.pct}%`;
    if (fillEl) fillEl.style.width = `${prog.pct}%`;
  }

  function renderTabsBar() {
    const slideCount = (subject.slides || []).length;
    const summaryCount = (subject.summary?.sections || []).length;
    const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
    const notesCount = (studyMod.detailedNotes || []).length;
    const formulaCount = ((window.SUBJECT_FORMULAS && window.SUBJECT_FORMULAS[subject.id]) || []).length;
    const paperCount = (studyMod.practicePaper?.questions || []).length + (studyMod.practicePaper?.mcqSection?.length || 0);
    const exCount = (subject.exercises || []).length;

    return `
      <div class="tabs-bar" role="tablist">
        <button class="tab-btn ${activeTab === "slides" ? "active" : ""}" data-tab="slides" type="button">
          Slides &amp; Notes <span class="tab-count">${slideCount}</span>
        </button>
        <button class="tab-btn ${activeTab === "summary" ? "active" : ""}" data-tab="summary" type="button">
          AI Summary <span class="tab-count">${summaryCount}</span>
        </button>
        <button class="tab-btn ${activeTab === "notes" ? "active" : ""}" data-tab="notes" type="button">
          Detailed Notes <span class="tab-count">${notesCount}</span>
        </button>
        <button class="tab-btn ${activeTab === "formulas" ? "active" : ""}" data-tab="formulas" type="button">
          Formula Sheet <span class="tab-count">${formulaCount}</span>
        </button>
        <button class="tab-btn ${activeTab === "paper" ? "active" : ""}" data-tab="paper" type="button">
          Practice Paper <span class="tab-count">${paperCount}</span>
        </button>
        <button class="tab-btn ${activeTab === "exercises" ? "active" : ""}" data-tab="exercises" type="button">
          Quick Drills <span class="tab-count">${exCount}</span>
        </button>
      </div>
    `;
  }

  // -------------------- TAB 1: SLIDES & NOTES --------------------
  function renderSlidesTab(state) {
    const slides = subject.slides || [];
    if (!slides.length) {
      return `
        <div class="empty-state">
          <h3>No slides uploaded yet</h3>
          <p>Place your PDF or PowerPoint files in <code>materials/${escapeHtml(subject.id)}/</code> and list them in <code>data/subjects.js</code>.</p>
        </div>
      `;
    }

    if (!selectedSlideId || !slides.some(s => s.id === selectedSlideId)) {
      selectedSlideId = slides[0].id;
    }

    const current = slides.find(s => s.id === selectedSlideId);
    const reviewedCount = slides.filter(s => state.reviewedSlides[s.id]).length;

    // Collect unique categories in order
    const categories = ["All"];
    slides.forEach(s => {
      const cat = s.category || "Lectures";
      if (!categories.includes(cat)) categories.push(cat);
    });

    const sq = slideQuery.trim().toLowerCase();
    const visibleSlides = slides.filter(s => {
      const cat = s.category || "Lectures";
      if (slideCategory !== "All" && cat !== slideCategory) return false;
      if (!sq) return true;
      return (
        s.title.toLowerCase().includes(sq) ||
        (s.chapter || "").toLowerCase().includes(sq) ||
        (s.notes || "").toLowerCase().includes(sq)
      );
    });

    const renderSlideRow = s => {
      const isReviewed = !!state.reviewedSlides[s.id];
      const isActive = s.id === selectedSlideId;
      const typeLabel = (s.type || "pdf").toUpperCase();

      return `
        <li class="slide-item ${isActive ? "active" : ""} ${isReviewed ? "reviewed" : ""}" data-slide-id="${escapeHtml(s.id)}">
          <input
            type="checkbox"
            class="slide-check"
            data-check-slide="${escapeHtml(s.id)}"
            ${isReviewed ? "checked" : ""}
            title="Mark as reviewed"
          >
          <div class="slide-info">
            <div class="slide-title">${escapeHtml(s.title)}</div>
            <div class="slide-sub">
              ${s.chapter ? `<span>${escapeHtml(s.chapter)}</span>` : ""}
              <span class="badge badge-neutral">${escapeHtml(typeLabel)}</span>
            </div>
          </div>
        </li>
      `;
    };

    let groupedHtml = "";
    if (!visibleSlides.length) {
      groupedHtml = `<div style="padding: 20px; text-align: center; font-size: 0.85rem; color: var(--text-muted);">No files match your filter.</div>`;
    } else if (slideCategory === "All" && categories.length > 2) {
      const groups = {};
      visibleSlides.forEach(s => {
        const cat = s.category || "Lectures";
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push(s);
      });
      groupedHtml = Object.keys(groups)
        .map(
          cat => `
            <div class="slide-group-label">${escapeHtml(cat)} (${groups[cat].length})</div>
            <ul class="slide-list">${groups[cat].map(renderSlideRow).join("")}</ul>
          `
        )
        .join("");
    } else {
      groupedHtml = `<ul class="slide-list">${visibleSlides.map(renderSlideRow).join("")}</ul>`;
    }

    const pillsHtml =
      categories.length > 2
        ? `<div class="slide-pills">${categories
            .map(
              cat =>
                `<button type="button" class="pill-btn ${slideCategory === cat ? "active" : ""}" data-slide-cat="${escapeHtml(
                  cat
                )}">${escapeHtml(cat)}</button>`
            )
            .join("")}</div>`
        : "";

    const isPdf = (current.type || "").toLowerCase() === "pdf";
    let viewerContent = "";

    if (config.isSampleData) {
      viewerContent = `
        <div class="viewer-placeholder">
          <h4>${escapeHtml(current.title)}</h4>
          <p>
            This is a sample slide entry. Once you upload your real file to
            <code>${escapeHtml(current.file)}</code>, PDFs will render directly inside this built-in viewer.
          </p>
          <span class="badge badge-neutral">Expected path: ${escapeHtml(current.file)}</span>
        </div>
      `;
    } else if (isPdf) {
      viewerContent = `
        <iframe
          class="viewer-iframe"
          src="${encodeFilePath(current.file)}"
          title="${escapeHtml(current.title)}"
        ></iframe>
      `;
    } else {
      viewerContent = `
        <div class="viewer-placeholder">
          <h4>PowerPoint Deck (${escapeHtml((current.type || "pptx").toUpperCase())})</h4>
          <p>
            Browsers cannot preview PowerPoint files natively inline. Click below to open or download the deck in PowerPoint.
          </p>
          <a class="btn btn-primary" href="${encodeFilePath(current.file)}" download>Open / Download PowerPoint</a>
        </div>
      `;
    }

    return `
      <div class="slides-layout">
        <div class="panel-card">
          <div class="panel-header">
            <h3>Course Materials</h3>
            <span class="badge badge-neutral">${reviewedCount} / ${slides.length} reviewed</span>
          </div>
          <div class="slide-controls">
            <input
              id="slideSearchInput"
              class="input-control"
              type="search"
              value="${escapeHtml(slideQuery)}"
              placeholder="Search slides &amp; tutorials..."
              style="width: 100%;"
            >
            ${pillsHtml}
          </div>
          <div class="slide-list-scroll">
            ${groupedHtml}
          </div>
        </div>

        <div class="panel-card">
          <div class="panel-header">
            <h3>${escapeHtml(current.title)}</h3>
            <div class="toolbar-group">
              <a class="btn btn-sm" href="${encodeFilePath(current.file)}" target="_blank" rel="noopener">Open in New Tab</a>
              <a class="btn btn-sm" href="${encodeFilePath(current.file)}" download>Download</a>
            </div>
          </div>
          <div class="viewer-frame-wrap">
            ${viewerContent}
          </div>
          ${
            current.notes
              ? `<div class="viewer-notes"><strong>Study Focus:</strong> ${escapeHtml(current.notes)}</div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  // -------------------- TAB 2: AI SUMMARY --------------------
  function renderSummaryTab() {
    const summary = subject.summary;
    const sections = summary?.sections || [];

    if (!sections.length) {
      return `
        <div class="empty-state">
          <h3>No AI summary yet</h3>
          <p>Upload your slides and ask AI to generate a structured revision summary for this subject.</p>
        </div>
      `;
    }

    const q = summaryQuery.trim().toLowerCase();
    const filteredSections = sections.filter(sec => {
      if (!q) return true;
      const blob = [sec.title, ...(sec.keyPoints || []), ...(sec.formulas || [])]
        .join(" ")
        .toLowerCase();
      return blob.includes(q);
    });

    const tocHtml = filteredSections
      .map(sec => `<li><a href="#${escapeHtml(sec.id)}">${escapeHtml(sec.title)}</a></li>`)
      .join("");

    const tipsHtml =
      summary.highYieldTips && summary.highYieldTips.length
        ? `
          <div class="tips-callout">
            <h3>High-Yield Exam Tips</h3>
            <ul>
              ${summary.highYieldTips.map(t => `<li>${escapeHtml(t)}</li>`).join("")}
            </ul>
          </div>
        `
        : "";

    const sectionsHtml = filteredSections.length
      ? filteredSections
          .map(
            sec => `
              <details class="summary-section" id="${escapeHtml(sec.id)}" open>
                <summary>
                  <span>${escapeHtml(sec.title)}</span>
                  <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 500;">Toggle</span>
                </summary>
                <div class="summary-body">
                  ${
                    sec.keyPoints && sec.keyPoints.length
                      ? `<ul>${sec.keyPoints.map(pt => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>`
                      : ""
                  }
                  ${
                    sec.formulas && sec.formulas.length
                      ? `<div class="formula-box">${sec.formulas
                          .map(f => `<div>${escapeHtml(f)}</div>`)
                          .join("")}</div>`
                      : ""
                  }
                </div>
              </details>
            `
          )
          .join("")
      : `<div class="empty-state">No summary sections match "${escapeHtml(summaryQuery)}".</div>`;

    return `
      <div class="summary-layout">
        <aside class="toc-card">
          <h3 class="toc-title">On This Page</h3>
          <input
            id="summarySearchInput"
            class="input-control"
            type="search"
            value="${escapeHtml(summaryQuery)}"
            placeholder="Search notes..."
            style="width: 100%; margin-bottom: 12px;"
          >
          <ul class="toc-list">${tocHtml}</ul>
          <div style="display: flex; gap: 6px; margin-top: 14px;">
            <button id="expandAllBtn" class="btn btn-sm" type="button" style="flex: 1;">Expand All</button>
            <button id="collapseAllBtn" class="btn btn-sm" type="button" style="flex: 1;">Collapse</button>
          </div>
          ${
            summary.lastUpdated
              ? `<div style="margin-top: 12px; font-size: 0.76rem; color: var(--text-muted);">Status: ${escapeHtml(
                  summary.lastUpdated
                )}</div>`
              : ""
          }
        </aside>

        <div>
          ${tipsHtml}
          ${sectionsHtml}
        </div>
      </div>
    `;
  }

  // -------------------- TAB 3: DETAILED STUDY NOTES --------------------
  function renderDetailedNotesTab() {
    const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
    const chapters = studyMod.detailedNotes || [];
    if (!chapters.length) {
      return `
        <div class="empty-state">
          <h3>Detailed Notes coming soon</h3>
          <p>In-depth concept notes, diagrams, and worked examples for this subject will appear here.</p>
        </div>
      `;
    }

    const nq = notesQuery.trim().toLowerCase();
    const filtered = chapters.filter(ch => {
      if (!nq) return true;
      const blob = [
        ch.title,
        ch.subtitle,
        ...(ch.concepts || []),
        ...(ch.methodSteps || []),
        ch.workedExample?.problem || "",
        ...(ch.examTraps || [])
      ]
        .join(" ")
        .toLowerCase();
      return blob.includes(nq);
    });

    const tocHtml = filtered
      .map(ch => `<li><a href="#${escapeHtml(ch.id)}">${escapeHtml(ch.title)}</a></li>`)
      .join("");

    const chaptersHtml = filtered.length
      ? filtered
          .map(
            ch => `
              <details class="note-chapter" id="${escapeHtml(ch.id)}" open>
                <summary>
                  <div>
                    <div class="note-chapter-title">${escapeHtml(ch.title)}</div>
                    ${ch.subtitle ? `<div class="note-chapter-sub">${escapeHtml(ch.subtitle)}</div>` : ""}
                  </div>
                  <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 500;">Toggle</span>
                </summary>
                <div class="note-body">
                  ${
                    ch.concepts && ch.concepts.length
                      ? `
                        <div class="note-block">
                          <h4>Core Concepts &amp; Intuition</h4>
                          ${ch.concepts.map(p => `<p>${renderRichText(p)}</p>`).join("")}
                        </div>
                      `
                      : ""
                  }
                  ${
                    ch.diagramSvg
                      ? `
                        <figure class="svg-figure" style="margin: 0;">
                          ${ch.diagramSvg}
                          ${ch.diagramCaption ? `<figcaption class="svg-caption">${escapeHtml(ch.diagramCaption)}</figcaption>` : ""}
                        </figure>
                      `
                      : ""
                  }
                  ${
                    ch.methodSteps && ch.methodSteps.length
                      ? `
                        <div class="note-block">
                          <h4>Step-by-Step Solving Method</h4>
                          <ol>${ch.methodSteps.map(s => `<li>${renderRichText(s)}</li>`).join("")}</ol>
                        </div>
                      `
                      : ""
                  }
                  ${
                    ch.workedExample
                      ? `
                        <div class="worked-example-box">
                          <h4>Worked Example</h4>
                          <div class="worked-example-problem">${renderRichText(ch.workedExample.problem)}</div>
                          <ol class="worked-example-steps">
                            ${(ch.workedExample.steps || []).map(st => `<li>${renderRichText(st)}</li>`).join("")}
                          </ol>
                          ${
                            ch.workedExample.answer
                              ? `<div class="worked-example-answer">Final Answer: ${renderRichText(ch.workedExample.answer)}</div>`
                              : ""
                          }
                        </div>
                      `
                      : ""
                  }
                  ${
                    ch.examTraps && ch.examTraps.length
                      ? `
                        <div class="traps-box">
                          <h4>Common Exam Traps to Avoid</h4>
                          <ul>${ch.examTraps.map(t => `<li>${renderRichText(t)}</li>`).join("")}</ul>
                        </div>
                      `
                      : ""
                  }
                </div>
              </details>
            `
          )
          .join("")
      : `<div class="empty-state">No detailed notes match "${escapeHtml(notesQuery)}".</div>`;

    return `
      <div class="summary-layout">
        <aside class="toc-card">
          <h3 class="toc-title">Chapters</h3>
          <input
            id="notesSearchInput"
            class="input-control"
            type="search"
            value="${escapeHtml(notesQuery)}"
            placeholder="Search detailed notes..."
            style="width: 100%; margin-bottom: 12px;"
          >
          <ul class="toc-list">${tocHtml}</ul>
          <div style="display: flex; gap: 6px; margin-top: 14px;">
            <button id="notesExpandAllBtn" class="btn btn-sm" type="button" style="flex: 1;">Expand All</button>
            <button id="notesCollapseAllBtn" class="btn btn-sm" type="button" style="flex: 1;">Collapse</button>
          </div>
          <button id="printNotesBtn" class="btn btn-sm" type="button" style="width: 100%; margin-top: 8px;">Print / Save PDF</button>
        </aside>
        <div>${chaptersHtml}</div>
      </div>
    `;
  }

  // -------------------- TAB 4: FORMULA SHEET (LaTeX) --------------------
  function renderFormulasTab() {
    const formulas = (window.SUBJECT_FORMULAS && window.SUBJECT_FORMULAS[subject.id]) || [];
    if (!formulas.length) {
      return `
        <div class="empty-state">
          <h3>No formula sheet added yet</h3>
          <p>Formulas for this subject will appear here with physical meanings and SI units.</p>
        </div>
      `;
    }

    const topics = ["All"];
    formulas.forEach(f => {
      if (f.topic && !topics.includes(f.topic)) topics.push(f.topic);
    });

    const fq = formulaQuery.trim().toLowerCase();
    const filtered = formulas.filter(f => {
      if (formulaTopic !== "All" && f.topic !== formulaTopic) return false;
      if (!fq) return true;
      const varBlob = (f.variables || []).map(v => `${v.sym} ${v.desc} ${v.unit}`).join(" ");
      return `${f.name} ${f.topic} ${f.meaning} ${f.units || ""} ${varBlob}`.toLowerCase().includes(fq);
    });

    const pillsHtml = topics
      .map(
        t =>
          `<button type="button" class="pill-btn ${formulaTopic === t ? "active" : ""}" data-formula-topic="${escapeHtml(
            t
          )}">${escapeHtml(t)}</button>`
      )
      .join("");

    const cardsHtml = filtered.length
      ? filtered
          .map(f => {
            const varsRows = (f.variables || [])
              .map(
                v => `
                  <tr>
                    <td>${renderLatex(v.sym, false)}</td>
                    <td>${escapeHtml(v.desc)}</td>
                    <td class="vars-unit">${escapeHtml(v.unit)}</td>
                  </tr>
                `
              )
              .join("");

            return `
              <article class="formula-card">
                <div class="formula-card-head">
                  <div>
                    <h3 class="formula-name">${escapeHtml(f.name)}</h3>
                    <div style="margin-top: 4px; display: flex; gap: 6px; flex-wrap: wrap;">
                      <span class="badge badge-ok">${escapeHtml(f.topic)}</span>
                      ${f.units ? `<span class="badge badge-neutral">SI: ${escapeHtml(f.units)}</span>` : ""}
                    </div>
                  </div>
                </div>

                <div class="formula-math-box">
                  ${renderLatex(f.latex, true)}
                </div>

                <p class="formula-meaning">
                  <strong>Physical Meaning:</strong> ${escapeHtml(f.meaning)}
                </p>

                ${
                  varsRows
                    ? `
                      <table class="vars-table">
                        <thead>
                          <tr>
                            <th>Symbol</th>
                            <th>Meaning</th>
                            <th>SI Unit</th>
                          </tr>
                        </thead>
                        <tbody>${varsRows}</tbody>
                      </table>
                    `
                    : ""
                }
              </article>
            `;
          })
          .join("")
      : `<div class="empty-state">No formulas match "${escapeHtml(formulaQuery)}".</div>`;

    return `
      <div class="formula-toolbar">
        <div class="slide-pills">${pillsHtml}</div>
        <div class="toolbar-group">
          <input
            id="formulaSearchInput"
            class="input-control"
            type="search"
            value="${escapeHtml(formulaQuery)}"
            placeholder="Search formulas, symbols, units..."
          >
          <button id="printFormulasBtn" type="button" class="btn btn-sm">Print Sheet</button>
        </div>
      </div>
      <div class="formula-grid">${cardsHtml}</div>
    `;
  }

  // -------------------- TAB 5: WRITTEN PRACTICE PAPER --------------------
  function renderPracticePaperTab() {
    const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
    const paper = studyMod.practicePaper;
    if (!paper) {
      return `
        <div class="empty-state">
          <h3>Practice Paper coming soon</h3>
          <p>A full timed mock exam paper for this subject will appear here.</p>
        </div>
      `;
    }

    if (paperSecondsLeft === null) {
      paperSecondsLeft = (paper.durationMinutes || 120) * 60;
    }

    const totalAchieved = Object.values(paperScores).reduce((a, b) => a + (Number(b) || 0), 0);

    // Optional Section A (MCQs — ONLY for PHYS 1003)
    let mcqHtml = "";
    if (paper.mcqSection && paper.mcqSection.length) {
      const mcqCards = paper.mcqSection
        .map((q, idx) => {
          const picked = paperMcqPicked[q.id];
          const hasPicked = picked !== undefined;
          const opts = (q.options || [])
            .map((opt, optIdx) => {
              let cls = "mcq-option";
              if (hasPicked) {
                if (optIdx === q.answerIndex) cls += " correct";
                else if (optIdx === picked) cls += " wrong";
              }
              return `
                <button type="button" class="${cls}" data-paper-mcq="${escapeHtml(q.id)}" data-opt-idx="${optIdx}">
                  <strong>${String.fromCharCode(65 + optIdx)}.</strong> ${renderRichText(opt)}
                </button>
              `;
            })
            .join("");

          return `
            <article class="paper-question-card">
              <div class="paper-q-head">
                <h3 class="paper-q-title">A${idx + 1}. ${escapeHtml(q.topic)}</h3>
                <span class="badge badge-neutral">${q.marks} marks</span>
              </div>
              <p class="paper-q-stem">${renderRichText(q.question)}</p>
              <div class="mcq-options">${opts}</div>
              ${
                hasPicked && q.explanation
                  ? `<div class="explanation-box"><strong>Solution:</strong> ${renderRichText(q.explanation)}</div>`
                  : ""
              }
            </article>
          `;
        })
        .join("");

      mcqHtml = `
        <div class="paper-section-banner">Section A: Multiple-Choice Questions (${paper.mcqMarks || 24} Marks)</div>
        ${mcqCards}
        <div class="paper-section-banner">Section B: Written Calculation &amp; Sketching Questions (${(paper.totalMarks || 100) - (paper.mcqMarks || 24)} Marks)</div>
      `;
    }

    const writtenHtml = (paper.questions || [])
      .map(q => {
        const curScore = paperScores[q.id] ?? "";
        const partsHtml = (q.parts || [])
          .map(
            p => `
              <li class="paper-part-item">
                <span class="paper-part-label">${escapeHtml(p.label)}</span>
                <span style="flex: 1;">${renderRichText(p.text)}</span>
                <span class="paper-part-marks">[${p.marks} marks]</span>
              </li>
            `
          )
          .join("");

        return `
          <article class="paper-question-card">
            <div class="paper-q-head">
              <div>
                <h3 class="paper-q-title">Question ${q.number}: ${escapeHtml(q.title)}</h3>
                <div style="margin-top: 4px; display: flex; gap: 6px; flex-wrap: wrap;">
                  <span class="badge badge-ok">${escapeHtml(q.topic)}</span>
                  ${q.type === "graph" ? `<span class="badge badge-soon">Includes Graph / Sketch</span>` : ""}
                </div>
              </div>
              <div class="toolbar-group">
                <span class="badge badge-neutral">${q.marks} Marks</span>
                <label class="score-input-wrap">
                  Score:
                  <input
                    type="number"
                    min="0"
                    max="${q.marks}"
                    class="score-input"
                    data-score-q="${escapeHtml(q.id)}"
                    value="${escapeHtml(curScore)}"
                    placeholder="—"
                  > / ${q.marks}
                </label>
              </div>
            </div>

            <p class="paper-q-stem">${renderRichText(q.stem)}</p>

            ${
              q.diagramSvg
                ? `
                  <figure class="svg-figure" style="margin: 0 0 14px;">
                    ${q.diagramSvg}
                    ${q.diagramCaption ? `<figcaption class="svg-caption">${escapeHtml(q.diagramCaption)}</figcaption>` : ""}
                  </figure>
                `
                : ""
            }

            <ul class="paper-parts">${partsHtml}</ul>

            <details class="paper-solution-details">
              <summary>Show Marking Scheme &amp; Step-by-Step Solution</summary>
              <div class="paper-solution-body">
                <ol>
                  ${(q.solution?.steps || []).map(st => `<li>${renderRichText(st)}</li>`).join("")}
                </ol>
                ${
                  q.solution?.diagramSvg
                    ? `
                      <figure class="svg-figure" style="margin: 12px 0;">
                        ${q.solution.diagramSvg}
                        ${q.solution.diagramCaption ? `<figcaption class="svg-caption">${escapeHtml(q.solution.diagramCaption)}</figcaption>` : ""}
                      </figure>
                    `
                    : ""
                }
                ${
                  q.solution?.finalAnswer
                    ? `<div style="padding-top: 10px; border-top: 1px solid var(--border); font-weight: 600;">Key Answers: ${renderRichText(q.solution.finalAnswer)}</div>`
                    : ""
                }
              </div>
            </details>
          </article>
        `;
      })
      .join("");

    return `
      <div class="paper-header-card">
        <div class="paper-header-top">
          <div>
            <h2 style="margin: 0 0 4px; font-size: 1.2rem;">${escapeHtml(paper.title)}</h2>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <span class="badge badge-ok">${paper.totalMarks || 100} Marks Total</span>
              <span class="badge badge-neutral">Time Allowed: ${paper.durationMinutes || 120} min</span>
              <span class="badge badge-done" id="paperTotalScoreBadge">Your Self-Score: ${totalAchieved} / ${paper.totalMarks || 100}</span>
            </div>
          </div>
          <div class="toolbar-group">
            <div class="paper-timer-box">
              <span id="paperTimerDisplay">${formatTimer(paperSecondsLeft)}</span>
              <button id="paperTimerToggle" type="button" class="btn btn-sm btn-primary">${paperTimerRunning ? "Pause" : "Start Timer"}</button>
              <button id="paperTimerReset" type="button" class="btn btn-sm">Reset</button>
            </div>
            <button id="paperToggleAllSol" type="button" class="btn btn-sm">Toggle All Solutions</button>
            <button id="printPaperBtn" type="button" class="btn btn-sm">Print Paper</button>
          </div>
        </div>
        <p class="paper-instructions">${escapeHtml(paper.instructions || "")}</p>
      </div>

      ${mcqHtml}
      ${writtenHtml}
    `;
  }

  // -------------------- TAB 6: QUICK DRILLS --------------------
  function renderExercisesTab(state) {
    const exercises = subject.exercises || [];
    if (!exercises.length) {
      return `
        <div class="empty-state">
          <h3>No practice exercises yet</h3>
          <p>Once your slides are uploaded, we can generate targeted multiple-choice and active-recall exercises here.</p>
        </div>
      `;
    }

    const masteredCount = exercises.filter(q => state.exerciseStatus[q.id] === "mastered").length;

    const filtered = exercises.filter(q => {
      const status = state.exerciseStatus[q.id] || "unseen";
      if (exerciseFilter === "mastered") return status === "mastered";
      if (exerciseFilter === "review") return status !== "mastered";
      return true;
    });

    const cardsHtml = filtered.length
      ? filtered
          .map((q, idx) => {
            const status = state.exerciseStatus[q.id];
            const statusBadge =
              status === "mastered"
                ? `<span class="badge badge-done">Mastered</span>`
                : status === "review"
                ? `<span class="badge badge-soon">Needs Review</span>`
                : `<span class="badge badge-neutral">Not Attempted</span>`;

            if (q.type === "mcq") {
              const picked = mcqAttempted[q.id];
              const hasPicked = picked !== undefined;
              const optionsHtml = (q.options || [])
                .map((opt, optIdx) => {
                  let cls = "mcq-option";
                  if (hasPicked) {
                    if (optIdx === q.answerIndex) cls += " correct";
                    else if (optIdx === picked) cls += " wrong";
                  }
                  return `
                    <button
                      type="button"
                      class="${cls}"
                      data-mcq-id="${escapeHtml(q.id)}"
                      data-opt-idx="${optIdx}"
                    >
                      <strong>${String.fromCharCode(65 + optIdx)}.</strong> ${escapeHtml(opt)}
                    </button>
                  `;
                })
                .join("");

              return `
                <article class="exercise-card">
                  <div class="exercise-meta">
                    <div class="toolbar-group">
                      <span class="badge badge-neutral">Q${idx + 1} · Multiple Choice</span>
                      ${q.topic ? `<span class="badge badge-ok">${escapeHtml(q.topic)}</span>` : ""}
                    </div>
                    ${statusBadge}
                  </div>
                  <p class="exercise-question">${escapeHtml(q.question)}</p>
                  <div class="mcq-options">${optionsHtml}</div>
                  ${
                    hasPicked && q.explanation
                      ? `<div class="explanation-box"><strong>Explanation:</strong> ${escapeHtml(q.explanation)}</div>`
                      : ""
                  }
                </article>
              `;
            }

            // Flashcard / Short Answer
            const isShown = !!flashcardRevealed[q.id];
            return `
              <article class="exercise-card">
                <div class="exercise-meta">
                  <div class="toolbar-group">
                    <span class="badge badge-neutral">Q${idx + 1} · Active Recall</span>
                    ${q.topic ? `<span class="badge badge-ok">${escapeHtml(q.topic)}</span>` : ""}
                  </div>
                  ${statusBadge}
                </div>
                <p class="exercise-question">${escapeHtml(q.question)}</p>
                <button
                  type="button"
                  class="btn btn-sm"
                  data-toggle-flashcard="${escapeHtml(q.id)}"
                >
                  ${isShown ? "Hide Answer" : "Reveal Model Answer"}
                </button>
                ${
                  isShown
                    ? `
                      <div class="flashcard-answer">
                        <strong>Model Answer:</strong><br>${escapeHtml(q.answer)}
                        <div class="flashcard-actions">
                          <button type="button" class="btn btn-sm btn-primary" data-grade-id="${escapeHtml(q.id)}" data-grade="mastered">Got It (Mastered)</button>
                          <button type="button" class="btn btn-sm" data-grade-id="${escapeHtml(q.id)}" data-grade="review">Review Again Later</button>
                        </div>
                      </div>
                    `
                    : ""
                }
              </article>
            `;
          })
          .join("")
      : `<div class="empty-state">No exercises in this filter.</div>`;

    return `
      <div class="exercise-toolbar">
        <div>
          <strong>Progress:</strong> ${masteredCount} of ${exercises.length} exercises mastered
        </div>
        <div class="toolbar-group">
          <div class="segmented">
            <button type="button" class="${exerciseFilter === "all" ? "active" : ""}" data-ex-filter="all">All (${exercises.length})</button>
            <button type="button" class="${exerciseFilter === "review" ? "active" : ""}" data-ex-filter="review">To Review (${exercises.length - masteredCount})</button>
            <button type="button" class="${exerciseFilter === "mastered" ? "active" : ""}" data-ex-filter="mastered">Mastered (${masteredCount})</button>
          </div>
          <button id="resetExercisesBtn" type="button" class="btn btn-sm">Reset Progress</button>
        </div>
      </div>
      <div>${cardsHtml}</div>
    `;
  }

  function renderPage() {
    if (!subject) {
      renderNotFound();
      return;
    }

    document.title = `${subject.code} — ${subject.name}`;
    const state = loadState();

    const root = document.getElementById("subjectRoot");
    root.innerHTML = `
      ${renderHero(state)}
      ${renderTabsBar()}
      <div class="tab-panel ${activeTab === "slides" ? "active" : ""}" id="panel-slides">
        ${activeTab === "slides" ? renderSlidesTab(state) : ""}
      </div>
      <div class="tab-panel ${activeTab === "summary" ? "active" : ""}" id="panel-summary">
        ${activeTab === "summary" ? renderSummaryTab() : ""}
      </div>
      <div class="tab-panel ${activeTab === "notes" ? "active" : ""}" id="panel-notes">
        ${activeTab === "notes" ? renderDetailedNotesTab() : ""}
      </div>
      <div class="tab-panel ${activeTab === "formulas" ? "active" : ""}" id="panel-formulas">
        ${activeTab === "formulas" ? renderFormulasTab() : ""}
      </div>
      <div class="tab-panel ${activeTab === "paper" ? "active" : ""}" id="panel-paper">
        ${activeTab === "paper" ? renderPracticePaperTab() : ""}
      </div>
      <div class="tab-panel ${activeTab === "exercises" ? "active" : ""}" id="panel-exercises">
        ${activeTab === "exercises" ? renderExercisesTab(state) : ""}
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    // Tab switching
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.tab;
        renderPage();
      });
    });

    // Slide category pills & search
    document.querySelectorAll("[data-slide-cat]").forEach(btn => {
      btn.addEventListener("click", () => {
        slideCategory = btn.dataset.slideCat;
        renderPage();
      });
    });

    const slideSearch = document.getElementById("slideSearchInput");
    if (slideSearch) {
      slideSearch.addEventListener("input", e => {
        slideQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderPage();
        const refocused = document.getElementById("slideSearchInput");
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(pos, pos);
        }
      });
    }

    // Slide selection & checkboxes
    document.querySelectorAll(".slide-item").forEach(item => {
      item.addEventListener("click", e => {
        if (e.target.matches("input[type='checkbox']")) return;
        selectedSlideId = item.dataset.slideId;
        renderPage();
      });
    });

    document.querySelectorAll("[data-check-slide]").forEach(chk => {
      chk.addEventListener("change", e => {
        const id = e.target.dataset.checkSlide;
        const state = loadState();
        state.reviewedSlides[id] = e.target.checked;
        saveState(state);
        renderPage();
      });
    });

    // Summary controls
    const summaryInput = document.getElementById("summarySearchInput");
    if (summaryInput) {
      summaryInput.addEventListener("input", e => {
        summaryQuery = e.target.value;
        const cursorPos = e.target.selectionStart;
        renderPage();
        const refocused = document.getElementById("summarySearchInput");
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(cursorPos, cursorPos);
        }
      });
    }

    const expandAllBtn = document.getElementById("expandAllBtn");
    if (expandAllBtn) {
      expandAllBtn.addEventListener("click", () => {
        document.querySelectorAll(".summary-section").forEach(d => (d.open = true));
      });
    }

    const collapseAllBtn = document.getElementById("collapseAllBtn");
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener("click", () => {
        document.querySelectorAll(".summary-section").forEach(d => (d.open = false));
      });
    }

    // Detailed Notes controls
    const notesInput = document.getElementById("notesSearchInput");
    if (notesInput) {
      notesInput.addEventListener("input", e => {
        notesQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderPage();
        const refocused = document.getElementById("notesSearchInput");
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(pos, pos);
        }
      });
    }

    const notesExpand = document.getElementById("notesExpandAllBtn");
    if (notesExpand) {
      notesExpand.addEventListener("click", () => {
        document.querySelectorAll(".note-chapter").forEach(d => (d.open = true));
      });
    }

    const notesCollapse = document.getElementById("notesCollapseAllBtn");
    if (notesCollapse) {
      notesCollapse.addEventListener("click", () => {
        document.querySelectorAll(".note-chapter").forEach(d => (d.open = false));
      });
    }

    const printNotesBtn = document.getElementById("printNotesBtn");
    if (printNotesBtn) {
      printNotesBtn.addEventListener("click", () => window.print());
    }

    // Practice Paper controls
    const timerToggle = document.getElementById("paperTimerToggle");
    if (timerToggle) {
      timerToggle.addEventListener("click", () => {
        if (paperTimerRunning) {
          clearInterval(paperTimerInterval);
          paperTimerRunning = false;
          timerToggle.textContent = "Start Timer";
        } else {
          paperTimerRunning = true;
          timerToggle.textContent = "Pause";
          paperTimerInterval = setInterval(() => {
            if (paperSecondsLeft > 0) {
              paperSecondsLeft -= 1;
              const disp = document.getElementById("paperTimerDisplay");
              if (disp) disp.textContent = formatTimer(paperSecondsLeft);
            } else {
              clearInterval(paperTimerInterval);
              paperTimerRunning = false;
            }
          }, 1000);
        }
      });
    }

    const timerReset = document.getElementById("paperTimerReset");
    if (timerReset) {
      timerReset.addEventListener("click", () => {
        clearInterval(paperTimerInterval);
        paperTimerRunning = false;
        const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
        paperSecondsLeft = ((studyMod.practicePaper && studyMod.practicePaper.durationMinutes) || 120) * 60;
        renderPage();
      });
    }

    const toggleAllSol = document.getElementById("paperToggleAllSol");
    if (toggleAllSol) {
      toggleAllSol.addEventListener("click", () => {
        const list = Array.from(document.querySelectorAll(".paper-solution-details"));
        const anyClosed = list.some(d => !d.open);
        list.forEach(d => (d.open = anyClosed));
      });
    }

    const printPaperBtn = document.getElementById("printPaperBtn");
    if (printPaperBtn) {
      printPaperBtn.addEventListener("click", () => window.print());
    }

    document.querySelectorAll("[data-score-q]").forEach(inp => {
      inp.addEventListener("input", e => {
        const qid = e.target.dataset.scoreQ;
        const max = Number(e.target.max) || 100;
        const val = Math.max(0, Math.min(max, Number(e.target.value) || 0));
        paperScores[qid] = e.target.value === "" ? 0 : val;
        const total = Object.values(paperScores).reduce((a, b) => a + (Number(b) || 0), 0);
        const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
        const maxTotal = studyMod.practicePaper?.totalMarks || 100;
        const badge = document.getElementById("paperTotalScoreBadge");
        if (badge) badge.textContent = `Your Self-Score: ${total} / ${maxTotal}`;
      });
    });

    document.querySelectorAll("[data-paper-mcq]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.paperMcq;
        const optIdx = Number(btn.dataset.optIdx);
        paperMcqPicked[qid] = optIdx;
        const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
        const q = (studyMod.practicePaper?.mcqSection || []).find(item => item.id === qid);
        if (q) {
          paperScores[qid] = optIdx === q.answerIndex ? q.marks : 0;
        }
        renderPage();
      });
    });

    // Formula Sheet filters & search
    document.querySelectorAll("[data-formula-topic]").forEach(btn => {
      btn.addEventListener("click", () => {
        formulaTopic = btn.dataset.formulaTopic;
        renderPage();
      });
    });

    const formulaInput = document.getElementById("formulaSearchInput");
    if (formulaInput) {
      formulaInput.addEventListener("input", e => {
        formulaQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderPage();
        const refocused = document.getElementById("formulaSearchInput");
        if (refocused) {
          refocused.focus();
          refocused.setSelectionRange(pos, pos);
        }
      });
    }

    const printBtn = document.getElementById("printFormulasBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    // Exercise filters
    document.querySelectorAll("[data-ex-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        exerciseFilter = btn.dataset.exFilter;
        renderPage();
      });
    });

    // MCQ selection
    document.querySelectorAll("[data-mcq-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.mcqId;
        const optIdx = Number(btn.dataset.optIdx);
        const q = (subject.exercises || []).find(item => item.id === qid);
        if (!q) return;

        mcqAttempted[qid] = optIdx;
        const state = loadState();
        state.exerciseStatus[qid] = optIdx === q.answerIndex ? "mastered" : "review";
        saveState(state);
        renderPage();
      });
    });

    // Flashcard reveal & self-grading
    document.querySelectorAll("[data-toggle-flashcard]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.toggleFlashcard;
        flashcardRevealed[qid] = !flashcardRevealed[qid];
        renderPage();
      });
    });

    document.querySelectorAll("[data-grade-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.gradeId;
        const grade = btn.dataset.grade;
        const state = loadState();
        state.exerciseStatus[qid] = grade;
        saveState(state);
        renderPage();
      });
    });

    // Reset exercises for current subject
    const resetBtn = document.getElementById("resetExercisesBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        const state = loadState();
        (subject.exercises || []).forEach(q => {
          delete state.exerciseStatus[q.id];
          delete mcqAttempted[q.id];
          delete flashcardRevealed[q.id];
        });
        saveState(state);
        renderPage();
      });
    }

    updateHeroProgress();
  }

  // Boot
  initTheme();
  initSwitcher();
  renderPage();
})();
