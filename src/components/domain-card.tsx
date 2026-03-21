import Link from "next/link";
import { Domain } from "@/types/catalog";

type DomainCardProps = {
  domain: Domain;
  count: number;
  index: number;
};

export function DomainCard({ domain, count, index }: DomainCardProps) {
  return (
    <Link
      href={`/domains/${domain.id}`}
      className="card-enter group relative overflow-hidden rounded-2xl border border-stone-200 bg-[var(--surface)] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-xl"
      style={{ animationDelay: `${Math.min(index * 60, 360)}ms` }}
    >
      <span
        className="mb-3 inline-flex rounded-full px-3 py-1 text-xs font-medium text-white"
        style={{ backgroundColor: domain.color }}
      >
        {count} stack tools
      </span>
      <h3 className="text-lg font-semibold text-stone-900">{domain.name}</h3>
      <p className="mt-2 text-sm leading-6 text-stone-700">{domain.description}</p>
      <p className="mt-2 text-sm font-medium text-stone-800">Goal: {domain.goal}</p>
      <p className="mt-3 text-xs text-stone-500">{domain.audience}</p>
      <div className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-2)]">
        Launch stack
        <span className="transition group-hover:translate-x-0.5">-&gt;</span>
      </div>
    </Link>
  );
}
