"use client"; // runs in the browser so it can react when the month is changed

import { useState } from "react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// IFRS 18 applies to annual periods beginning on or after 1 January 2027.
const EFFECTIVE_YEAR = 2027;

// Number of days in a month (handles leap years, e.g. 29 February 2028).
// "month" is 1 for January ... 12 for December.
function lastDayOf(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

// Writes a date like "30 June 2028".
function formatDate(day: number, month: number, year: number): string {
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

// A 12-month financial year described by its start and end dates.
type Period = { start: string; end: string };

// Works out a financial year that ends in "yearEndMonth" of "endYear".
function periodEnding(yearEndMonth: number, endYear: number): Period {
  // The year starts on the 1st of the month after the year-end month.
  const startMonth = yearEndMonth === 12 ? 1 : yearEndMonth + 1;
  const startYear = yearEndMonth === 12 ? endYear : endYear - 1;
  return {
    start: formatDate(1, startMonth, startYear),
    end: formatDate(lastDayOf(endYear, yearEndMonth), yearEndMonth, endYear),
  };
}

export default function DatesCalculator() {
  // June is the starting choice because many Pakistani companies use a 30 June year-end.
  const [yearEndMonth, setYearEndMonth] = useState(6);

  // The first year that BEGINS on or after 1 January 2027.
  // December year-end: 1 Jan 2027 to 31 Dec 2027.
  // Any other month: starts in 2027 and ends in 2028.
  const firstEndYear = yearEndMonth === 12 ? EFFECTIVE_YEAR : EFFECTIVE_YEAR + 1;
  const firstYear = periodEnding(yearEndMonth, firstEndYear);
  // The comparative year is the 12 months just before it.
  const comparativeYear = periodEnding(yearEndMonth, firstEndYear - 1);

  return (
    <>
      <label htmlFor="year-end">
        Your financial year ends in:
        <br />
        <select
          id="year-end"
          value={yearEndMonth}
          onChange={(e) => setYearEndMonth(Number(e.target.value))}
        >
          {MONTHS.map((name, i) => (
            <option key={name} value={i + 1}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <ul className="cards two-col" aria-live="polite">
        <li className="card">
          <p className="card-label">Your first IFRS 18 year</p>
          <p className="card-value" data-testid="first-year">
            {firstYear.start} to {firstYear.end}
          </p>
          <p>Your first annual financial statements under IFRS 18 are for the year ending {firstYear.end}.</p>
        </li>
        <li className="card">
          <p className="card-label">Comparative year to restate</p>
          <p className="card-value" data-testid="comparative-year">
            {comparativeYear.start} to {comparativeYear.end}
          </p>
          <p>These prior-year figures are restated under IFRS 18 so they can be shown alongside your first IFRS 18 year.</p>
        </li>
      </ul>
    </>
  );
}
