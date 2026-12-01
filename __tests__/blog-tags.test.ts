import { describe, expect, it } from "vitest";
import type { BlogPostSummary } from "@/components/blog/types";
import { countPostsByTag, filterPostsByTags } from "@/lib/blog-tags";

const post = (slug: string, tags: unknown): BlogPostSummary => ({
  slug,
  meta: { title: slug, tags },
});

const posts: BlogPostSummary[] = [
  post("a", ["angular", "sdd"]),
  post("b", ["angular", "angular", "react"]),
  post("c", ["sdd"]),
  post("d", undefined),
];

describe("countPostsByTag", () => {
  it("cuenta cuántos posts contienen cada tag", () => {
    expect(countPostsByTag(posts)).toEqual([
      { tag: "angular", count: 2 },
      { tag: "sdd", count: 2 },
      { tag: "react", count: 1 },
    ]);
  });

  it("cuenta un tag repetido dentro de un post una sola vez", () => {
    const counts = countPostsByTag([post("x", ["angular", "angular"])]);
    expect(counts).toEqual([{ tag: "angular", count: 1 }]);
  });

  it("ignora tags que no son texto o están vacíos", () => {
    const counts = countPostsByTag([post("x", ["  ", 3, "vue"])]);
    expect(counts).toEqual([{ tag: "vue", count: 1 }]);
  });

  it("devuelve lista vacía sin posts", () => {
    expect(countPostsByTag([])).toEqual([]);
  });
});

describe("filterPostsByTags", () => {
  it("devuelve la lista completa sin selección", () => {
    expect(filterPostsByTags(posts, [])).toEqual(posts);
  });

  it("devuelve los posts con al menos uno de los tags seleccionados", () => {
    const result = filterPostsByTags(posts, ["angular", "sdd"]);
    expect(result.map((p) => p.slug)).toEqual(["a", "b", "c"]);
  });

  it("no duplica un post que coincide con varios tags", () => {
    const result = filterPostsByTags(posts, ["angular", "sdd"]);
    expect(result.filter((p) => p.slug === "a")).toHaveLength(1);
  });

  it("devuelve vacío si ningún post tiene el tag", () => {
    expect(filterPostsByTags(posts, ["vue"])).toEqual([]);
  });
});
