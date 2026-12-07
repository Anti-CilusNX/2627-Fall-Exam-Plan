// Main Dashboard Logic
(function () {
  const {
    loadState,
    initTheme,
    getDaysUntil,
    formatExamDate,
    getCountdownBadge,
    getSubjectProgress,
    escapeHtml
  } = window.RevisionApp;

  const subjects = window.SUBJECTS || [];
  const quotes = window.MOTIVATION_QUOTES || [];
  const config = window.EXAM_CONFIG || {};

  let currentView = "cards"; // "cards" | "table"
  let currentSort = "date";
  let searchQuery = "";
  let quoteIndex = 0;

  function renderHeader() {
    if (config.termTitle) {
      document.title = config.termTitle;
      const titleEl = document.getElementById("siteTitle");
      if (titleEl) titleEl.textContent = config.termTitle;
    }
    if (config.isSampleData) {
      const banner = document.getElementById("sampleBanner");
      if (banner) banner.style.display = "flex";
    }
  }

  function renderQuote(index) {
    if (!quotes.length) return;
    const q = quotes[index % quotes.length];
    document.getElementById("quoteText").textContent = `"${q.text}"`;
    document.getElementById("quoteAuthor").textContent = `— ${q.author}`;
  }

  function initQuotes() {
    if (!quotes.length) return;
    // Pick a deterministic quote for the day, then allow cycling
    const dayOfYear = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
    quoteIndex = dayOfYear % quotes.length;
    renderQuote(quoteIndex);

    document.getElementById("nextQuoteBtn").addEventListener("click", () => {
      quoteIndex = (quoteIndex + 1) % quotes.length;
      renderQuote(quoteIndex);
    });
  }

  function renderStats() {
    const state = loadState();
    let totalSlides = 0;
    let doneSlides = 0;
    let totalEx = 0;
    let doneEx = 0;

    const upcoming = [];

    subjects.forEach(sub => {
      const p = getSubjectProgress(sub, state);
      totalSlides += p.totalSlides;
      doneSlides += p.doneSlides;
      totalEx += p.totalEx;
      doneEx += p.doneEx;

      const days = getDaysUntil(sub.examDate);
      if (days !== null && days >= 0) {
        upcoming.push({ sub, days });
      }
    });

    upcoming.sort((a, b) => a.days - b.days);

    if (upcoming.length > 0) {
      const next = upcoming[0];
      const label = next.days === 0 ? "Today" : next.days === 1 ? "1 day" : `${next.days} days`;
      document.getElementById("statNextExam").textContent = label;
      document.getElementById("statNextExamSub").textContent = `${next.sub.code} · ${next.sub.name}`;
    } else {
      document.getElementById("statNextExam").textContent = "—";
      document.getElementById("statNextExamSub").textContent = "No upcoming exams";
    }

    document.getElementById("statTotalSubjects").textContent = String(subjects.length);
    document.getElementById("statUpcomingCount").textContent = `${upcoming.length} upcoming`;

    const slidePct = totalSlides ? Math.round((doneSlides / totalSlides) * 100) : 0;
    document.getElementById("statSlides").textContent = `${doneSlides} / ${totalSlides}`;
    document.getElementById("statSlidesSub").textContent = `${slidePct}% reviewed`;

    const exPct = totalEx ? Math.round((doneEx / totalEx) * 100) : 0;
    document.getElementById("statExercises").textContent = `${doneEx} / ${totalEx}`;
    document.getElementById("statExercisesSub").textContent = `${exPct}% mastered`;
  }

  function getFilteredAndSortedSubjects() {
    const state = loadState();
    const q = searchQuery.trim().toLowerCase();

    const filtered = subjects.filter(sub => {
      if (!q) return true;
      return (
        sub.name.toLowerCase().includes(q) ||
        sub.code.toLowerCase().includes(q) ||
        (sub.overview || "").toLowerCase().includes(q)
      );
    });

    filtered.sort((a, b) => {
      if (currentSort === "name") {
        return a.name.localeCompare(b.name);
      }
      if (currentSort === "progress") {
        return getSubjectProgress(a, state).pct - getSubjectProgress(b, state).pct;
      }
      // Default: exam date (upcoming soonest first, then completed, then TBD)
      const da = getDaysUntil(a.examDate);
      const db = getDaysUntil(b.examDate);
      const rank = d => (d === null ? 99999 : d < 0 ? 50000 - d : d);
      return rank(da) - rank(db);
    });

    return filtered;
  }

  function renderCards(list, state) {
    const html = list
      .map(sub => {
        const days = getDaysUntil(sub.examDate);
        const badge = getCountdownBadge(days);
        const prog = getSubjectProgress(sub, state);
        const summaryCount = (sub.summary?.sections || []).length;

        return `
          <article class="subject-card" style="--card-accent: ${escapeHtml(sub.accent || "#2563eb")}">
            <div class="subject-card-top">
              <div>
                <div class="subject-code">${escapeHtml(sub.code)}</div>
                <h2 class="subject-name">${escapeHtml(sub.name)}</h2>
              </div>
              <span class="badge ${badge.cls}">${escapeHtml(badge.label)}</span>
            </div>

            <p class="subject-overview">${escapeHtml(sub.overview || "")}</p>

            <div class="exam-meta-box">
              <span class="exam-meta-item"><strong>Date:</strong> ${escapeHtml(formatExamDate(sub.examDate))}</span>
              ${sub.examTime ? `<span class="exam-meta-item"><strong>Time:</strong> ${escapeHtml(sub.examTime)}</span>` : ""}
              ${sub.venue ? `<span class="exam-meta-item"><strong>Venue:</strong> ${escapeHtml(sub.venue)}</span>` : ""}
            </div>

            <div class="progress-row">
              <div class="progress-header">
                <span>Revision Progress</span>
                <strong>${prog.pct}%</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${prog.pct}%"></div>
              </div>
            </div>

            <div class="subject-card-footer">
              <div class="resource-counts">
                <span>${prog.totalSlides} Slides</span>
                <span>${summaryCount} Topics</span>
                <span>${prog.totalEx} Exercises</span>
              </div>
              <a class="btn btn-primary btn-sm" href="subject.html?id=${encodeURIComponent(sub.id)}">
                Open Subject &rarr;
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    return `<div class="subjects-grid">${html}</div>`;
  }

  function renderTimetable(list, state) {
    const rows = list
      .map(sub => {
        const days = getDaysUntil(sub.examDate);
        const badge = getCountdownBadge(days);
        const prog = getSubjectProgress(sub, state);

        return `
          <tr>
            <td>
              <strong>${escapeHtml(formatExamDate(sub.examDate))}</strong><br>
              <span style="font-size: 0.8rem; color: var(--text-muted);">${escapeHtml(sub.examTime || "Time TBD")}</span>
            </td>
            <td><span class="badge ${badge.cls}">${escapeHtml(badge.label)}</span></td>
            <td>
              <span class="dot" style="background: ${escapeHtml(sub.accent || "#2563eb")}"></span>
              <strong>${escapeHtml(sub.code)}</strong> — ${escapeHtml(sub.name)}
            </td>
            <td>${escapeHtml(sub.venue || "TBD")}</td>
            <td>${prog.pct}% (${prog.doneSlides}/${prog.totalSlides} slides · ${prog.doneEx}/${prog.totalEx} ex)</td>
            <td style="text-align: right;">
              <a class="btn btn-sm btn-primary" href="subject.html?id=${encodeURIComponent(sub.id)}">Revise</a>
            </td>
          </tr>
        `;
      })
      .join("");

    return `
      <div class="table-card">
        <table class="timetable">
          <thead>
            <tr>
              <th>Exam Date &amp; Time</th>
              <th>Countdown</th>
              <th>Subject</th>
              <th>Venue</th>
              <th>Progress</th>
              <th style="text-align: right;">Action</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderSubjects() {
    const container = document.getElementById("subjectsContainer");
    const state = loadState();
    const list = getFilteredAndSortedSubjects();

    if (!list.length) {
      container.innerHTML = `<div class="empty-state">No subjects match your filter.</div>`;
      return;
    }

    container.innerHTML =
      currentView === "cards" ? renderCards(list, state) : renderTimetable(list, state);
  }

  function initControls() {
    document.getElementById("searchInput").addEventListener("input", e => {
      searchQuery = e.target.value;
      renderSubjects();
    });

    document.getElementById("sortSelect").addEventListener("change", e => {
      currentSort = e.target.value;
      renderSubjects();
    });

    const cardsBtn = document.getElementById("viewCardsBtn");
    const tableBtn = document.getElementById("viewTableBtn");

    cardsBtn.addEventListener("click", () => {
      currentView = "cards";
      cardsBtn.classList.add("active");
      tableBtn.classList.remove("active");
      renderSubjects();
    });

    tableBtn.addEventListener("click", () => {
      currentView = "table";
      tableBtn.classList.add("active");
      cardsBtn.classList.remove("active");
      renderSubjects();
    });
  }

  // Boot
  initTheme();
  renderHeader();
  initQuotes();
  renderStats();
  initControls();
  renderSubjects();
})();
