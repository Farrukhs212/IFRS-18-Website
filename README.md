# IFRS 18 Ready

A small practice website that helps a finance team in Pakistan prepare for the move from
**IAS 1** to **IFRS 18 _Presentation and Disclosure in Financial Statements_**.

> This is a practice site and not professional advice.

## What is on the site

| Page | What it does |
|---|---|
| **Home** (`/`) | What IFRS 18 is, with four key facts: when it was issued, the effective date, what it replaces and how it is applied. |
| **What changes** (`/what-changes`) | The five main changes, each in two or three plain sentences. |
| **Your dates** (`/your-dates`) | Pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate. |
| **Checklist** (`/checklist`) | Eight transition tasks you can tick, with a count of tasks done. Ticks are saved only in your own browser. |

Every page has the same menu at the top and the same note at the bottom.

There is no database, no sign-in, no passwords or secret keys, and the site sends no data anywhere.

## How to run it on your computer

1. Install **Node.js** (the "LTS" version) from <https://nodejs.org>. This is a one-time step.
2. Open a terminal in this folder. In VS Code use **Terminal → New Terminal**. In Windows, right-click
   the folder and choose **Open in Terminal**.
3. Download the building blocks the site needs (one time, and again after they change):

   ```
   npm install
   ```

4. Start the site:

   ```
   npm run dev
   ```

5. Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the terminal to stop it.

Other useful commands:

- `npm run lint` checks the code for common mistakes.
- `npm run build` builds the finished site, the same way Vercel will.

## How to change the colours

All colours live in **one place**: the top of [`app/globals.css`](app/globals.css).

```css
:root {
  --brand: #14532d;        /* Main colour: header, headings, buttons (dark green) */
  --brand-dark: #0b3a1e;   /* Darker shade: link hover, button hover */
  --brand-soft: #e8f3ec;   /* Pale tint: highlighted boxes and the current menu item */
  --on-brand: #ffffff;     /* Text that sits on top of the main colour */
  --background: #ffffff;   /* Page background (white) */
  ...
}
```

Change a colour code, for example `--brand: #1e3a8a;` for dark blue, save the file, and the
whole site changes. While `npm run dev` is running, the browser updates on its own.
The pages never set colours themselves. They only use these names, so this one file controls the
whole theme. Keep text and background colours different enough to read easily on a phone.

## Where the facts come from

Every fact on the site comes from the IFRS Foundation's own pages, and each fact shows its
source link on the page:

- **S1**: IFRS 18 standard page: <https://www.ifrs.org/issued-standards/list-of-standards/ifrs-18-presentation-and-disclosure-in-financial-statements/>
- **S2**: Primary Financial Statements project page: <https://www.ifrs.org/projects/completed-projects/2024/primary-financial-statements/>
- **S3**: IFRS 18 supporting materials: <https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-18/>
- **S4**: IFRS 18 Project Summary, April 2024 (PDF): <https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf>

| Fact | Source |
|---|---|
| Issued 9 April 2024 | S3 (S1 says April 2024) |
| Effective for annual periods beginning on or after 1 January 2027, early application permitted | S1, S2, S4 |
| Replaces IAS 1; unchanged requirements moved into IFRS 18 and other Standards | S1, S4 |
| Applied retrospectively, prior-year comparatives restated (IAS 8); applies to interim reports in the first year | S4 |
| Operating, investing and financing categories, plus income taxes and discontinued operations | S4 |
| Two new subtotals: operating profit, and profit before financing and income taxes | S1, S4 |
| Management-defined performance measures (MPMs) disclosure; IAS 34 amended for interim MPM information | S1, S4 |
| New aggregation and disaggregation principles | S1, S4 |
| IAS 7 changes: indirect method starts from operating profit; interest and dividends classification | S4 |
| IFRS 18 does not change how items are measured | S4 |

The source list used by the site is in [`lib/sources.ts`](lib/sources.ts).

## Where things are (for anyone editing)

- `app/globals.css`: colours (top of file) and layout.
- `app/page.tsx`: Home page text and facts.
- `app/what-changes/page.tsx`: the five changes.
- `app/your-dates/page.tsx` and `components/DatesCalculator.tsx`: the dates page and its calculation.
- `app/checklist/page.tsx` and `components/Checklist.tsx`: the checklist and its eight tasks.
- `components/SiteHeader.tsx` and `components/SiteFooter.tsx`: the menu and the footer note.

## Publishing on Vercel

1. Commit and push this repository with GitHub Desktop.
2. In Vercel, choose **Add New → Project**, import this GitHub repository, and keep the default
   settings. Vercel detects Next.js by itself. No environment variables are needed.
3. Each later push to the `main` branch updates the live site.
