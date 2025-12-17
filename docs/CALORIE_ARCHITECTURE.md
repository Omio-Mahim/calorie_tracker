Calorie Tracker - Architecture

Summary:

- Hooks
  - `src/hooks/useCalories.js`: central React Context provider. Manages food entries and settings, persists to `localStorage` with keys `calorie_entries_v1` and `calorie_settings_v1`. Seed example data on first run.

- Utilities
  - `src/utils/dateHelpers.js`: functions to format and parse `YYYY-MM-DD` using local time, plus friendly labels (Today/Yesterday).
  - `src/utils/calorieCalculations.js`: helpers for summing calories and macros and grouping by meal type.

- Components
  - `src/components/FoodEntryForm.jsx`: mobile-first quick logging form. Validates calories and optional macros.
  - `src/components/DailySummary.jsx`: shows calorie progress and macros; uses `FoodList`.
  - `src/components/CalorieProgress.jsx`: visual progress bar; colors indicate under/over goal.
  - `src/components/FoodList.jsx`: grouped view by meal type; delete actions.

- Pages
  - `src/pages/Dashboard.jsx`: daily quick-add + today's summary.
  - `src/pages/History.jsx`: scrollable list of past days and their summaries.
  - `src/pages/Settings.jsx`: edit the daily calorie goal (persisted).

Design notes:
- Everything is centered on food entries and date grouping (no task-like concepts).
- Model uses `YYYY-MM-DD` strings to avoid timezone drift when grouping meals per day.
- LocalStorage persistence keeps the app offline-first; shape is ready for future backend sync.

Next steps / Extensibility:
- Add weekly/monthly aggregation for charts.
- Export/import CSV for portability.
- Add a lightweight backend for user sync and multi-device support.

Notes on recent walkthrough:
- Small UI and accessibility tweaks applied (form ARIA attributes, numeric calories input, delete confirmation, clearer progress wording, improved color contrast and focus outlines).
- Microinteractions added: toast notifications with Undo for deletes, confirmation toasts on add, animated progress bar, and meal-type color accents to improve scanning.
