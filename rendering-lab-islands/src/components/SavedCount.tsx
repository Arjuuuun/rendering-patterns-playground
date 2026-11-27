import { useStore } from "@nanostores/preact";
import { savedCount } from "../stores/saved";

// LESSON: This island subscribes to the store shared with SaveButton.
export default function SavedCount() {
  const count = useStore(savedCount);
  return <span>Saved: {count}</span>;
}
