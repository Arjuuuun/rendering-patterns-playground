import { atom } from "nanostores";

// LESSON: Separate islands can subscribe to the same browser-side store.
export const savedCount = atom(0);
