"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export default function HomeSectionGate({
  children,
}: {
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (!("IntersectionObserver" in window)) {
      setActive(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { rootMargin: "20%" },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={sectionRef}
      className="scroll-section"
      style={{ minHeight: active ? undefined : 900 }}
    >
      {active ? children : null}
    </div>
  );
}
