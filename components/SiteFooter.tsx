import { sources } from "@/lib/sources";

// The note shown at the bottom of every page.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          <strong>This is a practice site and not professional advice.</strong>{" "}
          Always read IFRS 18 itself and take advice for your own company.
        </p>
        <p>Facts on this site come from these IFRS Foundation pages:</p>
        <ul>
          {Object.values(sources).map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
