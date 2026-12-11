import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./enhancements.css";
import "./box-text-fit.css";
import "./nav-text-fit.css";
import "./portrait.css";
import "./word-intro.css";

/*
 * Matches the original <head>: the same title, the same viewport settings (viewport-fit=cover) and the
 * same Google Fonts request. The original's claude:search tag is intentionally not carried over.
 */
export const metadata: Metadata = {
  title: "Archana’s Boxes · Portfolio",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f3eedf", // the page background, so the mobile browser chrome blends in
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        {/* Open the font connections early. The font request itself is unchanged. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;800&family=Instrument+Serif:ital@1&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
