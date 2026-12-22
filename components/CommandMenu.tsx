"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { profile, projects } from "@/lib/data";
import { notes } from "@/lib/notes";

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

/** Open from anywhere: Ctrl+K / ⌘K, or dispatch this event. */
export const OPEN_COMMAND_MENU = "open-command-menu";

export default function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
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
        // A real anchor click scrolls smoothly (CSS scroll-behavior) and updates the hash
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
      { id: "about", group: "Go to", label: "About", run: () => go("/#about") },
      { id: "work", group: "Go to", label: "Projects", run: () => go("/#work") },
      { id: "activity", group: "Go to", label: "Activity · GitHub & LeetCode", run: () => go("/#activity") },
      { id: "skills", group: "Go to", label: "Skills", run: () => go("/#skills") },
      { id: "path", group: "Go to", label: "Experience · education & hackathons", run: () => go("/#path") },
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

  // Open/close: focus management
  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement | null;
      requestAnimationFrame(() => input.current?.focus());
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
    <div className="fixed inset-0 z-[96] flex items-start justify-center px-4 pt-[12vh] print:hidden" onKeyDown={onKeyDown}>
      <div className="animate-fade absolute inset-0 bg-ink/40" onClick={close} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Quick menu"
        className="animate-pop relative w-full max-w-xl overflow-hidden rounded-xl border border-line bg-white text-ink shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-5">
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
            className="w-full bg-transparent py-4 text-base text-ink outline-none placeholder:text-muted"
          />
          <kbd className="shrink-0 rounded border border-line px-1.5 py-0.5 text-xs text-muted">Esc</kbd>
        </div>

        <ul ref={list} id="cmd-list" role="listbox" aria-label="Results" className="max-h-[55vh] overflow-y-auto py-2">
          {filtered.length === 0 && <li className="px-5 py-8 text-center text-sm text-muted">No matches</li>}
          {filtered.map((item, i) => {
            const header = item.group !== lastGroup ? item.group : null;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {header && <p className="px-5 pb-1 pt-3 text-xs font-semibold text-muted">{header}</p>}
                <div
                  id={`cmd-${item.id}`}
                  role="option"
                  aria-selected={i === active}
                  data-index={i}
                  onMouseMove={() => setActive(i)}
                  onClick={() => item.run()}
                  className={`mx-2 flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2 text-sm ${
                    i === active ? "bg-paper-2 text-ink" : "text-ink/80"
                  }`}
                >
                  <span className="truncate">{item.id === "copy" && copied ? "Copied" : item.label}</span>
                  {item.hint && (
                    <span className="shrink-0 truncate text-xs text-muted">{item.hint}</span>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex justify-between gap-4 border-t border-line px-5 py-2.5 text-xs text-muted">
          <span>↑ ↓ to move · Enter to open</span>
          <span>Ctrl K / ⌘K</span>
        </div>
      </div>
    </div>
  );
}
