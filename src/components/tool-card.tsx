import { getInstallLink, getToolPriority, hasInstallLinkForOS } from "@/lib/catalog";
import { OSKey, Tool } from "@/types/catalog";

type ToolCardProps = {
  tool: Tool;
  os: OSKey;
};

export function ToolCard({ tool, os }: ToolCardProps) {
  const installLink = getInstallLink(tool, os);
  const hasNativeOSLink = hasInstallLinkForOS(tool, os);
  const priority = getToolPriority(tool);
  const levelClass =
    tool.level === "beginner"
      ? "bg-[var(--accent)] text-white"
      : tool.level === "intermediate"
        ? "bg-[var(--accent-2)] text-white"
        : "bg-stone-900 text-stone-50";

  return (
    <article className="rounded-2xl border border-stone-200 bg-[var(--surface)] p-4 shadow-sm transition hover:border-stone-400 hover:shadow-md">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-semibold text-stone-900">{tool.name}</h3>
        <div className="flex items-center gap-2">
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${levelClass}`}>
            {tool.level}
          </span>
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide ${priority === "required" ? "bg-emerald-700 text-emerald-50" : "bg-stone-200 text-stone-700"
              }`}
          >
            {priority}
          </span>
        </div>
      </div>

      <p className="mt-2 text-sm text-stone-700">{tool.description}</p>

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full border border-stone-300 px-2 py-1 text-xs text-stone-600">{tool.category}</span>
        {tool.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-stone-100 px-2 py-1 text-xs text-stone-600">
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-stone-500">
        <span>{hasNativeOSLink ? `${os} install available` : `Using general install guide`}</span>
        <span>Verified: {tool.lastVerified}</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <a
          href={installLink}
          target="_blank"
          rel="noreferrer noopener"
          className="rounded-full bg-stone-900 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-stone-50 transition hover:bg-black"
        >
          Install for {os}
        </a>
        <a
          href={tool.officialSite}
          target="_blank"
          rel="noreferrer noopener"
          className="rounded-full border border-stone-300 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-stone-700 transition hover:bg-stone-100"
        >
          Official site
        </a>
      </div>
    </article>
  );
}
