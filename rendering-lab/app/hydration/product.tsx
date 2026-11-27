"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    hydrationStartedAt: number;
    pageHydrated: boolean;
    beforeHydrationClicks: number;
  }
}

// LESSON: This client component is rendered as HTML and then hydrated in the browser.
export function Gallery() {
  return <div className="gallery" aria-label="Coffee bag illustration"><div className="bag">GUJI<br />NATURAL</div></div>;
}

// LESSON: React attaches this click handler during hydration.
export function BuyBox() {
  const [count, setCount] = useState(0);
  // LESSON: Stop counting early taps once the buy button has hydrated.
  useEffect(() => {
    window.pageHydrated = true;
  }, []);
  // LESSON: The inline script owns the early-click message before hydration.
  return (
    <section className="buy-box">
      <p>ETHIOPIA · WHOLE BEAN</p>
      <h1>Guji Natural</h1>
      <p>250 g · $18</p>
      <button id="add-to-cart" onClick={() => setCount(count + 1)}>Add to cart</button>
      <p>Cart: {count}</p>
      <p id="early-clicks" suppressHydrationWarning />
    </section>
  );
}

// LESSON: The same deterministic reviews render on the server and in the browser.
const reviews = Array.from({ length: 40 }, (_, index) => ({
  id: index + 1,
  text: ["Bright and fruity.", "A lovely everyday cup.", "Sweet and smooth."][index % 3],
}));

export function Reviews() {
  // LESSON: This browser-only work blocks the main thread during hydration.
  if (typeof window !== "undefined") {
    const start = performance.now();
    while (performance.now() - start < 1500) {
      // Intentionally busy-wait.
    }
  }

  return (
    <section>
      <h2>Reviews</h2>
      <HydrationStatus />
      {reviews.map((review) => <p key={review.id}>Review {review.id}: {review.text}</p>)}
    </section>
  );
}

// LESSON: This effect runs after the streamed reviews have hydrated.
export function HydrationStatus() {
  useEffect(() => {
    const status = document.getElementById("hydration-status");
    if (status) status.textContent = `Hydrated at ${Math.round(performance.now() - window.hydrationStartedAt)} ms`;
  }, []);

  return <p id="hydration-status" />;
}
