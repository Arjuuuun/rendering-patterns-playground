"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import type { Bean } from "@/lib/beans";

export default function BeanFilter({ beans, stock }: { beans: Bean[]; stock: number }) {
  const [origin, setOrigin] = useState("All");
  const [isPending, startTransition] = useTransition();
  const origins = ["All", ...beans.map((bean) => bean.origin)];
  const visibleBeans = origin === "All" ? beans : beans.filter((bean) => bean.origin === origin);

  function changeOrigin(nextOrigin: string) {
    // LESSON: Keep the old results visible while this transition is pending.
    startTransition(async () => {
      // LESSON: This delay simulates a slow update so the pending state is visible.
      await new Promise((resolve) => setTimeout(resolve, 700));
      // LESSON: State updates after an await need another transition.
      startTransition(() => setOrigin(nextOrigin));
    });
  }

  return (
    <>
      <label>
        Origin{" "}
        <select value={origin} disabled={isPending} onChange={(event) => changeOrigin(event.target.value)}>
          {origins.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
      </label>
      <div className="bean-grid" style={{ opacity: isPending ? 0.5 : 1 }} aria-busy={isPending}>
        {visibleBeans.map((bean) => (
          <article className="bean-card" key={bean.slug}>
            <p className="origin">{bean.origin}</p>
            <h2><Link href={`/beans/${bean.slug}`}>{bean.name} <span>↗</span></Link></h2>
            <p>{bean.notes}</p>
            <div className="card-bottom"><strong>${bean.price.toFixed(2)}</strong><span>{stock} in stock</span></div>
          </article>
        ))}
      </div>
    </>
  );
}
