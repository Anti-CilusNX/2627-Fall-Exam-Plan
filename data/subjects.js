// ============================================================================
// EXAM REVISION DATA AGGREGATOR
// Combines the per-subject modules in exam-date order.
// ============================================================================

window.EXAM_CONFIG = {
  termTitle: "Final Exam Revision Hub",
  subtitle: "5 Final Exams · Dec 15 – Dec 19, 2026",
  isSampleData: false
};

window.SUBJECT_MODULES = window.SUBJECT_MODULES || {};

window.SUBJECTS = [
  "mech-2020",
  "math-2011",
  "mech-2310",
  "phys-1003",
  "elec-2420"
]
  .map(id => window.SUBJECT_MODULES[id])
  .filter(Boolean);
