import { DomainCard } from "@/components/domain-card";
import { getCatalog, getToolsForDomain } from "@/lib/catalog";

export default function Home() {
  const catalog = getCatalog();

  return (
    <main className="mesh-bg flex-1">
      <section className="mx-auto w-full max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <span className="inline-flex rounded-full border border-stone-300 bg-[var(--surface)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-stone-600">
          Plug-and-play setup stacks
        </span>
        <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-fraunces)] text-4xl leading-tight text-stone-900 sm:text-5xl">
          Pick a goal. Launch the exact tool stack to start building.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-stone-700 sm:text-lg">
          Each card is a ready-to-run stack for a specific outcome. Open one, choose a stack mode,
          and install from verified links without piecing everything together manually.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {catalog.domains.map((domain, index) => (
            <DomainCard
              key={domain.id}
              domain={domain}
              count={getToolsForDomain(domain.id).length}
              index={index}
            />
          ))}
        </div>

        <section className="mt-10 rounded-2xl border border-stone-300 bg-[var(--surface)] p-5 sm:p-6">
          <h2 className="font-[family-name:var(--font-fraunces)] text-2xl text-stone-900">Why goal stacks are faster</h2>
          <ul className="mt-3 grid gap-2 text-sm text-stone-700 sm:grid-cols-3">
            <li>Each stack is tuned for a concrete build goal.</li>
            <li>One-click stack modes remove setup guesswork.</li>
            <li>Verified links keep installs safe and consistent.</li>
          </ul>
        </section>
      </section>
    </main>
  );
}
