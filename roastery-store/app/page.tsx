import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/footer";

// LESSON: This page is statically rendered at build time.
export default function Home() {
  return (
    <>
      <main className="hero">
        <div className="hero-content">
          <div>
            <p className="eyebrow">Small batches. Good mornings.</p>
            <h1>Thoughtful coffee,<br /><em>every day.</em></h1>
            <p className="intro">We roast lovely coffees from around the world, carefully and simply, for your daily cup.</p>
            <Link className="button" href="/beans">Explore our beans <span>→</span></Link>
          </div>
          {/* LESSON: Reserve the image's aspect ratio and request it with high priority. */}
          <Image className="hero-image" src="/coffee.svg" alt="A cup of coffee" width={600} height={480} fetchPriority="high" loading="eager" />
        </div>
        <section className="lower-section">
          <h2>Roasted with care.</h2>
          <p>Small batches, made for your everyday cup.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
