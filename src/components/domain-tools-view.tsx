"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { FilterBar } from "@/components/filter-bar";
import { ToolCard } from "@/components/tool-card";
import { getInstallLink, getToolPriority } from "@/lib/catalog";
import { Domain, OSKey, Tool } from "@/types/catalog";

type DomainToolsViewProps = {
  domain: Domain;
  categories: string[];
  tools: Tool[];
};

type StackPreset = {
  id: string;
  name: string;
  description: string;
  level: "all" | "beginner" | "intermediate" | "advanced";
};

const stackPresets: StackPreset[] = [
  {
    id: "quickstart",
    name: "Quickstart Stack",
    description: "Only beginner tools so you can start coding fast.",
    level: "beginner",
  },
  {
    id: "builder",
    name: "Builder Stack",
    description: "Intermediate tools for real projects and APIs.",
    level: "intermediate",
  },
  {
    id: "specialist",
    name: "Specialist Stack",
    description: "Advanced tooling for optimization and scale.",
    level: "advanced",
  },
];

export function DomainToolsView({ domain, categories, tools }: DomainToolsViewProps) {
  const [search, setSearch] = useState("");
  const [selectedOS, setSelectedOS] = useState<OSKey>("windows");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("beginner");
  const [selectedPriority, setSelectedPriority] = useState("all");
  const [activeStack, setActiveStack] = useState("quickstart");

  const applyStackPreset = (preset: StackPreset) => {
    setActiveStack(preset.id);
    setSelectedCategory("all");
    setSelectedLevel(preset.level);
    setSelectedPriority("all");
    setSearch("");
  };

  const filteredTools = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return tools
      .filter((tool) => (selectedCategory === "all" ? true : tool.category === selectedCategory))
      .filter((tool) => (selectedLevel === "all" ? true : tool.level === selectedLevel))
      .filter((tool) => (selectedPriority === "all" ? true : getToolPriority(tool) === selectedPriority))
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
  }, [tools, selectedCategory, selectedLevel, selectedPriority, search]);

  const requiredTools = filteredTools.filter((tool) => getToolPriority(tool) === "required");
  const optionalTools = filteredTools.filter((tool) => getToolPriority(tool) === "optional");
  const extensionTools = filteredTools.filter((tool) => tool.category === "Extensions");
  const starterExtensions = extensionTools
    .slice()
    .sort((a, b) => {
      const priorityRank = (tool: Tool) => (getToolPriority(tool) === "required" ? 0 : 1);
      if (priorityRank(a) !== priorityRank(b)) {
        return priorityRank(a) - priorityRank(b);
      }
      if (a.level !== b.level) {
        const rank: Record<string, number> = { beginner: 0, intermediate: 1, advanced: 2 };
        return rank[a.level] - rank[b.level];
      }
      return a.name.localeCompare(b.name);
    })
    .slice(0, 6);

  return (
    <main className="mesh-bg flex-1">
      <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-12">
        <Link href="/" className="text-sm font-semibold text-[var(--accent-2)] hover:underline">
          &lt;- Back to domains
        </Link>

        <header className="mt-4 rounded-2xl border border-stone-300 bg-[var(--surface)] p-5 sm:p-6">
          <span className="inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white" style={{ backgroundColor: domain.color }}>
            {tools.length} tools in this stack
          </span>
          <h1 className="mt-3 font-[family-name:var(--font-fraunces)] text-3xl text-stone-900 sm:text-4xl">{domain.name}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-700 sm:text-base">{domain.description}</p>
          <p className="mt-2 text-sm font-medium text-stone-800">Goal: {domain.goal}</p>
          <p className="mt-2 text-xs text-stone-500">{domain.audience}</p>
        </header>

        <section className="mt-5 rounded-2xl border border-stone-300 bg-[var(--surface)] p-4 sm:p-5">
          <h2 className="font-[family-name:var(--font-fraunces)] text-xl text-stone-900">Choose a plug-and-play stack</h2>
          <p className="mt-1 text-sm text-stone-600">Switch stack mode in one click, then install tools for your OS.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {stackPresets.map((preset) => {
              const toolCount = tools.filter((tool) => (preset.level === "all" ? true : tool.level === preset.level)).length;
              const isActive = activeStack === preset.id;

              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyStackPreset(preset)}
                  className={`rounded-xl border p-4 text-left transition ${isActive
                      ? "border-stone-900 bg-stone-900 text-stone-50"
                      : "border-stone-300 bg-stone-50 text-stone-800 hover:border-stone-500"
                    }`}
                >
                  <p className="text-sm font-semibold uppercase tracking-wide">{preset.name}</p>
                  <p className="mt-1 text-xs opacity-90">{preset.description}</p>
                  <p className="mt-3 text-xs font-medium opacity-90">{toolCount} tools in this mode</p>
                </button>
              );
            })}
          </div>
        </section>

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
            selectedPriority={selectedPriority}
            onPriorityChange={setSelectedPriority}
          />
        </div>

        {starterExtensions.length > 0 ? (
          <section className="mt-5 rounded-2xl border border-stone-300 bg-[var(--surface)] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-[family-name:var(--font-fraunces)] text-xl text-stone-900">Install These VS Code Extensions First</h2>
                <p className="mt-1 text-sm text-stone-600">
                  Start with this short list, then explore more from the Extensions filter.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCategory("Extensions")}
                className="rounded-full border border-stone-300 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-stone-700 transition hover:bg-stone-100"
              >
                View all extensions
              </button>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {starterExtensions.map((tool) => (
                <a
                  key={tool.id}
                  href={getInstallLink(tool, selectedOS)}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="rounded-xl border border-stone-200 bg-stone-50 p-3 text-sm text-stone-800 transition hover:border-stone-400"
                >
                  <p className="font-semibold">{tool.name}</p>
                  <p className="mt-1 text-xs text-stone-600">{tool.description}</p>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        <p className="mt-4 text-sm text-stone-600">{filteredTools.length} tools match your current stack and filters.</p>

        <section className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1fr)_300px]">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-2">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} os={selectedOS} />
            ))}
          </div>

          <aside className="h-fit rounded-2xl border border-stone-300 bg-[var(--surface)] p-4">
            <h3 className="font-[family-name:var(--font-fraunces)] text-lg text-stone-900">Stack checklist</h3>
            <p className="mt-1 text-sm text-stone-600">Install required tools first, then optional upgrades.</p>
            <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
              <div className="rounded-lg bg-emerald-100 px-3 py-2 text-emerald-900">
                <p className="font-semibold">{requiredTools.length}</p>
                <p>required</p>
              </div>
              <div className="rounded-lg bg-stone-100 px-3 py-2 text-stone-700">
                <p className="font-semibold">{optionalTools.length}</p>
                <p>optional</p>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-sm text-stone-700">
              {requiredTools.slice(0, 6).map((tool) => (
                <li key={tool.id} className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
                  {tool.name}
                </li>
              ))}
            </ul>
            {requiredTools.length === 0 ? (
              <p className="mt-4 text-xs text-stone-500">No required items in this filtered view.</p>
            ) : null}
          </aside>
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
