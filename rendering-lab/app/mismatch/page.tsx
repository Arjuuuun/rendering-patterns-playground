import { connection } from "next/server";
import { MismatchExamples } from "./examples";

// LESSON: Generate a fresh timestamp for each request and pass it to the client component.
export default async function MismatchPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  await connection();
  const { mode } = await searchParams;
  const timestamp = Date.now();

  return <MismatchExamples mode={mode === "fixed" ? "fixed" : "buggy"} timestamp={timestamp} />;
}
