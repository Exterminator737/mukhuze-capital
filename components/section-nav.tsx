"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Item = { id: string; label: string };

export default function SectionNav({
  items,
  className,
}: {
  items: Item[];
  className?: string;
}) {
  const [active, setActive] = React.useState(items[0]?.id);

  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-30% 0% -60% 0%", threshold: [0, 0.1, 0.5, 1] }
    );

    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      className={cn("flex gap-6 overflow-x-auto py-3 text-sm", className)}
      aria-label="Section navigation"
    >
      {items.map((i) => {
        const isActive = active === i.id;
        return (
          <a
            key={i.id}
            href={`#${i.id}`}
            className={cn(
              "pb-0.5 border-b-2 border-transparent hover:border-amber-400 text-slate-700 hover:text-slate-900",
              isActive && "border-amber-400 text-slate-900"
            )}
          >
            {i.label}
          </a>
        );
      })}
    </nav>
  );
}
