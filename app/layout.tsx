import type { Metadata, Viewport } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

// The title shown in the browser tab and in search results.
export const metadata: Metadata = {
  title: "IFRS 18 Ready: a practice guide for finance teams",
  description:
    "A small practice site to help a finance team prepare for the move from IAS 1 to IFRS 18.",
};

// Makes the site fit phone screens.
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// Every page is placed between the header and the footer.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>
          <div className="container">{children}</div>
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
