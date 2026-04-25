"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const ring = ringRef.current;
    if (!cursor || !ring) return;

    let mx = 0, my = 0, rx = 0, ry = 0;
    let rafId;

    const onMouseMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.style.left = (mx - 4) + "px";
      cursor.style.top = (my - 4) + "px";
    };

    const animRing = () => {
      rx += (mx - rx) * 0.12;
      ry += (my - ry) * 0.12;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      rafId = requestAnimationFrame(animRing);
    };

    const onEnterInteractive = () => {
      cursor.style.transform = "scale(2.5)";
      ring.style.width = "48px";
      ring.style.height = "48px";
    };

    const onLeaveInteractive = () => {
      cursor.style.transform = "scale(1)";
      ring.style.width = "32px";
      ring.style.height = "32px";
    };

    document.addEventListener("mousemove", onMouseMove);
    rafId = requestAnimationFrame(animRing);

    // Observe DOM for interactive elements
    const attachListeners = () => {
      document.querySelectorAll("a, button, .product-card").forEach((el) => {
        el.addEventListener("mouseenter", onEnterInteractive);
        el.addEventListener("mouseleave", onLeaveInteractive);
      });
    };

    attachListeners();
    const observer = new MutationObserver(attachListeners);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div className="cursor" ref={cursorRef} />
      <div className="cursor-ring" ref={ringRef} />
    </>
  );
}
