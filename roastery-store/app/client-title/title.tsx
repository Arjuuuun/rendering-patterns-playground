"use client";

import { useEffect } from "react";

export default function ClientTitle() {
  // LESSON: This title is set in the browser after the initial HTML arrives.
  useEffect(() => {
    document.title = "Client-side title";
  }, []);

  return <h1>Client title example.</h1>;
}
