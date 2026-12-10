import type { Metadata, Viewport } from "next";
import "./globals.css";

/*
 * Matches the original <head>: the same title, the same viewport settings (viewport-fit=cover) and the
 * same Google Fonts request. The original's claude:search tag is intentionally not carried over.
 */
export const metadata: Metadata = {
  title: "Archana Kedia · Social Media Manager",
  description: "Portfolio of Archana Kedia, social media manager in Kolkata: strategy, content and brand management.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;800&family=Instrument+Serif:ital@1&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
