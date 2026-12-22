"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { profile, projects } from "@/lib/data";
import { notes } from "@/lib/notes";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

/** Open from anywhere: Ctrl+K / ⌘K, or dispatch this event (the nav button does). */
export const OPEN_COMMAND_MENU = "open-command-menu";

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const router = useRouter();
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);

  // Every open starts with an empty search
  const openRef = useRef(false);
  useEffect(() => {
    openRef.current = open;
  }, [open]);
  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);
  const show = useCallback(() => {
    setQuery("");
    setActive(0);
    setOpen(true);
  }, []);

  // Go to a route, or smooth-scroll to a home section when already on the home page
  const go = useCallback(
    (href: string, back = false) => {
      close();
      if (href.startsWith("/#") && pathname === "/") {
        // A real anchor click lets SmoothScroll (Lenis) handle the scroll
        const a = document.createElement("a");
        a.href = href;
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        router.push(href, { transitionTypes: [back || href.startsWith("/#") || href === "/" ? "nav-back" : "nav-forward"] });
      }
    },
    [close, pathname, router]
  );

  const openExternal = useCallback(
    (url: string) => {
      close();
      window.open(url, "_blank", "noopener,noreferrer");
    },
    [close]
  );

  const items = useMemo<Item[]>(
    () => [
      { id: "home", group: "Go to", label: "Home", run: () => go(pathname === "/" ? "/#top" : "/", true) },
      { id: "work", group: "Go to", label: "Work", run: () => go("/#work") },
      { id: "activity", group: "Go to", label: "Activity · GitHub & LeetCode", run: () => go("/#activity") },
      { id: "path", group: "Go to", label: "Path · education & hackathons", run: () => go("/#path") },
      { id: "certs", group: "Go to", label: "Certifications", run: () => go("/#certs") },
      { id: "contact", group: "Go to", label: "Contact", run: () => go("/#contact") },
      { id: "resume", group: "Go to", label: "Résumé", hint: "printable", run: () => go("/resume") },
      { id: "notes", group: "Go to", label: "Notes", run: () => go("/notes") },
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: "Projects",
        label: p.title,
        hint: `${p.categories.join(" · ")} · ${p.year}`,
        run: () => go(`/work/${p.slug}`),
      })),
      ...notes.map((n) => ({ id: `n-${n.slug}`, group: "Notes", label: n.title, hint: `${n.read} min`, run: () => go(`/notes/${n.slug}`) })),
      {
        id: "copy",
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        run: () => {
          navigator.clipboard?.writeText(profile.email).then(
            () => {
              setCopied(true);
              setTimeout(() => {
                setCopied(false);
                close();
              }, 900);
            },
            () => close()
          );
        },
      },
      { id: "mail", group: "Actions", label: "Send an email", run: () => {
          close();
          window.location.href = `mailto:${profile.email}`;
        },
      },
      { id: "gh", group: "Links", label: "GitHub", hint: "↗", run: () => openExternal(profile.github) },
      { id: "li", group: "Links", label: "LinkedIn", hint: "↗", run: () => openExternal(profile.linkedin) },
      { id: "lc", group: "Links", label: "LeetCode", hint: "↗", run: () => openExternal(profile.leetcode) },
    ],
    [go, openExternal, close, pathname]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const words = q.split(/\s+/);
    return items.filter((i) => {
      const hay = `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [items, query]);

  // Keyboard shortcut + open event
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (openRef.current) close();
        else show();
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMAND_MENU, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMAND_MENU, onOpen);
    };
  }, [close, show]);

  // Open/close: focus management + entrance animation
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => input.current?.focus());
      gsap.fromTo(panel.current, { y: 24, opacity: 0, scale: 0.98 }, { y: 0, opacity: 1, scale: 1, duration: 0.4, ease: "expo.out" });
      gsap.fromTo(".cmd-backdrop", { opacity: 0 }, { opacity: 1, duration: 0.3 });
    } else {
      returnFocus.current?.focus?.();
    }
  }, [open]);

  // Keep the highlighted row visible
  useEffect(() => {
    list.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a + 1) % filtered.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (filtered.length ? (a - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    } else if (e.key === "Tab") {
      e.preventDefault(); // focus stays in the dialog
    }
  };

  if (!open) return null;

  let lastGroup = "";
  return (
    <div className="fixed inset-0 z-[96] flex items-start justify-center px-4 pt-[12vh] print:hidden" data-lenis-prevent onKeyDown={onKeyDown}>
      <div className="cmd-backdrop absolute inset-0 bg-ink/70 backdrop-blur-sm" onClick={close} aria-hidden />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Quick menu"
        className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-paper/15 bg-ink text-paper shadow-[0_40px_120px_-20px_rgba(0,0,0,.8)]"
      >
        <div className="flex items-center gap-3 border-b border-paper/15 px-5">
          <span className="font-sans font-medium text-signal-light" aria-hidden>
            →
          </span>
          <input
            ref={input}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Jump to a project, note, section…"
            aria-label="Search the site"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-list"
            aria-activedescendant={filtered[active] ? `cmd-${filtered[active].id}` : undefined}
            className="w-full bg-transparent py-5 text-lg text-paper outline-none placeholder:text-paper/35"
          />
          <kbd className="shrink-0 rounded border border-paper/20 px-1.5 py-0.5 font-sans font-medium text-[10px] text-paper/50">ESC</kbd>
        </div>

        <ul ref={list} id="cmd-list" role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto py-2">
          {filtered.length === 0 && <li className="px-5 py-8 text-center font-sans font-medium text-xs uppercase tracking-widest text-paper/40">No matches</li>}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {header && <p className="px-5 pb-1 pt-3 font-sans font-medium text-[10px] uppercase tracking-widest text-paper/40">{header}</p>}
                <div
                  id={`cmd-${item.id}`}
                  role="option"
                  aria-selected={i === active}
                  data-index={i}
                  onMouseMove={() => setActive(i)}
                  onClick={() => item.run()}
                  className={`mx-2 flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 transition-colors ${
                    i === active ? "bg-signal-light text-ink" : "text-paper/85"
                  }`}
                >
                  <span className="truncate">{item.id === "copy" && copied ? "Copied ✓" : item.label}</span>
                  {item.hint && (
                    <span className={`shrink-0 truncate font-sans font-medium text-[11px] ${i === active ? "text-ink/70" : "text-paper/40"}`}>{item.hint}</span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex justify-between gap-4 border-t border-paper/15 px-5 py-3 font-sans font-medium text-[10px] uppercase tracking-widest text-paper/40">
          <span>↑ ↓ to move · Enter to open</span>
          <span>Ctrl K / ⌘K</span>
        </div>
      </div>
    </div>
  );
}
