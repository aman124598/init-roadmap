"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FilterBar } from "@/components/filter-bar";
import { ToolCard } from "@/components/tool-card";
import { Domain, OSKey, Tool } from "@/types/catalog";

type DomainToolsViewProps = {
  domain: Domain;
  categories: string[];
  tools: Tool[];
};

export function DomainToolsView({ domain, categories, tools }: DomainToolsViewProps) {
  const [search, setSearch] = useState("");
  const [selectedOS, setSelectedOS] = useState<OSKey>("windows");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");

  const filteredTools = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return tools
      .filter((tool) => (selectedCategory === "all" ? true : tool.category === selectedCategory))
      .filter((tool) => (selectedLevel === "all" ? true : tool.level === selectedLevel))
      .filter((tool) => {
        if (!searchText) {
          return true;
        }

        return [tool.name, tool.description, tool.category, ...tool.tags].join(" ").toLowerCase().includes(searchText);
      })
      .sort((a, b) => {
        const rank: Record<string, number> = {
          beginner: 0,
          intermediate: 1,
          advanced: 2,
        };

        if (a.level !== b.level) {
          return rank[a.level] - rank[b.level];
        }
        return a.name.localeCompare(b.name);
      });
  }, [tools, selectedCategory, selectedLevel, search]);

  return (
    <main className="mesh-bg flex-1">
      <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        <Link href="/" className="text-sm font-semibold text-[var(--accent-2)] hover:underline">
          &lt;- Back to domains
        </Link>

        <header className="mt-4 rounded-2xl border border-stone-300 bg-[var(--surface)] p-5 sm:p-6">
          <span className="inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white" style={{ backgroundColor: domain.color }}>
            {tools.length} tools curated
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl text-stone-900 sm:text-4xl">{domain.name}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-700 sm:text-base">{domain.description}</p>
          <p className="mt-2 text-xs text-stone-500">{domain.audience}</p>
        </header>

        <div className="mt-5">
          <FilterBar
            search={search}
            onSearch={setSearch}
            selectedOS={selectedOS}
            onOSChange={setSelectedOS}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedLevel={selectedLevel}
            onLevelChange={setSelectedLevel}
          />
        </div>

        <p className="mt-4 text-sm text-stone-600">{filteredTools.length} tools match your current filters.</p>

        <section className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} os={selectedOS} />
          ))}
        </section>

        {filteredTools.length === 0 ? (
          <section className="mt-8 rounded-2xl border border-dashed border-stone-400 bg-[var(--surface)] p-6 text-sm text-stone-700">
            No tools found for this filter. Try clearing the search text or selecting another category.
          </section>
        ) : null}
      </section>
    </main>
  );
}
