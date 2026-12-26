export interface GlossaryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface GlossaryEntry {
  id: string;
  name: string;
  kana: string;
  description: string;
  category?: string;
  images?: GlossaryImage[];
}

export function filterGlossaryEntries<T extends GlossaryEntry>(
  entries: T[],
  query: string,
): T[] {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) {
    return entries;
  }

  return entries.filter((entry) =>
    [entry.name, entry.kana, entry.description]
      .join(" ")
      .toLowerCase()
      .includes(normalizedQuery),
  );
}
