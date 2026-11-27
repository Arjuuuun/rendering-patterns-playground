import { useState } from "preact/hooks";

// LESSON: client:load hydrates this island as soon as its JavaScript loads.
export default function SearchBox() {
  const [query, setQuery] = useState("");
  return <section><label>Search the guide <input value={query} onInput={(event) => setQuery(event.currentTarget.value)} /></label><p>{query ? `Searching for: ${query}` : "Type to search"}</p></section>;
}
