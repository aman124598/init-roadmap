"use client";

import { OSKey } from "@/types/catalog";

type FilterBarProps = {
  search: string;
  onSearch: (value: string) => void;
  selectedOS: OSKey;
  onOSChange: (os: OSKey) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedLevel: string;
  onLevelChange: (level: string) => void;
  selectedPriority: string;
  onPriorityChange: (priority: string) => void;
};

const osOptions: OSKey[] = ["windows", "mac", "linux"];

export function FilterBar({
  search,
  onSearch,
  selectedOS,
  onOSChange,
  categories,
  selectedCategory,
  onCategoryChange,
  selectedLevel,
  onLevelChange,
  selectedPriority,
  onPriorityChange,
}: FilterBarProps) {
  return (
    <section className="sticky top-0 z-10 rounded-2xl border border-stone-200 bg-[var(--surface)]/95 p-4 backdrop-blur">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-[1.2fr_auto_auto_auto_auto] xl:items-center">
        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-stone-500">Search tools</span>
          <input
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Try: compiler, editor, git..."
            className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-900 outline-none ring-[var(--ring)] transition focus:ring-2"
          />
        </label>

        <div>
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-stone-500">Operating system</span>
          <div className="flex gap-2">
            {osOptions.map((os) => (
              <button
                key={os}
                type="button"
                onClick={() => onOSChange(os)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${selectedOS === os
                  ? "bg-stone-900 text-stone-50"
                  : "bg-stone-100 text-stone-700 hover:bg-stone-200"
                  }`}
              >
                {os}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-stone-500">Category</span>
          <select
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-900 outline-none ring-[var(--ring)] transition focus:ring-2"
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-stone-500">Level</span>
          <select
            value={selectedLevel}
            onChange={(event) => onLevelChange(event.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-900 outline-none ring-[var(--ring)] transition focus:ring-2"
          >
            <option value="all">All levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-2 block text-xs font-semibold uppercase tracking-wide text-stone-500">Priority</span>
          <select
            value={selectedPriority}
            onChange={(event) => onPriorityChange(event.target.value)}
            className="rounded-xl border border-stone-300 bg-stone-50 px-3 py-2 text-sm text-stone-900 outline-none ring-[var(--ring)] transition focus:ring-2"
          >
            <option value="all">Required + Optional</option>
            <option value="required">Required only</option>
            <option value="optional">Optional only</option>
          </select>
        </label>
      </div>
    </section>
  );
}
