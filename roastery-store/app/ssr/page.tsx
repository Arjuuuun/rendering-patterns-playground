import Footer from "@/components/footer";

// LESSON: Render this route on the server for every request.
export const dynamic = "force-dynamic";

export default function SsrPage() {
  return (
    <>
      <main className="page">
        <h1>Freshly rendered.</h1>
      </main>
      <Footer />
    </>
  );
}
