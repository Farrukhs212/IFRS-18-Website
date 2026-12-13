"use client"; // runs in the browser so ticks can be saved there

import { useSyncExternalStore } from "react";
import Source from "@/components/Source";
import type { SourceId } from "@/lib/sources";

// The eight transition tasks. Each is based on a requirement from the IFRS Foundation page shown.
const TASKS: { id: string; title: string; detail: string; sources: SourceId[] }[] = [
  {
    id: "categories",
    title: "Map every profit or loss line to a category",
    detail: "Classify each income and expense line as operating, investing or financing (or income taxes / discontinued operations).",
    sources: ["S4"],
  },
  {
    id: "subtotals",
    title: "Build the two new subtotals",
    detail: "Update the profit or loss format to show operating profit, and profit before financing and income taxes.",
    sources: ["S1", "S4"],
  },
  {
    id: "find-mpms",
    title: "Find your management-defined performance measures",
    detail: "List any profit subtotals used in public communications (for example results announcements or investor presentations) that IFRS does not define.",
    sources: ["S1", "S4"],
  },
  {
    id: "mpm-note",
    title: "Draft the MPM disclosure note",
    detail: "Prepare the note that discloses information about each management-defined performance measure.",
    sources: ["S1", "S4"],
  },
  {
    id: "grouping",
    title: "Review how items are grouped",
    detail: "Apply the new aggregation and disaggregation principles across the statements and notes, including large \"other\" lines.",
    sources: ["S1", "S4"],
  },
  {
    id: "cash-flows",
    title: "Update the statement of cash flows",
    detail: "Start the indirect method from operating profit and review where interest and dividends are classified.",
    sources: ["S4"],
  },
  {
    id: "comparatives",
    title: "Restate the comparative year",
    detail: "Prepare the prior-year figures under IFRS 18, as it is applied retrospectively (see Your dates).",
    sources: ["S4"],
  },
  {
    id: "interims",
    title: "Plan the first-year interim reports",
    detail: "The new requirements also apply to interim financial statements in the first year, including MPM information.",
    sources: ["S4"],
  },
];

// The name the ticks are saved under in this browser. Nothing is sent anywhere.
const STORAGE_KEY = "ifrs18-checklist";
const CHANGE_EVENT = "ifrs18-checklist-change";

// ---- Small helpers for saving ticks in this browser (localStorage) ----
function readSaved(): string {
  return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
}

function save(doneIds: string[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(doneIds));
  window.dispatchEvent(new Event(CHANGE_EVENT)); // tell the page to redraw
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange); // another tab changed the ticks
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function parse(saved: string): string[] {
  try {
    const value = JSON.parse(saved);
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function Checklist() {
  // Reads the saved ticks (on the server, before the browser takes over, nothing is ticked).
  const saved = useSyncExternalStore(subscribe, readSaved, () => "[]");
  const doneIds = parse(saved);
  const doneCount = TASKS.filter((t) => doneIds.includes(t.id)).length;

  function toggle(id: string) {
    save(doneIds.includes(id) ? doneIds.filter((d) => d !== id) : [...doneIds, id]);
  }

  return (
    <>
      <p className="progress" aria-live="polite">
        {doneCount} of {TASKS.length} tasks done
      </p>
      <div className="progress-bar" aria-hidden="true">
        <div
          className="progress-bar-fill"
          style={{ width: `${(doneCount / TASKS.length) * 100}%` }}
        />
      </div>

      <ul className="checklist">
        {TASKS.map((task) => {
          const done = doneIds.includes(task.id);
          return (
            <li key={task.id} className={done ? "done" : undefined}>
              <label>
                <input type="checkbox" checked={done} onChange={() => toggle(task.id)} />
                <span>
                  <span className="task-title">{task.title}</span>
                  {task.detail}
                  <Source ids={task.sources} />
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <button type="button" className="button" onClick={() => save([])}>
        Clear all ticks
      </button>
    </>
  );
}
