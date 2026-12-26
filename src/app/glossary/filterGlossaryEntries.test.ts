import { describe, expect, it } from "vitest";
import { filterGlossaryEntries } from "./filterGlossaryEntries";

const entries = [
  { id: "jug", name: "ガバ", kana: "がば", description: "持ちやすいホールド。" },
  { id: "slab", name: "スラブ", kana: "すらぶ", description: "Slab wall." },
];

describe("filterGlossaryEntries", () => {
  it("returns every entry for a blank query", () => {
    expect(filterGlossaryEntries(entries, "  ")).toEqual(entries);
  });

  it("matches by name, kana, and description", () => {
    expect(filterGlossaryEntries(entries, "ガバ")).toEqual([entries[0]]);
    expect(filterGlossaryEntries(entries, "すらぶ")).toEqual([entries[1]]);
    expect(filterGlossaryEntries(entries, "ホールド")).toEqual([entries[0]]);
  });

  it("ignores case and surrounding spaces", () => {
    expect(filterGlossaryEntries(entries, " SLAB ")).toEqual([entries[1]]);
  });
});
