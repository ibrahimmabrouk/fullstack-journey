import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import ThemeToggle from "./components/ThemeToggle";
import "./globals.css";

// next/font downloads and self-hosts these fonts at build time — no
// request to Google Fonts happens in the visitor's browser, which is
// both faster and more private than a <link> tag pointing at Google.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// Next.js reads this exported `metadata` object and generates the
// <title> and <meta> tags for every page automatically. Change the
// values below - you don't touch any <head> markup by hand.
export const metadata: Metadata = {
  title: "Ibrahim Mabrouk - Full Stack Developer",
  description:
    "Personal portfolio documenting a 12-month journey to becoming a full stack developer.",
};

// This component wraps every page in the app. `children` is whatever
// page.tsx renders for the current route — right now that's only
// app/page.tsx, but if you later add app/blog/page.tsx, this same
// layout (and its fonts, its <html> tag) wraps that page too.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <header>
          <nav>
            <div className="nav__links">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
            </div>
            <ThemeToggle />
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
