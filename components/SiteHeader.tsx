"use client"; // runs in the browser so it can tell which page is open

import Link from "next/link";
import { usePathname } from "next/navigation";

// The menu shown at the top of every page. To add a page, add a line here.
const links = [
  { href: "/", label: "Home" },
  { href: "/what-changes", label: "What changes" },
  { href: "/your-dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container">
        <Link href="/" className="site-title">
          IFRS 18 Ready
        </Link>
        <nav className="site-nav" aria-label="Main menu">
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
