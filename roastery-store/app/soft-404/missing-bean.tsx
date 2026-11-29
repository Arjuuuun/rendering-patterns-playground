"use client";

import dynamic from "next/dynamic";

// LESSON: This message appears only in the browser; it cannot change the response status.
const MissingMessage = dynamic(() => import("./missing-message"), { ssr: false });

export default function MissingBean() {
  return <MissingMessage />;
}
