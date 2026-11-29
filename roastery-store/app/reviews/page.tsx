import { Suspense } from "react";
import Footer from "@/components/footer";

// LESSON: Render on each request so the slow section can stream each time.
export const dynamic = "force-dynamic";

// LESSON: The delay represents a slow source of reviews.
async function Reviews() {
  await new Promise((resolve) => setTimeout(resolve, 900));

  return (
    <section className="reviews" aria-label="Reviews">
      <h2>Reviews</h2>
      <p>“A lovely cup to start the day.”</p>
      <p>“Rich, smooth, and easy to brew.”</p>
    </section>
  );
}

export default function ReviewsPage() {
  return (
    <>
      <main className="page">
        <h1>What people say.</h1>
        {/* LESSON: Suspense shows the skeleton until Reviews is ready. */}
        <Suspense fallback={<div className="reviews-skeleton">Loading reviews...</div>}>
          <Reviews />
        </Suspense>
        <p>Thanks for sharing a cup with us.</p>
      </main>
      <Footer />
    </>
  );
}
