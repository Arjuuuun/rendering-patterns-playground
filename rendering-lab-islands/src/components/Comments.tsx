import { useState } from "preact/hooks";

// LESSON: The crash happens only in the browser so static HTML can still be served.
export default function Comments() {
  const [likes, setLikes] = useState(0);
  if (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("crash") === "1") {
    throw new Error("Comments island crashed intentionally");
  }
  return <section><h2>Comments</h2><p>Lovely, fruity coffee.</p><button onClick={() => setLikes(likes + 1)}>Like ({likes})</button></section>;
}
