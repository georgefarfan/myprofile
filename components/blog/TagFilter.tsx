import { Filter, X } from "lucide-react";
import { useId, useState } from "react";
import type { TagCount } from "@/lib/blog-tags";
import { Tag } from "./Tag";

export type TagFilterLabels = {
  button: string;
  clearAll: string;
  removeTag: (tag: string) => string;
  appliedTitle: string;
};

type TagFilterProps = {
  tags: TagCount[];
  selected: string[];
  onToggle: (tag: string) => void;
  onClear: () => void;
  labels: TagFilterLabels;
};

// Panel flotante: el botón despliega los tags disponibles con su número de posts (#N)
// y muestra arriba los filtros aplicados como chips quitables.
export function TagFilter({
  tags,
  selected,
  onToggle,
  onClear,
  labels,
}: TagFilterProps) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
          open || selected.length > 0
            ? "bg-primary-600 border-primary-600 text-white"
            : "border-gray-300 dark:border-neutral-700 text-gray-700 dark:text-neutral-300 hover:bg-gray-100 dark:hover:bg-neutral-800"
        }`}
      >
        <span className="inline-flex items-center gap-2">
          <Filter className="h-4 w-4" aria-hidden="true" />
          {labels.button}
        </span>
        {selected.length > 0 && (
          <span className="rounded-full bg-primary-600 px-2 py-0.5 text-xs text-white">
            {selected.length}
          </span>
        )}
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute right-0 top-full z-40 mt-2 flex w-[min(18rem,calc(100vw-2rem))] flex-col gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-lg dark:border-neutral-700 dark:bg-neutral-900"
        >
          {selected.length > 0 && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 dark:text-neutral-400">
                  {labels.appliedTitle}
                </span>
                <button
                  type="button"
                  onClick={onClear}
                  className="text-xs text-primary-600 hover:underline dark:text-primary-400"
                >
                  {labels.clearAll}
                </button>
              </div>
              <div className="flex flex-wrap gap-1">
                {selected.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1"
                  >
                    <Tag label={tag} />
                    <button
                      type="button"
                      onClick={() => onToggle(tag)}
                      aria-label={labels.removeTag(tag)}
                      className="rounded p-0.5 text-gray-500 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                    >
                      <X className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <ul className="flex flex-col gap-1 max-h-64 overflow-y-auto">
            {tags.map(({ tag, count }) => {
              const active = selected.includes(tag);
              return (
                <li key={tag}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggle(tag)}
                    className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 ${
                      active
                        ? "bg-primary-50 dark:bg-primary-900/20"
                        : "hover:bg-gray-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    <Tag label={tag} />
                    <span className="text-xs text-gray-500 dark:text-neutral-400">
                      #{count}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
