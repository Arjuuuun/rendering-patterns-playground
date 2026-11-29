import Link from "next/link";
import Footer from "@/components/footer";

// LESSON: Next.js displays this page when notFound() is called.
export default function NotFound() {
  return (
    <>
      <main className="page narrow">
        <p className="eyebrow">404</p>
        <h1>Nothing brewing <em>here.</em></h1>
        <p className="intro">We couldn’t find that page.</p>
        <Link className="back" href="/beans">← Explore our beans</Link>
      </main>
      <Footer />
    </>
  );
}
