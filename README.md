# Exam Revision Hub

An organized, distraction-free personal website for exam revision. Works directly in your browser (double-click `index.html`) — no build step or server required.

## Project Structure

```text
Exam Plan/
├── index.html          # Main Dashboard (Motivation, Stats, Subject Cards & Exam Timetable)
├── subject.html        # Dedicated Subject Workspace (Slides Viewer, AI Summary, Practice Exercises)
├── css/styles.css      # Clean light & dark theme styling
├── js/
│   ├── storage.js      # Progress tracking (saved automatically in your browser)
│   ├── dashboard.js    # Main page logic
│   └── subject.js      # Subject workspace logic
├── data/
│   ├── quotes.js       # Motivational quotes shown on the main page
│   └── subjects.js     # Exam schedule, slides list, AI summaries, and exercises
└── materials/          # Put your PDF / PowerPoint slides here (one folder per subject)
```

## How to Add Your Real Subjects & Slides

1. Drop your lecture PDFs / PowerPoint files into `materials/<subject-id>/`.
2. Share your exam timetable and slides in chat (or edit `data/subjects.js` directly):
   - Set `EXAM_CONFIG.isSampleData = false`
   - Update each subject's `examDate`, `examTime`, `venue`, and `slides`
   - Add the AI-generated `summary` sections and `exercises`
3. Open `index.html` in your browser to start revising!
