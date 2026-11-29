import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Little Roastery",
  description: "Coffee roasted with care.",
};

// LESSON: The shared layout uses Link for navigation and reads no request data.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link className="brand" href="/">Little Roastery<span>.</span></Link>
          <nav aria-label="Main navigation">
            <Link href="/">Home</Link>
            <Link href="/beans">Beans</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
