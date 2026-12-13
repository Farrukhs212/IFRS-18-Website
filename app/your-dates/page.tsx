import type { Metadata } from "next";
import DatesCalculator from "@/components/DatesCalculator";
import Source from "@/components/Source";

export const metadata: Metadata = { title: "Your dates | IFRS 18 Ready" };

export default function YourDatesPage() {
  return (
    <>
      <h1>Your dates</h1>
      <p className="lead">
        Pick the month your financial year ends. The page shows the first year you must apply
        IFRS 18 and the comparative year you will need to restate.
      </p>

      <DatesCalculator />

      <div className="note">
        <p style={{ marginTop: 0 }}>
          <strong>How this is worked out:</strong> IFRS 18 applies to annual periods beginning on
          or after 1 January 2027. It is applied retrospectively, so comparative information for
          the prior year is restated (in line with IAS 8).
        </p>
        <p>
          <strong>Interim reports:</strong> the new requirements also apply to interim financial
          statements in the first year of application.
        </p>
        <p style={{ marginBottom: 0 }}>
          <strong>Earlier application</strong> is permitted. If you choose to apply IFRS 18 early,
          your dates will be earlier than those shown.
        </p>
      </div>
      <Source ids={["S1", "S4"]} />
    </>
  );
}
