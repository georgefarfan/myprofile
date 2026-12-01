type TagColor = {
  light: string;
  dark: string;
};

// Clases completas para que Tailwind las detecte en el build.
const TAG_PALETTE: TagColor[] = [
  {
    light: "bg-sky-50 text-sky-700 border-sky-200",
    dark: "dark:bg-sky-500/10 dark:text-sky-300 dark:border-sky-400/30",
  },
  {
    light: "bg-violet-50 text-violet-700 border-violet-200",
    dark: "dark:bg-violet-500/10 dark:text-violet-300 dark:border-violet-400/30",
  },
  {
    light: "bg-emerald-50 text-emerald-700 border-emerald-200",
    dark: "dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-400/30",
  },
  {
    light: "bg-amber-50 text-amber-700 border-amber-200",
    dark: "dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-400/30",
  },
  {
    light: "bg-rose-50 text-rose-700 border-rose-200",
    dark: "dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-400/30",
  },
  {
    light: "bg-teal-50 text-teal-700 border-teal-200",
    dark: "dark:bg-teal-500/10 dark:text-teal-300 dark:border-teal-400/30",
  },
  {
    light: "bg-orange-50 text-orange-700 border-orange-200",
    dark: "dark:bg-orange-500/10 dark:text-orange-300 dark:border-orange-400/30",
  },
  {
    light: "bg-indigo-50 text-indigo-700 border-indigo-200",
    dark: "dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-400/30",
  },
];

// Hash FNV-1a de 32 bits: estable entre renders y entre equipos.
export function hashTagName(name: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < name.length; i++) {
    hash ^= name.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function getTagColor(name: string): TagColor {
  return TAG_PALETTE[hashTagName(name.trim().toLowerCase()) % TAG_PALETTE.length];
}

type TagProps = {
  label: string;
};

export function Tag({ label }: TagProps) {
  const color = getTagColor(label);
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${color.light} ${color.dark}`}
    >
      {label}
    </span>
  );
}
