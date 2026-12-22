"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    __revealLive?: boolean;
  }
}

/**
 * Fades [data-reveal] blocks in once, the first time they scroll into view.
 * The look lives in globals.css; this only marks elements with data-shown.
 * Also watches for content added later (route changes, project filters).
 */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    if (!("IntersectionObserver" in window)) {
      root.classList.remove("reveal-ready");
      return;
    }
    window.__revealLive = true;
    root.classList.add("reveal-ready");

    const pending = new Set<Element>();
    const show = (el: Element) => {
      el.setAttribute("data-shown", "");
      io.unobserve(el);
      pending.delete(el);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // In view, or already scrolled past (e.g. a fast scroll before the page finished loading)
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) show(e.target);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 }
    );
    const track = (el: Element) => {
      pending.add(el);
      io.observe(el);
    };
    const watch = (scope: ParentNode) => scope.querySelectorAll("[data-reveal]:not([data-shown])").forEach(track);
    watch(document);

    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches("[data-reveal]:not([data-shown])")) track(n);
          watch(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // A very fast scroll (scrollbar drag, End key) can carry a block from below the screen to
    // above it between two frames, so the observer never reports it. Once per frame while
    // scrolling, show anything already scrolled past.
    let queued = false;
    const onScroll = () => {
      if (queued || pending.size === 0) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        for (const el of pending) {
          if (!el.isConnected) pending.delete(el);
          else if (el.getBoundingClientRect().bottom < 0) show(el);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return null;
}
