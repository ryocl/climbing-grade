"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { filterGlossaryEntries } from "./filterGlossaryEntries";
import type { GlossaryEntry } from "./filterGlossaryEntries";

export interface GlossaryCategory {
  id: string;
  label: string;
}

interface GlossarySearchProps {
  entries: GlossaryEntry[];
  searchLabel: string;
  placeholder: string;
  emptyMessage: string;
  categories?: readonly GlossaryCategory[];
}

export function GlossarySearch({
  entries,
  searchLabel,
  placeholder,
  emptyMessage,
  categories,
}: GlossarySearchProps) {
  const [query, setQuery] = useState("");
  const inputId = useId();

  const filteredEntries = filterGlossaryEntries(entries, query);
  const groups = categories
    ? categories
        .map((category) => ({
          category,
          entries: filteredEntries.filter(
            (entry) => entry.category === category.id,
          ),
        }))
        .filter((group) => group.entries.length > 0)
    : [];

  return (
    <div className="w-full">
      <label htmlFor={inputId} className="block text-sm font-semibold text-zinc-700">
        {searchLabel}
      </label>
      <input
        id={inputId}
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-lg border border-zinc-300 px-4 py-2 text-base focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-200"
      />

      <p className="mt-3 text-sm text-zinc-500" role="status">
        {filteredEntries.length}件ヒット
      </p>

      {categories ? (
        groups.map((group) => (
          <section key={group.category.id} className="mt-6">
            <h3 className="text-base font-bold text-zinc-800">
              {group.category.label}
            </h3>
            <EntryList entries={group.entries} />
          </section>
        ))
      ) : (
        <EntryList entries={filteredEntries} />
      )}

      {filteredEntries.length === 0 && (
        <p className="mt-4 text-sm text-zinc-500">{emptyMessage}</p>
      )}
    </div>
  );
}

function EntryList({ entries }: { entries: GlossaryEntry[] }) {
  return (
    <ul className="mt-4 flex w-full flex-col gap-3">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className="w-full overflow-hidden rounded-lg border border-zinc-200"
        >
          <div className="bg-yellow-100 px-4 py-2 font-semibold text-zinc-900">
            {entry.name}
          </div>
          <div className="px-4 py-3 text-sm text-zinc-800">
            {entry.description}
          </div>
          {entry.images && entry.images.length > 0 && (
            <ul className="flex flex-wrap gap-2 px-4 pb-3">
              {entry.images.map((image) => (
                <li key={image.src}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    className="h-auto w-full max-w-60 rounded-md"
                  />
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
