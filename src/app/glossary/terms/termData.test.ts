import { describe, expect, it } from "vitest";
import { TERM_CATEGORIES, termTable } from "./termData";

describe("termTable", () => {
  it("has unique ids", () => {
    const ids = termTable.map((term) => term.id);

    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(TERM_CATEGORIES.map((category) => [category.label, category.id]))(
    "has at least one term in %s",
    (_label, id) => {
      expect(termTable.some((term) => term.category === id)).toBe(true);
    },
  );
});
