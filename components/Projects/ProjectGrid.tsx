"use client";

import { type ReactNode, useEffect, useRef } from "react";
import styles from "./Projects.module.css";

export default function ProjectGrid({ children }: { children: ReactNode }) {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = grid.current?.querySelectorAll(":scope > article");
    if (!cards || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach(({ target }, index) => {
            const card = target as HTMLElement;
            card.style.setProperty(
              "--entrance-delay",
              `${Math.min(index, 3) * 75}ms`
            );
            card.dataset.entered = "true";
            observer.unobserve(card);
          });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={grid} className={styles.grid}>
      {children}
    </div>
  );
}
