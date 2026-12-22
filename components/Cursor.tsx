"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (pointer: fine)", () => {
      const html = document.documentElement;
      html.classList.add("custom-cursor");
      gsap.set(dot.current, { xPercent: -50, yPercent: -50, display: "block" });

      const xTo = gsap.quickTo(dot.current, "x", { duration: 0.3, ease: "power3" });
      const yTo = gsap.quickTo(dot.current, "y", { duration: 0.3, ease: "power3" });
      const move = (e: PointerEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);
      };
      const over = (e: PointerEvent) => {
        const hit = (e.target as HTMLElement).closest("a, button, [data-cursor]");
        gsap.to(dot.current, { width: hit ? 72 : 14, height: hit ? 72 : 14, duration: 0.35, ease: "power3" });
      };

      window.addEventListener("pointermove", move);
      window.addEventListener("pointerover", over);
      return () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerover", over);
        html.classList.remove("custom-cursor");
      };
    });
  });

  return (
    <div
      ref={dot}
      className="pointer-events-none fixed left-0 top-0 z-[95] print:hidden hidden h-[14px] w-[14px] rounded-full bg-paper mix-blend-difference"
      aria-hidden
    />
  );
}
