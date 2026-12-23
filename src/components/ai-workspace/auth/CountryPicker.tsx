"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Check, ChevronDown, Search } from "lucide-react";
import { countries, findCountry, flagSrc, popularCountryCodes, type Country } from "@/data/countries";
import { inputClass } from "./fields";

export function Flag({ iso, width = 24 }: { iso: string; width?: number }) {
  return (
    <Image
      src={flagSrc(iso)}
      alt=""
      aria-hidden="true"
      width={width}
      height={Math.round(width * 0.75)}
      unoptimized
      className="block shrink-0 rounded-[3px] object-cover shadow-[0_0_0_1px_rgba(10,14,26,0.16)]"
      style={{ width, height: Math.round(width * 0.75) }}
    />
  );
}

type Props = {
  id: string;
  /** "country": shows the country name. "dial": shows only the flag and the dialling code. */
  variant: "country" | "dial";
  value: string;
  onChange: (iso: string) => void;
  /** ISO codes that cannot be chosen. */
  blocked?: string[];
  invalid?: boolean;
  describedBy?: string;
  /** Accessible name when there is no visible label bound to the trigger. */
  ariaLabel?: string;
  placeholder?: string;
};

type Row = { country: Country; group: "popular" | "all" };

function matches(c: Country, q: string): boolean {
  if (!q) return true;
  const query = q.toLowerCase().trim();
  const digits = query.replace(/^\+/, "");
  if (/^\d+$/.test(digits)) return c.dial.startsWith(digits);
  return c.name.toLowerCase().includes(query) || c.iso.toLowerCase() === query;
}

/**
 * Searchable country list with real flags. Keyboard: Down/Up to move, Enter to choose, Escape to close,
 * or just start typing on the closed button. Works with a screen reader (combobox + listbox).
 */
export default function CountryPicker({ id, variant, value, onChange, blocked = [], invalid, describedBy, ariaLabel, placeholder }: Props) {
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const rows: Row[] = useMemo(() => {
    const popular = popularCountryCodes
      .map((iso) => findCountry(iso))
      .filter((c): c is Country => Boolean(c))
      .filter((c) => matches(c, query))
      .map((country) => ({ country, group: "popular" as const }));
    const q = query.toLowerCase().trim();
    // Names that start with what was typed come first, then names that only contain it.
    const rank = (c: Country) => (q && c.name.toLowerCase().startsWith(q) ? 0 : 1);
    const all = countries
      .filter((c) => matches(c, query))
      .sort((a, b) => rank(a) - rank(b))
      .map((country) => ({ country, group: "all" as const }));
    return query ? all : [...popular, ...all];
  }, [query]);

  const selected = value ? findCountry(value) : undefined;
  const optionId = (r: Row, i: number) => `${id}-opt-${i}-${r.country.iso}`;

  const close = (refocus: boolean) => {
    setOpen(false);
    setQuery("");
    if (refocus) triggerRef.current?.focus();
  };

  const choose = (row: Row | undefined) => {
    if (!row || blocked.includes(row.country.iso)) return;
    onChange(row.country.iso);
    close(true);
  };

  // Close when clicking or tapping outside.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Opens the list on the chosen country, or on the first match when the visitor started typing.
  const openList = (seed = "") => {
    const order = [...popularCountryCodes, ...countries.map((c) => c.iso)];
    setQuery(seed);
    setActive(seed ? 0 : Math.max(0, order.indexOf(value as never)));
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const onSearchKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(rows.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(rows.length - 1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      choose(rows[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close(true);
    } else if (e.key === "Tab") {
      close(false);
    }
  };

  const onTriggerKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openList();
    } else if (e.key.length === 1 && e.key !== " " && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openList(e.key);
    }
  };

  const popoverWidth = variant === "dial" ? "w-[min(21rem,calc(100vw-4.5rem))]" : "w-full";

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={ariaLabel}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={onTriggerKey}
        className={`${inputClass} flex items-center gap-3 text-left ${invalid ? "border-[#d33a3a]" : "border-(--color-line)"} ${
          variant === "dial" ? "px-3.5" : ""
        }`}
      >
        {selected ? (
          <>
            <Flag iso={selected.iso} width={variant === "dial" ? 22 : 26} />
            {variant === "dial" ? (
              <span className="font-label text-[14.5px] font-medium tabular-nums">+{selected.dial}</span>
            ) : (
              <span className="min-w-0 flex-1 truncate">{selected.name}</span>
            )}
          </>
        ) : (
          <span className="min-w-0 flex-1 truncate text-aw-muted/90">{placeholder ?? "Select"}</span>
        )}
        <ChevronDown
          size={17}
          aria-hidden="true"
          className={`ml-auto shrink-0 text-aw-muted transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          className={`aw-pop absolute left-0 top-full z-40 mt-2 overflow-hidden rounded-2xl border border-(--color-line) bg-white shadow-[0_24px_60px_-20px_rgba(20,24,60,0.35),0_2px_6px_rgba(20,24,60,0.06)] ${popoverWidth}`}
        >
          <div className="flex items-center gap-2.5 border-b border-(--color-line) px-4 py-3">
            <Search size={17} aria-hidden="true" className="shrink-0 text-aw-muted" />
            <input
              autoFocus
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={rows[active] ? optionId(rows[active], active) : undefined}
              aria-label="Search countries"
              autoComplete="off"
              spellCheck={false}
              placeholder="Search country or code"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onSearchKey}
              className="w-full bg-transparent text-[15px] text-(--color-ink) outline-none focus-visible:outline-0! placeholder:text-aw-muted"
            />
          </div>
          <ul ref={listRef} id={listId} role="listbox" aria-label="Countries" className="max-h-64 overflow-y-auto overscroll-contain py-1.5">
            {rows.length === 0 && <li className="px-4 py-6 text-center text-[14px] text-aw-muted">No country found.</li>}
            {rows.map((row, i) => {
              const c = row.country;
              const isBlocked = blocked.includes(c.iso);
              const isSelected = c.iso === value;
              const startsAll = !query && row.group === "all" && rows[i - 1]?.group === "popular";
              return (
                <li key={`${row.group}-${c.iso}`} role="presentation">
                  {startsAll && <div className="mx-4 my-1.5 border-t border-(--color-line)" aria-hidden="true" />}
                  {!query && i === 0 && (
                    <p className="px-4 pb-1 pt-1 font-label text-[10.5px] font-medium uppercase tracking-[0.12em] text-aw-muted" aria-hidden="true">
                      Popular
                    </p>
                  )}
                  <div
                    id={optionId(row, i)}
                    data-index={i}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={isBlocked || undefined}
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseMove={() => active !== i && setActive(i)}
                    onClick={() => choose(row)}
                    className={`mx-1.5 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] ${
                      i === active ? "bg-aw-wash" : ""
                    } ${isBlocked ? "cursor-not-allowed opacity-45" : ""}`}
                  >
                    <Flag iso={c.iso} width={24} />
                    <span className="min-w-0 flex-1 truncate text-(--color-ink)">{c.name}</span>
                    {isBlocked ? (
                      <span className="shrink-0 text-[12px] text-aw-muted">Not available yet</span>
                    ) : (
                      <span className="shrink-0 font-label text-[13px] tabular-nums text-aw-muted">+{c.dial}</span>
                    )}
                    {isSelected && <Check size={16} aria-hidden="true" className="shrink-0 text-aw-indigo" strokeWidth={2.6} />}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
