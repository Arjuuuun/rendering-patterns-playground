"use client";

import { useEffect, useState } from "react";

function Reviews({ delay }: { delay: number }) {
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let shownAt: number | undefined;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    // LESSON: Wait 200 ms before showing a skeleton for a slow load.
    const skeletonTimer = setTimeout(() => {
      shownAt = Date.now();
      setShowSkeleton(true);
    }, 200);

    // LESSON: Simulate loading reviews, then keep any visible skeleton up for at least 400 ms.
    const loadTimer = setTimeout(() => {
      clearTimeout(skeletonTimer);
      const remaining = shownAt === undefined ? 0 : Math.max(0, 400 - (Date.now() - shownAt));
      finishTimer = setTimeout(() => setReady(true), remaining);
    }, delay);

    return () => {
      clearTimeout(skeletonTimer);
      clearTimeout(loadTimer);
      clearTimeout(finishTimer);
    };
  }, [delay]);

  if (ready) return <section className="reviews"><h2>Reviews</h2><p>“A lovely cup to start the day.”</p></section>;
  if (showSkeleton) return <div className="reviews-skeleton">Loading reviews...</div>;
  return <div className="reviews" />;
}

export default function ReviewTiming() {
  const [delay, setDelay] = useState<number | null>(null);
  const [attempt, setAttempt] = useState(0);

  function loadReviews(nextDelay: number) {
    setDelay(nextDelay);
    setAttempt((previous) => previous + 1);
  }

  return (
    <>
      <button onClick={() => loadReviews(100)}>Load in 100 ms</button>{" "}
      <button onClick={() => loadReviews(300)}>Load in 300 ms</button>{" "}
      <button onClick={() => loadReviews(900)}>Load in 900 ms</button>
      {delay !== null && <Reviews key={attempt} delay={delay} />}
    </>
  );
}
