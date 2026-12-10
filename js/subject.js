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
  const paperSketches = {}; // { [questionId]: dataUrl }
  const sketchColors = {}; // { [questionId]: hexColor }
  const mcqAttempted = {}; // { [questionId]: selectedIndex }
  const flashcardRevealed = {}; // { [questionId]: boolean }

  function getPaperStorageKey() {
    return subject ? `exam_revision_hub_paper_${subject.id}` : null;
  }

  function loadPaperState() {
    const key = getPaperStorageKey();
    if (!key) return;
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.scores === "object" && parsed.scores !== null) {
        Object.keys(parsed.scores).forEach(k => {
          if (parsed.scores[k] !== "" && parsed.scores[k] !== null && parsed.scores[k] !== undefined) {
            const n = Number(parsed.scores[k]);
            if (!Number.isNaN(n)) paperScores[k] = n;
          }
        });
      }
      if (parsed && typeof parsed.mcqPicked === "object" && parsed.mcqPicked !== null) {
        Object.keys(parsed.mcqPicked).forEach(k => {
          const n = Number(parsed.mcqPicked[k]);
          if (!Number.isNaN(n)) paperMcqPicked[k] = n;
        });
      }
    } catch {
      // Ignore storage / parse errors
    }
  }

  function savePaperState() {
    const key = getPaperStorageKey();
    if (!key) return;
    try {
      localStorage.setItem(
        key,
        JSON.stringify({
          scores: paperScores,
          mcqPicked: paperMcqPicked
        })
      );
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function stopPaperTimer() {
    if (paperTimerInterval !== null) {
      clearInterval(paperTimerInterval);
      paperTimerInterval = null;
    }
    paperTimerRunning = false;
  }

  function updateTimerDisplay() {
    const disp = document.getElementById("paperTimerDisplay");
    if (!disp || paperSecondsLeft === null) return;
    disp.textContent = formatTimer(paperSecondsLeft);
    const isWarning = paperSecondsLeft > 0 && paperSecondsLeft < 600;
    const isExpired = paperSecondsLeft <= 0;
    disp.classList.toggle("timer-warning", isWarning);
    disp.classList.toggle("timer-expired", isExpired);
    const box = disp.closest(".paper-timer-box");
    if (box) {
      box.classList.toggle("timer-warning", isWarning);
      box.classList.toggle("timer-expired", isExpired);
    }
  }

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

  // Renders prose containing $$display math$$ and $inline math$ with KaTeX safely,
  // protecting escaped \$ currency symbols before math delimiter scanning.
  function renderRichText(text) {
    const raw = String(text ?? "");
    const tokens = [];
    // Protect escaped \$ before scanning math delimiters
    let processed = raw.replace(/\\\$/g, "@@ESCAPED_DOLLAR@@");
    // Extract display math $$...$$ first, then inline $...$
    processed = processed.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push({ tex: tex.replace(/@@ESCAPED_DOLLAR@@/g, "\\$").trim(), display: true });
      return `@@MATH_${idx}@@`;
    });
    processed = processed.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push({ tex: tex.replace(/@@ESCAPED_DOLLAR@@/g, "\\$").trim(), display: false });
      return `@@MATH_${idx}@@`;
    });
    let safe = escapeHtml(processed);
    // Support simple **bold** formatting
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    // Restore escaped \$ in prose as literal $
    safe = safe.replace(/@@ESCAPED_DOLLAR@@/g, () => "$");
    // Restore rendered LaTeX tokens
    safe = safe.replace(/@@MATH_(\d+)@@/g, (_, idxStr) => {
      const tok = tokens[Number(idxStr)];
      return tok ? renderLatex(tok.tex, tok.display) : "";
    });
    return safe;
  }

  // Renders trusted preformatted HTML (such as usefulInfoHtml tables) while still compiling $...$ / $$...$$ with KaTeX
  function renderTrustedHtmlWithMath(html) {
    const raw = String(html ?? "");
    const tokens = [];
    let processed = raw.replace(/\\\$/g, "@@ESCAPED_DOLLAR@@");
    processed = processed.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push({ tex: tex.replace(/@@ESCAPED_DOLLAR@@/g, "\\$").trim(), display: true });
      return `@@MATH_${idx}@@`;
    });
    processed = processed.replace(/\$([^$\n]+?)\$/g, (_, tex) => {
      const idx = tokens.length;
      tokens.push({ tex: tex.replace(/@@ESCAPED_DOLLAR@@/g, "\\$").trim(), display: false });
      return `@@MATH_${idx}@@`;
    });
    processed = processed.replace(/@@ESCAPED_DOLLAR@@/g, () => "$");
    return processed.replace(/@@MATH_(\d+)@@/g, (_, idxStr) => {
      const tok = tokens[Number(idxStr)];
      return tok ? renderLatex(tok.tex, tok.display) : "";
    });
  }

  // Renders simultaneous EN + Traditional Chinese bilingual values or plain strings,
  // always starting a new line whenever the language switches from English to Traditional Chinese.
  function renderBilingual(val, opts) {
    if (val === null || val === undefined || val === "") return "";
    if (typeof val === "string" || typeof val === "number") {
      return renderRichText(String(val));
    }
    if (typeof val === "object") {
      const en = val.en !== undefined && val.en !== null ? String(val.en) : "";
      const zh = val.zh !== undefined && val.zh !== null ? String(val.zh) : "";
      const isBlock = Boolean(opts && opts.block);
      const wrapTag = isBlock ? "div" : "span";
      const itemTag = isBlock ? "div" : "span";
      const cls = isBlock ? "bilingual-block" : "bilingual-stack";
      const enHtml = en ? `<${itemTag} class="bilingual-en">${renderRichText(en)}</${itemTag}>` : "";
      const zhHtml = zh ? `<${itemTag} class="bilingual-zh" lang="zh-Hant">${renderRichText(zh)}</${itemTag}>` : "";
      const sep = !isBlock && enHtml && zhHtml ? `<br class="bilingual-break">` : "";
      return `<${wrapTag} class="${cls}">${enHtml}${sep}${zhHtml}</${wrapTag}>`;
    }
    return renderRichText(String(val));
  }

  // Recursively extracts plain text from strings, arrays, or bilingual {en, zh} objects for search
  function flattenText(val) {
    if (val === null || val === undefined) return "";
    if (typeof val === "string" || typeof val === "number" || typeof val === "boolean") {
      return String(val);
    }
    if (Array.isArray(val)) {
      return val.map(flattenText).join(" ");
    }
    if (typeof val === "object") {
      return Object.values(val).map(flattenText).join(" ");
    }
    return "";
  }

  // Normalizes both legacy Array and new Object shapes for practicePaper.mcqSection
  function normalizeMcqSection(paper) {
    const raw = paper && paper.mcqSection;
    if (!raw) {
      return { items: [], title: "", instructions: "", marksPerQuestion: 2, totalMcqMarks: 0 };
    }
    const isArr = Array.isArray(raw);
    const rawQuestions = isArr ? raw : (raw.questions || []);
    const marksPerQ = isArr ? undefined : raw.marksPerQuestion;
    const items = rawQuestions.map((q, idx) => ({
      id: q.id,
      number: q.number ?? idx + 1,
      topic: q.topic || ("Question " + (q.number ?? idx + 1)),
      marks: q.marks ?? marksPerQ ?? 2,
      stem: q.stem ?? q.question ?? "",
      options: q.options || [],
      correctIndex: q.correctIndex ?? q.answerIndex,
      explanation: q.explanation || ""
    }));
    const sumMarks = items.reduce((s, q) => s + (Number(q.marks) || 0), 0);
    const totalMcqMarks = paper.mcqMarks ?? sumMarks;
    return {
      items,
      title: isArr ? "" : (raw.title || ""),
      instructions: isArr ? "" : (raw.instructions || ""),
      marksPerQuestion: marksPerQ ?? 2,
      totalMcqMarks
    };
  }

  // Sums ONLY question IDs belonging to the active subject's paper
  function getScopedPaperScore(paper) {
    if (!paper) return 0;
    const validIds = new Set();
    normalizeMcqSection(paper).items.forEach(q => {
      if (q.id) validIds.add(q.id);
    });
    (paper.questions || []).forEach(q => {
      if (q.id) validIds.add(q.id);
    });
    let total = 0;
    validIds.forEach(id => {
      if (paperScores[id] !== undefined && paperScores[id] !== "") {
        const n = Number(paperScores[id]);
        if (!Number.isNaN(n)) total += n;
      }
    });
    return total;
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
      stopPaperTimer();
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
    const paperCount =
      (studyMod.practicePaper?.questions || []).length +
      normalizeMcqSection(studyMod.practicePaper).items.length;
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
      const blob = flattenText([
        ch.title,
        ch.subtitle,
        ch.concepts,
        ch.diagramCaption,
        ch.methodSteps,
        ch.workedExample?.problem,
        ch.workedExample?.steps,
        ch.workedExample?.answer,
        ch.examTraps
      ]).toLowerCase();
      return blob.includes(nq);
    });

    const tocHtml = filtered
      .map(ch => `<li><a href="#${escapeHtml(ch.id)}">${renderBilingual(ch.title, { block: true })}</a></li>`)
      .join("");

    const chaptersHtml = filtered.length
      ? filtered
          .map(
            ch => `
              <details class="note-chapter" id="${escapeHtml(ch.id)}" open>
                <summary>
                  <div>
                    <div class="note-chapter-title">${renderBilingual(ch.title, { block: true })}</div>
                    ${ch.subtitle ? `<div class="note-chapter-sub">${renderBilingual(ch.subtitle, { block: true })}</div>` : ""}
                  </div>
                  <span style="font-size: 0.8rem; color: var(--text-muted); font-weight: 500;">Toggle</span>
                </summary>
                <div class="note-body">
                  ${
                    ch.concepts && ch.concepts.length
                      ? `
                        <div class="note-block">
                          <h4>Core Concepts &amp; Intuition</h4>
                          ${ch.concepts.map(p => `<div class="note-concept-item">${renderBilingual(p, { block: true })}</div>`).join("")}
                        </div>
                      `
                      : ""
                  }
                  ${
                    ch.diagramSvg
                      ? `
                        <figure class="svg-figure" style="margin: 0;">
                          ${ch.diagramSvg}
                          ${ch.diagramCaption ? `<figcaption class="svg-caption">${renderBilingual(ch.diagramCaption, { block: true })}</figcaption>` : ""}
                        </figure>
                      `
                      : ""
                  }
                  ${
                    ch.methodSteps && ch.methodSteps.length
                      ? `
                        <div class="note-block">
                          <h4>Step-by-Step Solving Method</h4>
                          <ol>${ch.methodSteps.map(s => `<li>${renderBilingual(s, { block: true })}</li>`).join("")}</ol>
                        </div>
                      `
                      : ""
                  }
                  ${
                    ch.workedExample
                      ? `
                        <div class="worked-example-box">
                          <h4>Worked Example</h4>
                          <div class="worked-example-problem">${renderBilingual(ch.workedExample.problem, { block: true })}</div>
                          <ol class="worked-example-steps">
                            ${(ch.workedExample.steps || []).map(st => `<li>${renderBilingual(st, { block: true })}</li>`).join("")}
                          </ol>
                          ${
                            ch.workedExample.answer
                              ? `<div class="worked-example-answer"><div class="worked-example-answer-label">Final Answer:</div>${renderBilingual(ch.workedExample.answer, { block: true })}</div>`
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
                          <ul>${ch.examTraps.map(t => `<li>${renderBilingual(t, { block: true })}</li>`).join("")}</ul>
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
  function renderMcqCardInner(q, idx) {
    const picked = paperMcqPicked[q.id];
    const hasPicked = picked !== undefined;
    const opts = (q.options || [])
      .map((opt, optIdx) => {
        let cls = "mcq-option";
        if (hasPicked) {
          if (optIdx === q.correctIndex) cls += " correct";
          else if (optIdx === picked) cls += " wrong";
        }
        return `
          <button type="button" class="${cls}" data-paper-mcq="${escapeHtml(q.id)}" data-opt-idx="${optIdx}">
            <strong>${String.fromCharCode(65 + optIdx)}.</strong> ${renderBilingual(opt)}
          </button>
        `;
      })
      .join("");

    return `
      <div class="paper-q-head">
        <h3 class="paper-q-title">A${q.number ?? idx + 1}. ${renderBilingual(q.topic)}</h3>
        <span class="badge badge-neutral">${q.marks} marks</span>
      </div>
      <p class="paper-q-stem">${renderBilingual(q.stem)}</p>
      <div class="mcq-options">${opts}</div>
      ${
        hasPicked && q.explanation
          ? `<div class="explanation-box"><strong>Solution:</strong> ${renderBilingual(q.explanation)}</div>`
          : ""
      }
    `;
  }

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

    const totalAchieved = getScopedPaperScore(paper);
    const mcq = normalizeMcqSection(paper);

    // Optional Useful Information & Reference Tables box
    let usefulInfoHtml = "";
    const hasUsefulList = Array.isArray(paper.usefulInfo) && paper.usefulInfo.length > 0;
    const hasUsefulRaw = Boolean(paper.usefulInfoHtml);
    if (hasUsefulList || hasUsefulRaw) {
      usefulInfoHtml = `
        <details class="useful-info-panel" data-persist-id="useful-info">
          <summary>Useful Information &amp; Reference Tables / 參考公式及常數</summary>
          <div class="useful-info-body">
            ${
              hasUsefulList
                ? `<ul class="useful-info-list">${paper.usefulInfo.map(line => `<li>${renderBilingual(line)}</li>`).join("")}</ul>`
                : ""
            }
            ${hasUsefulRaw ? `<div class="useful-info-raw">${renderTrustedHtmlWithMath(paper.usefulInfoHtml)}</div>` : ""}
          </div>
        </details>
      `;
    }

    // Optional Deduction Rules warning banner
    let deductionHtml = "";
    if (Array.isArray(paper.deductionRules) && paper.deductionRules.length > 0) {
      deductionHtml = `
        <div class="deduction-rules-box" role="note">
          <h4>Mandatory Marking &amp; Deduction Rules</h4>
          <ul>
            ${paper.deductionRules.map(rule => `<li>${renderBilingual(rule)}</li>`).join("")}
          </ul>
        </div>
      `;
    }

    // Optional Section A (MCQs — ONLY for PHYS 1003)
    let mcqHtml = "";
    if (mcq.items.length > 0) {
      const mcqCards = mcq.items
        .map(
          (q, idx) => `
            <article class="paper-question-card" data-paper-mcq-card="${escapeHtml(q.id)}">
              ${renderMcqCardInner(q, idx)}
            </article>
          `
        )
        .join("");

      const secATitle = mcq.title
        ? renderBilingual(mcq.title)
        : `Section A: Multiple-Choice Questions (${mcq.totalMcqMarks} Marks)`;
      const writtenMarks = (paper.questions || []).reduce((s, q) => s + (Number(q.marks) || 0), 0);
      const secBMarks = paper.totalMarks ? paper.totalMarks - mcq.totalMcqMarks : writtenMarks;

      mcqHtml = `
        <div class="paper-section-banner">${secATitle}</div>
        ${mcq.instructions ? `<p class="paper-section-instructions">${renderBilingual(mcq.instructions)}</p>` : ""}
        ${mcqCards}
        <div class="paper-section-banner">Section B: Written Calculation &amp; Sketching Questions (${secBMarks} Marks)</div>
      `;
    }

    const writtenHtml = (paper.questions || [])
      .map((q, qIdx) => {
        const curScore = paperScores[q.id] !== undefined ? paperScores[q.id] : "";
        const qNum = q.number ?? qIdx + 1;
        const partsHtml = (q.parts || [])
          .map(
            p => `
              <li class="paper-part-item">
                <span class="paper-part-label">${escapeHtml(p.label)}</span>
                <span style="flex: 1;">${renderBilingual(p.text)}</span>
                <span class="paper-part-marks">[${p.marks} marks]</span>
              </li>
            `
          )
          .join("");

        const showSketchPad = q.type === "graph" || Boolean(q.sketchPrompt);
        const activeColor = sketchColors[q.id] || "#0f172a";
        const sketchPadHtml = showSketchPad
          ? `
            <div class="sketch-pad-wrap" data-sketch-wrap="${escapeHtml(q.id)}">
              <div class="sketch-pad-header">
                <span class="sketch-pad-prompt">${
                  q.sketchPrompt
                    ? renderBilingual(q.sketchPrompt)
                    : "Sketch Pad — Draw your FBD, graph, waveform, or region below:"
                }</span>
                <div class="sketch-pad-toolbar">
                  <button type="button" class="btn btn-sm sketch-color-btn ${activeColor === "#0f172a" ? "active" : ""}" data-sketch-q="${escapeHtml(q.id)}" data-sketch-color="#0f172a">Ink</button>
                  <button type="button" class="btn btn-sm sketch-color-btn ${activeColor === "#2563eb" ? "active" : ""}" data-sketch-q="${escapeHtml(q.id)}" data-sketch-color="#2563eb">Blue</button>
                  <button type="button" class="btn btn-sm sketch-color-btn ${activeColor === "#dc2626" ? "active" : ""}" data-sketch-q="${escapeHtml(q.id)}" data-sketch-color="#dc2626">Red</button>
                  <button type="button" class="btn btn-sm" data-sketch-clear="${escapeHtml(q.id)}">Clear</button>
                </div>
              </div>
              <canvas class="sketch-canvas" data-sketch-canvas="${escapeHtml(q.id)}" width="760" height="300"></canvas>
            </div>
          `
          : "";

        return `
          <article class="paper-question-card">
            <div class="paper-q-head">
              <div>
                <h3 class="paper-q-title">Question ${qNum}: ${renderBilingual(q.title)}</h3>
                <div style="margin-top: 4px; display: flex; gap: 6px; flex-wrap: wrap;">
                  <span class="badge badge-ok">${renderBilingual(q.topic)}</span>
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

            <p class="paper-q-stem">${renderBilingual(q.stem)}</p>

            ${
              q.diagramSvg
                ? `
                  <figure class="svg-figure" style="margin: 0 0 14px;">
                    ${q.diagramSvg}
                    ${q.diagramCaption ? `<figcaption class="svg-caption">${renderBilingual(q.diagramCaption)}</figcaption>` : ""}
                  </figure>
                `
                : ""
            }

            <ul class="paper-parts">${partsHtml}</ul>

            ${sketchPadHtml}

            <details class="paper-solution-details" data-persist-id="sol-${escapeHtml(q.id)}">
              <summary>Show Marking Scheme &amp; Step-by-Step Solution</summary>
              <div class="paper-solution-body">
                <ol>
                  ${(q.solution?.steps || []).map(st => `<li>${renderBilingual(st)}</li>`).join("")}
                </ol>
                ${
                  q.solution?.diagramSvg
                    ? `
                      <figure class="svg-figure" style="margin: 12px 0;">
                        ${q.solution.diagramSvg}
                        ${q.solution.diagramCaption ? `<figcaption class="svg-caption">${renderBilingual(q.solution.diagramCaption)}</figcaption>` : ""}
                      </figure>
                    `
                    : ""
                }
                ${
                  q.solution?.finalAnswer
                    ? `<div style="padding-top: 10px; border-top: 1px solid var(--border); font-weight: 600;">Key Answers: ${renderBilingual(q.solution.finalAnswer)}</div>`
                    : ""
                }
              </div>
            </details>
          </article>
        `;
      })
      .join("");

    const timerWarningCls = paperSecondsLeft > 0 && paperSecondsLeft < 600 ? "timer-warning" : "";
    const timerExpiredCls = paperSecondsLeft <= 0 ? "timer-expired" : "";
    const timerStateCls = `${timerWarningCls} ${timerExpiredCls}`.trim();

    return `
      <div class="paper-header-card">
        <div class="paper-header-top">
          <div>
            <h2 style="margin: 0 0 4px; font-size: 1.2rem;">${renderBilingual(paper.title)}</h2>
            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
              <span class="badge badge-ok">${paper.totalMarks || 100} Marks Total</span>
              <span class="badge badge-neutral">Time Allowed: ${paper.durationMinutes || 120} min</span>
              <span class="badge badge-done" id="paperTotalScoreBadge">Your Self-Score: ${totalAchieved} / ${paper.totalMarks || 100}</span>
            </div>
          </div>
          <div class="toolbar-group">
            <div class="paper-timer-box ${timerStateCls}">
              <span id="paperTimerDisplay" class="${timerStateCls}">${formatTimer(paperSecondsLeft)}</span>
              <button id="paperTimerToggle" type="button" class="btn btn-sm btn-primary">${paperTimerRunning ? "Pause" : "Start Timer"}</button>
              <button id="paperTimerReset" type="button" class="btn btn-sm">Reset</button>
            </div>
            <button id="paperScoreReset" type="button" class="btn btn-sm">Reset Score</button>
            <button id="paperToggleAllSol" type="button" class="btn btn-sm">Toggle All Solutions</button>
            <button id="printPaperBtn" type="button" class="btn btn-sm">Print Paper</button>
          </div>
        </div>
        <p class="paper-instructions">${renderBilingual(paper.instructions || "")}</p>
      </div>

      ${usefulInfoHtml}
      ${deductionHtml}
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

  function initSketchPads() {
    document.querySelectorAll(".sketch-canvas[data-sketch-canvas]").forEach(canvas => {
      const qid = canvas.dataset.sketchCanvas;
      if (!qid || typeof canvas.getContext !== "function") return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (paperSketches[qid]) {
        const img = new Image();
        img.onload = () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = paperSketches[qid];
      }

      let drawing = false;
      const getPos = evt => {
        const rect = canvas.getBoundingClientRect();
        const pt = evt.touches && evt.touches[0] ? evt.touches[0] : evt;
        const scaleX = rect.width > 0 ? canvas.width / rect.width : 1;
        const scaleY = rect.height > 0 ? canvas.height / rect.height : 1;
        return {
          x: ((pt.clientX || 0) - rect.left) * scaleX,
          y: ((pt.clientY || 0) - rect.top) * scaleY
        };
      };

      const startDraw = evt => {
        if (evt.button !== undefined && evt.button !== 0) return;
        drawing = true;
        const pos = getPos(evt);
        ctx.beginPath();
        ctx.moveTo(pos.x, pos.y);
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = sketchColors[qid] || "#0f172a";
        ctx.lineTo(pos.x + 0.01, pos.y + 0.01);
        ctx.stroke();
        if (evt.pointerId !== undefined && typeof canvas.setPointerCapture === "function") {
          try {
            canvas.setPointerCapture(evt.pointerId);
          } catch {
            // Ignore capture errors
          }
        }
      };

      const moveDraw = evt => {
        if (!drawing) return;
        if (evt.cancelable) evt.preventDefault();
        const pos = getPos(evt);
        ctx.lineTo(pos.x, pos.y);
        ctx.stroke();
      };

      const endDraw = () => {
        if (!drawing) return;
        drawing = false;
        ctx.closePath();
        try {
          paperSketches[qid] = canvas.toDataURL("image/png");
        } catch {
          // Ignore canvas export errors
        }
      };

      if ("PointerEvent" in window) {
        canvas.addEventListener("pointerdown", startDraw);
        canvas.addEventListener("pointermove", moveDraw);
        canvas.addEventListener("pointerup", endDraw);
        canvas.addEventListener("pointercancel", endDraw);
      } else {
        canvas.addEventListener("mousedown", startDraw);
        canvas.addEventListener("mousemove", moveDraw);
        canvas.addEventListener("mouseup", endDraw);
        canvas.addEventListener("mouseleave", endDraw);
        canvas.addEventListener("touchstart", startDraw, { passive: true });
        canvas.addEventListener("touchmove", moveDraw, { passive: false });
        canvas.addEventListener("touchend", endDraw);
        canvas.addEventListener("touchcancel", endDraw);
      }

      document.querySelectorAll(`.sketch-color-btn[data-sketch-q="${CSS.escape(qid)}"]`).forEach(btn => {
        btn.addEventListener("click", () => {
          sketchColors[qid] = btn.dataset.sketchColor || "#0f172a";
          document.querySelectorAll(`.sketch-color-btn[data-sketch-q="${CSS.escape(qid)}"]`).forEach(b => {
            b.classList.toggle("active", b === btn);
          });
        });
      });

      const clearBtn = document.querySelector(`[data-sketch-clear="${CSS.escape(qid)}"]`);
      if (clearBtn) {
        clearBtn.addEventListener("click", () => {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          delete paperSketches[qid];
        });
      }
    });
  }

  function bindPaperMcqCardEvents(cardEl) {
    if (!cardEl) return;
    cardEl.querySelectorAll("[data-paper-mcq]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = btn.dataset.paperMcq;
        const optIdx = Number(btn.dataset.optIdx);
        paperMcqPicked[qid] = optIdx;
        const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
        const paper = studyMod.practicePaper;
        const mcq = normalizeMcqSection(paper);
        const qIdx = mcq.items.findIndex(item => item.id === qid);
        const q = qIdx >= 0 ? mcq.items[qIdx] : null;
        if (q) {
          paperScores[qid] = optIdx === q.correctIndex ? q.marks : 0;
        }
        savePaperState();

        // Update ONLY this MCQ card & score badge incrementally (preserving canvases & open <details>)
        const targetCard = document.querySelector(`.paper-question-card[data-paper-mcq-card="${CSS.escape(qid)}"]`);
        if (targetCard && q) {
          targetCard.innerHTML = renderMcqCardInner(q, qIdx);
          bindPaperMcqCardEvents(targetCard);
        }
        const badge = document.getElementById("paperTotalScoreBadge");
        if (badge && paper) {
          badge.textContent = `Your Self-Score: ${getScopedPaperScore(paper)} / ${paper.totalMarks || 100}`;
        }
      });
    });
  }

  function bindEvents() {
    // Tab switching
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const nextTab = btn.dataset.tab;
        if (nextTab !== activeTab) {
          if (activeTab === "paper" && nextTab !== "paper") {
            stopPaperTimer();
          }
          activeTab = nextTab;
          renderPage();
        }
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
          stopPaperTimer();
          timerToggle.textContent = "Start Timer";
        } else {
          if (paperSecondsLeft === null || paperSecondsLeft <= 0) {
            const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
            paperSecondsLeft = ((studyMod.practicePaper && studyMod.practicePaper.durationMinutes) || 120) * 60;
            updateTimerDisplay();
          }
          paperTimerRunning = true;
          timerToggle.textContent = "Pause";
          paperTimerInterval = setInterval(() => {
            if (paperSecondsLeft > 0) {
              paperSecondsLeft -= 1;
            }
            updateTimerDisplay();
            if (paperSecondsLeft <= 0) {
              paperSecondsLeft = 0;
              stopPaperTimer();
              const btnNow = document.getElementById("paperTimerToggle");
              if (btnNow) btnNow.textContent = "Start Timer";
            }
          }, 1000);
        }
      });
    }

    const timerReset = document.getElementById("paperTimerReset");
    if (timerReset) {
      timerReset.addEventListener("click", () => {
        stopPaperTimer();
        const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
        paperSecondsLeft = ((studyMod.practicePaper && studyMod.practicePaper.durationMinutes) || 120) * 60;
        const btnNow = document.getElementById("paperTimerToggle");
        if (btnNow) btnNow.textContent = "Start Timer";
        updateTimerDisplay();
      });
    }

    const scoreReset = document.getElementById("paperScoreReset");
    if (scoreReset) {
      scoreReset.addEventListener("click", () => {
        Object.keys(paperScores).forEach(k => delete paperScores[k]);
        Object.keys(paperMcqPicked).forEach(k => delete paperMcqPicked[k]);
        savePaperState();
        const openIds = new Set();
        document.querySelectorAll("#panel-paper details[data-persist-id]").forEach(d => {
          if (d.open) openIds.add(d.dataset.persistId);
        });
        renderPage();
        document.querySelectorAll("#panel-paper details[data-persist-id]").forEach(d => {
          if (openIds.has(d.dataset.persistId)) d.open = true;
        });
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
        if (e.target.value.trim() === "") {
          delete paperScores[qid];
        } else {
          const max = Number(e.target.max) || 100;
          const parsed = Number(e.target.value);
          const val = Number.isNaN(parsed) ? 0 : Math.max(0, Math.min(max, parsed));
          paperScores[qid] = val;
        }
        savePaperState();
        const studyMod = (window.SUBJECT_STUDY && window.SUBJECT_STUDY[subject.id]) || {};
        const paper = studyMod.practicePaper;
        const total = getScopedPaperScore(paper);
        const maxTotal = paper?.totalMarks || 100;
        const badge = document.getElementById("paperTotalScoreBadge");
        if (badge) badge.textContent = `Your Self-Score: ${total} / ${maxTotal}`;
      });
    });

    bindPaperMcqCardEvents(document.getElementById("panel-paper"));
    initSketchPads();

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
  window.addEventListener("beforeunload", stopPaperTimer);
  initTheme();
  initSwitcher();
  loadPaperState();
  renderPage();
})();
