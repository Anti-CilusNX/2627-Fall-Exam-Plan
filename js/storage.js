// Shared localStorage state & date utilities for Exam Revision Hub
(function () {
  const STORAGE_KEY = "exam_revision_hub_state_v1";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { theme: "light", reviewedSlides: {}, exerciseStatus: {} };
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme || "light",
        reviewedSlides: parsed.reviewedSlides || {},
        exerciseStatus: parsed.exerciseStatus || {}
      };
    } catch {
      return { theme: "light", reviewedSlides: {}, exerciseStatus: {} };
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
    }
  }

  function initTheme() {
    const state = loadState();
    applyTheme(state.theme);
    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = loadState();
        current.theme = current.theme === "dark" ? "light" : "dark";
        saveState(current);
        applyTheme(current.theme);
      });
    }
  }

  function getDaysUntil(dateStr) {
    if (!dateStr) return null;
    const [y, m, d] = dateStr.split("-").map(Number);
    const exam = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((exam - today) / (1000 * 60 * 60 * 24));
  }

  function formatExamDate(dateStr) {
    if (!dateStr) return "TBD";
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString(undefined, {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  }

  function getCountdownBadge(days) {
    if (days === null) return { label: "Date TBD", cls: "badge-neutral" };
    if (days < 0) return { label: "Completed", cls: "badge-done" };
    if (days === 0) return { label: "Exam Today!", cls: "badge-urgent" };
    if (days === 1) return { label: "Tomorrow", cls: "badge-urgent" };
    if (days <= 3) return { label: `In ${days} days`, cls: "badge-urgent" };
    if (days <= 7) return { label: `In ${days} days`, cls: "badge-soon" };
    return { label: `In ${days} days`, cls: "badge-ok" };
  }

  function getSubjectProgress(subject, state) {
    const totalSlides = (subject.slides || []).length;
    const doneSlides = (subject.slides || []).filter(s => state.reviewedSlides[s.id]).length;

    const totalEx = (subject.exercises || []).length;
    const doneEx = (subject.exercises || []).filter(q => state.exerciseStatus[q.id] === "mastered").length;

    const totalItems = totalSlides + totalEx;
    const doneItems = doneSlides + doneEx;
    const pct = totalItems === 0 ? 0 : Math.round((doneItems / totalItems) * 100);

    return { totalSlides, doneSlides, totalEx, doneEx, pct };
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  window.RevisionApp = {
    loadState,
    saveState,
    initTheme,
    getDaysUntil,
    formatExamDate,
    getCountdownBadge,
    getSubjectProgress,
    escapeHtml
  };
})();
