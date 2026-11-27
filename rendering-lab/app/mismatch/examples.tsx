"use client";

import { useEffect, useId, useState } from "react";

type Props = { mode: "buggy" | "fixed"; timestamp: number };

function pickupStatus(date: Date) {
  const hour = date.getUTCHours();
  return hour >= 3 && hour < 12 ? "open" : "closed";
}

export function MismatchExamples({ mode, timestamp }: Props) {
  return (
    <main>
      <p className="brand">SMALL BATCH COFFEE</p>
      <h1>Guji Natural</h1>
      <p>250 g · $18</p>
      <p>Mode: {mode}</p>
      <p><a href="/mismatch?mode=buggy">Buggy</a> · <a href="/mismatch?mode=fixed">Fixed</a></p>
      {mode === "buggy" ? <BuggyExamples /> : <FixedExamples timestamp={timestamp} />}
    </main>
  );
}

function BuggyExamples() {
  // LESSON: Separate clocks can disagree across server and browser renders.
  const now = new Date();
  // LESSON: The default time zone can differ between server and browser.
  const localTime = now.toLocaleTimeString();
  // LESSON: Random values can give the server and browser different IDs.
  const randomId = `coffee-${Math.random()}`;
  // LESSON: Browser storage is unavailable during the server render.
  const theme = typeof window === "undefined" ? "light" : localStorage.getItem("theme") || "light";

  // LESSON: A div inside a paragraph is repaired by the browser before hydration.
  return (
    <section>
      <p>Pickup {pickupStatus(now)}</p>
      <p>Local time: {localTime}</p>
      <p id={randomId}>Product ID: {randomId}</p>
      <p>Theme: {theme}</p>
      <p><div>Freshly roasted coffee</div></p>
    </section>
  );
}

function FixedExamples({ timestamp }: { timestamp: number }) {
  // LESSON: Both renders use the same request timestamp.
  const requestTime = new Date(timestamp);
  // LESSON: An explicit time zone makes the displayed time consistent.
  const time = requestTime.toLocaleTimeString("en-IN", { timeZone: "Asia/Kolkata" });
  // LESSON: useId creates an ID that matches during hydration.
  const id = useId();
  // LESSON: Start with matching HTML, then read browser storage in an effect.
  const [theme, setTheme] = useState("light");
  useEffect(() => {
    setTheme(localStorage.getItem("theme") || "light");
  }, []);

  // LESSON: A div is valid inside a section.
  return (
    <section>
      <p>Pickup {pickupStatus(requestTime)}</p>
      <p>Time in Kolkata: {time}</p>
      <p id={id}>Product ID: {id}</p>
      <p>Theme: {theme}</p>
      <div>Freshly roasted coffee</div>
      <LiveAge timestamp={timestamp} />
    </section>
  );
}

function LiveAge({ timestamp }: { timestamp: number }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  // LESSON: Only this intentionally changing text suppresses a hydration mismatch warning.
  return <p suppressHydrationWarning>{Math.max(0, Math.floor((now - timestamp) / 1000))} seconds ago</p>;
}
