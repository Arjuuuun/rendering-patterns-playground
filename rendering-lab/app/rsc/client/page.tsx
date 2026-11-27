import { guide } from "../guide-data";
import { ClientGuide } from "./client-guide";

// LESSON: The server passes data into a client component for client-side rendering.
export default function ClientPage() {
  return <ClientGuide markdown={guide} />;
}
