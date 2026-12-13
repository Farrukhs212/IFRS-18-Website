import Link from "next/link";
import Source from "@/components/Source";
import type { SourceId } from "@/lib/sources";

// The four key facts shown as cards. Each one lists the IFRS Foundation page it came from.
const facts: { label: string; value: string; detail: string; sources: SourceId[] }[] = [
  {
    label: "Issued",
    value: "9 April 2024",
    detail: "Issued by the International Accounting Standards Board (IASB).",
    sources: ["S3", "S1"],
  },
  {
    label: "Effective date",
    value: "1 January 2027",
    detail:
      "Applies to annual reporting periods beginning on or after 1 January 2027. Earlier application is permitted.",
    sources: ["S1", "S2"],
  },
  {
    label: "What it replaces",
    value: "IAS 1",
    detail:
      "Replaces IAS 1 Presentation of Financial Statements. IAS 1 requirements that did not change were moved into IFRS 18 and other Standards.",
    sources: ["S1", "S4"],
  },
  {
    label: "How it is applied",
    value: "Retrospectively",
    detail:
      "Comparative information for the prior year is restated, in line with IAS 8. The new requirements also apply to interim financial statements in the first year.",
    sources: ["S4"],
  },
];

export default function HomePage() {
  return (
    <>
      <h1>What is IFRS 18?</h1>
      <p className="lead">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is the new IFRS
        Accounting Standard on how companies present and disclose information in their financial
        statements. It focuses on the statement of profit or loss.
      </p>
      <Source ids={["S1", "S4"]} />

      <h2 style={{ marginTop: "1.5rem" }}>Four key facts</h2>
      <ul className="cards two-col">
        {facts.map((fact) => (
          <li className="card" key={fact.label}>
            <p className="card-label">{fact.label}</p>
            <p className="card-value">{fact.value}</p>
            <p>{fact.detail}</p>
            <Source ids={fact.sources} />
          </li>
        ))}
      </ul>

      <div className="note">
        Next: read <Link href="/what-changes">what changes</Link>, work out{" "}
        <Link href="/your-dates">your dates</Link>, then use the{" "}
        <Link href="/checklist">checklist</Link>.
      </div>
    </>
  );
}
