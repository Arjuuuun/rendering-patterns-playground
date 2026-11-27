"use client";

import { useState, type ReactNode } from "react";

// LESSON: Only the interactive copy control needs browser JavaScript.
export function CopyButton({ text }: { text: string }) {
  return <button onClick={() => navigator.clipboard.writeText(text)}>Copy</button>;
}

// LESSON: This client component owns the vote state.
export function HelpfulVote() {
  const [votes, setVotes] = useState(0);
  return <p>Helpful? <button onClick={() => setVotes(votes + 1)}>Yes ({votes})</button></p>;
}

// LESSON: A client component can receive server-rendered content as children.
export function Modal({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <button onClick={() => setOpen(!open)}>{open ? "Close guide" : "Open guide"}</button>
      {open && <div role="dialog" aria-label="Brewing guide">{children}</div>}
    </div>
  );
}
