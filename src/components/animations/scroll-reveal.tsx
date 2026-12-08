"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  mobileOnly?: boolean;
};

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
  mobileOnly = false,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    // Desktop uses its CSS entrance animation instead.
    if (mobileOnly && window.innerWidth >= 768) {
      return;
    }

    const rect = element.getBoundingClientRect();

    const isInViewport =
      rect.top < window.innerHeight && rect.bottom > 0;

    if (isInViewport) return;

    element.classList.add("scroll-reveal-pending");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.remove("scroll-reveal-pending");
          element.classList.add("scroll-reveal-visible");
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [mobileOnly]);

  return (
    <div
      ref={elementRef}
      className={`scroll-reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}