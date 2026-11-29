import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Footer from "@/components/footer";
import { getBean, getBeans, getStock } from "@/lib/beans";

// LESSON: These bean pages use ISR; real stores would use 60 seconds or more.
export const revalidate = 10;

// LESSON: Generate a page for each known slug at build time.
export function generateStaticParams() {
  return getBeans().map((bean) => ({ slug: bean.slug }));
}

// LESSON: Generate metadata on the server from the bean's route parameter.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const bean = getBean(slug);
  if (!bean) notFound();

  const title = `${bean.name} | Little Roastery`;
  const description = `${bean.origin} coffee with notes of ${bean.notes}.`;
  return { title, description, openGraph: { title, description } };
}

export default async function BeanPage({ params }: { params: Promise<{ slug: string }> }) {
  // LESSON: Route parameters are asynchronous in this Next.js version.
  const { slug } = await params;
  const bean = getBean(slug);

  // LESSON: notFound() produces the route's 404 response for an unknown bean.
  if (!bean) notFound();

  return (
    <>
      <main className="page narrow">
        <Link className="back" href="/beans">← All beans</Link>
        <p className="eyebrow">{bean.origin}</p>
        <h1>{bean.name}<em>.</em></h1>
        <p className="intro">{bean.notes}</p>
        <div className="detail"><strong>${bean.price.toFixed(2)}</strong><span>{getStock()} in stock</span></div>
      </main>
      <Footer />
    </>
  );
}
