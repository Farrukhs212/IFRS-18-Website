import type { Metadata } from "next";
import Source from "@/components/Source";
import type { SourceId } from "@/lib/sources";

export const metadata: Metadata = { title: "What changes | IFRS 18 Ready" };

// The five main changes, each in plain words, with the IFRS Foundation page it came from.
const changes: { title: string; text: string[]; sources: SourceId[] }[] = [
  {
    title: "1. Three new categories in the profit or loss statement",
    text: [
      "Income and expenses must be classified into operating, investing and financing categories, plus income taxes and discontinued operations.",
      "Investors told the IASB that profit or loss statements vary too much in structure and content. The categories give every company the same basic shape.",
    ],
    sources: ["S4"],
  },
  {
    title: "2. Two new required subtotals",
    text: [
      "Companies must present two new defined subtotals: operating profit, and profit before financing and income taxes.",
      "These give investors a consistent starting point for comparing companies.",
    ],
    sources: ["S1", "S4"],
  },
  {
    title: "3. Disclosure of management-defined performance measures (MPMs)",
    text: [
      "MPMs are subtotals of income and expenses that are not specified by IFRS Accounting Standards but that a company uses in public communications to show management's view of its performance.",
      "Companies must disclose information about these measures in the notes. IAS 34 was also amended so that MPM information is given in interim financial statements.",
    ],
    sources: ["S1", "S4"],
  },
  {
    title: "4. New principles for grouping information",
    text: [
      "IFRS 18 adds new principles for aggregation and disaggregation, meaning how items are grouped together or split out.",
      "These requirements affect the complete set of financial statements and the notes, not only the profit or loss statement.",
    ],
    sources: ["S1", "S4"],
  },
  {
    title: "5. Limited changes to the statement of cash flows (IAS 7)",
    text: [
      "Under the indirect method, cash flows from operating activities must start from the operating profit subtotal.",
      "For most companies, the choices for interest and dividends are removed: dividends and interest paid are generally financing cash flows, and dividends and interest received are generally investing cash flows.",
    ],
    sources: ["S4"],
  },
];

export default function WhatChangesPage() {
  return (
    <>
      <h1>What changes</h1>
      <p className="lead">
        IFRS 18 does not change how items are measured. It changes how they are presented and
        disclosed. These are the five main changes.
      </p>
      <Source ids={["S4"]} />

      <ul className="cards">
        {changes.map((change) => (
          <li className="card" key={change.title}>
            <h2>{change.title}</h2>
            {change.text.map((sentence) => (
              <p key={sentence}>{sentence}</p>
            ))}
            <Source ids={change.sources} />
          </li>
        ))}
      </ul>
    </>
  );
}
