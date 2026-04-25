"use client";

import { useEffect, useRef } from "react";

/**
 * Wraps children with a scroll-reveal animation.
 * Uses IntersectionObserver for performant, GPU-accelerated reveals.
 *
 * @param {object} props
 * @param {"fade-up"|"fade-in"|"fade-left"|"fade-right"|"scale-in"} props.variant
 * @param {number} props.delay  — stagger delay in ms (default 0)
 * @param {number} props.threshold — 0-1 visibility trigger (default 0.15)
 * @param {string} props.className — extra classes
 */
export default function ScrollReveal({
  children,
  variant = "fade-up",
  delay = 0,
  threshold = 0.15,
  className = "",
  as: Tag = "div",
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      className={`scroll-reveal sr-${variant} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}
