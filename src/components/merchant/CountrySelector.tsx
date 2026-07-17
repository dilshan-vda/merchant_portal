import { useEffect, useId, useRef, useState } from "react";
import { HiChevronDown, HiMagnifyingGlass } from "react-icons/hi2";
import {
  countries,
  getFlagEmoji,
  type Country,
} from "../../data/countries";

type CountrySelectorProps = {
  selected: Country;
  onSelect: (country: Country) => void;
};

export function CountrySelector({ selected, onSelect }: CountrySelectorProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const filtered = countries.filter((country) => {
    const term = query.trim().toLowerCase();
    if (!term) return true;

    return (
      country.name.toLowerCase().includes(term) ||
      country.dialCode.includes(term) ||
      country.code.toLowerCase().includes(term)
    );
  });

  useEffect(() => {
    if (!open) return;

    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setQuery("");
      }
    }

    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    }

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    searchRef.current?.focus();

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  function handleSelect(country: Country) {
    onSelect(country);
    setOpen(false);
    setQuery("");
  }

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        className="flex items-center gap-1.5 border-r border-slate-200/60 px-3.5 py-3.5 text-sm font-medium text-slate-700 transition-colors hover:bg-white/60"
      >
        <span className="text-base leading-none" aria-hidden="true">
          {getFlagEmoji(selected.code)}
        </span>
        <span>{selected.dialCode}</span>
        <HiChevronDown
          className={`size-4 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className="absolute top-[calc(100%+6px)] left-0 z-50 w-72 overflow-hidden rounded-xl border border-white/70 bg-white/90 shadow-xl shadow-brand-500/10 backdrop-blur-xl"
          onMouseDown={(e) => e.stopPropagation()}
        >
          <div className="border-b border-slate-100 p-2">
            <div className="relative">
              <HiMagnifyingGlass
                className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country..."
                autoComplete="off"
                className="w-full rounded-lg border border-slate-200/60 bg-white/90 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-500/55 focus:ring-2 focus:ring-brand-500/15"
              />
            </div>
          </div>

          <ul
            id={listboxId}
            role="listbox"
            aria-label="Countries"
            className="max-h-60 overflow-y-auto py-1"
          >
            {filtered.length === 0 ? (
              <li className="px-4 py-6 text-center text-sm text-slate-400">
                No countries found
              </li>
            ) : (
              filtered.map((country) => {
                const isSelected = country.code === selected.code;

                return (
                  <li key={country.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleSelect(country)}
                      className={`flex w-full items-center gap-3 px-3 py-2.5 text-left text-sm transition-colors ${
                        isSelected
                          ? "bg-brand-50 text-brand-700"
                          : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <span className="text-lg leading-none" aria-hidden="true">
                        {getFlagEmoji(country.code)}
                      </span>
                      <span className="min-w-0 flex-1 truncate font-medium">
                        {country.name}
                      </span>
                      <span
                        className={`shrink-0 tabular-nums ${
                          isSelected ? "text-brand-600" : "text-slate-400"
                        }`}
                      >
                        {country.dialCode}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
