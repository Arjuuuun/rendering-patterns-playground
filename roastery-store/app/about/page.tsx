import Footer from "@/components/footer";

// LESSON: This page is statically rendered at build time.
export default function About() {
  return (
    <>
      <main className="page narrow">
        <p className="eyebrow">Our story</p>
        <h1>A little care in<br /><em>every roast.</em></h1>
        <p className="intro">Little Roastery is a small coffee roaster with a simple idea: good coffee makes the everyday a little better.</p>
        <p>We choose distinctive beans and roast them in small batches to bring out the character of each origin.</p>
      </main>
      <Footer />
    </>
  );
}
