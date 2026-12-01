import type { BlogPostSummary } from "@/components/blog/types";

export type TagCount = {
  tag: string;
  count: number;
};

// Tags válidos de un post, sin repetidos. `meta` es `any`, así que se valida el tipo.
function getPostTags(post: BlogPostSummary): string[] {
  const tags: unknown = post.meta?.tags;
  if (!Array.isArray(tags)) return [];

  const clean = tags
    .filter((tag): tag is string => typeof tag === "string")
    .map((tag) => tag.trim())
    .filter(Boolean);

  return Array.from(new Set(clean));
}

// Cuenta en cuántos posts aparece cada tag. Orden: más usados primero, luego alfabético.
export function countPostsByTag(posts: BlogPostSummary[]): TagCount[] {
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of getPostTags(post)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

// Devuelve los posts que contienen al menos uno de los tags seleccionados.
// Sin selección devuelve la lista completa.
export function filterPostsByTags<T extends BlogPostSummary>(
  posts: T[],
  selected: string[],
): T[] {
  if (selected.length === 0) return posts;

  const wanted = new Set(selected);
  return posts.filter((post) =>
    getPostTags(post).some((tag) => wanted.has(tag)),
  );
}
