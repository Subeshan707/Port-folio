"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
// Mobile browsers resize the viewport as the address bar hides; don't recalculate pins for that
ScrollTrigger.config({ ignoreMobileResize: true });

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Web fonts change text heights after first paint: re-measure every trigger once they land
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Smooth-scroll in-page anchors ("#work", or "/#work" while already on the home page).
    // Capture phase, so this runs before next/link turns the click into a navigation.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      if (!a) return;
      const href = a.getAttribute("href")!;
      if (href.startsWith("/#") && window.location.pathname !== "/") return;
      const target = document.querySelector(href.replace(/^\//, ""));
      if (target) {
        e.preventDefault();
        e.stopPropagation();
        lenis.scrollTo(target as HTMLElement, { offset: 0 });
        // Move keyboard focus too (skip link), without the browser's own jump
        const el = target as HTMLElement;
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
        el.focus({ preventScroll: true });
      }
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // On a route change: start the new page at the top, or at its #section, then re-measure triggers
  const firstPath = useRef(true);
  useEffect(() => {
    const lenis = lenisRef.current;
    if (firstPath.current || !lenis) {
      firstPath.current = false;
      return;
    }
    lenis.resize();
    const hash = window.location.hash;
    const jump = () => {
      const target = hash ? document.querySelector(hash) : null;
      if (target) lenis.scrollTo(target as HTMLElement, { immediate: true, force: true });
      else lenis.scrollTo(0, { immediate: true, force: true });
    };
    jump();
    // Pinned sections add scroll space only once ScrollTrigger measures the new page:
    // re-measure, then jump again so "/#contact" lands exactly on Contact.
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      lenis.resize();
      if (hash) jump();
    });
    const late = hash ? window.setTimeout(() => (ScrollTrigger.refresh(), lenis.resize(), jump()), 500) : 0;
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(late);
    };
  }, [pathname]);

  return <>{children}</>;
}
