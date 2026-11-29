import Footer from "@/components/footer";
import { getBeans, getStock } from "@/lib/beans";
import BeanFilter from "./bean-filter";

// LESSON: ISR regenerates this page after 10 seconds; real stores would use 60 or more.
export const revalidate = 10;

export default function BeansPage() {
  const beans = getBeans();
  const stock = getStock();

  return (
    <>
      <main className="page">
        <p className="eyebrow">Freshly roasted</p>
        <h1>Meet the <em>beans.</em></h1>
        <p className="intro">A little something for every kind of coffee moment.</p>
        {/* LESSON: Server-rendered data is passed to an interactive client component. */}
        <BeanFilter beans={beans} stock={stock} />
      </main>
      <Footer />
    </>
  );
}
