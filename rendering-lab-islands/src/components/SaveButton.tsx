import { useStore } from "@nanostores/preact";
import { savedCount } from "../stores/saved";

// LESSON: A visible island can update state read by a different island.
export default function SaveButton() {
  const count = useStore(savedCount);
  return <button onClick={() => savedCount.set(count + 1)}>Save article</button>;
}
