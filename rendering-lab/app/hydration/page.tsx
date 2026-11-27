import { Suspense } from "react";
import { connection } from "next/server";
import { BuyBox, Gallery, Reviews } from "./product";

// LESSON: Wait for each request so the delayed reviews can stream from the server.
export default async function HydrationPage() {
  await connection();

  return (
    <main>
      <p className="brand">SMALL BATCH COFFEE</p>
      <div className="product">
        <Gallery />
        <BuyBox />
      </div>
      {/* LESSON: The server can send this fallback while reviews are being prepared. */}
      <Suspense fallback={<p>Loading reviews...</p>}>
        <DelayedReviews />
      </Suspense>
    </main>
  );
}

// LESSON: This server-side delay stands in for a slow reviews request.
async function DelayedReviews() {
  await new Promise((resolve) => setTimeout(resolve, 3000));
  return <Reviews />;
}
