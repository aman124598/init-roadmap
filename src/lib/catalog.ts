import catalogData from "@/data/catalog.json";
import { Catalog, OSKey, Tool, ToolPriority } from "@/types/catalog";

const catalog = catalogData as Catalog;

export function getCatalog(): Catalog {
  return catalog;
}

export function getDomainById(domainId: string) {
  return catalog.domains.find((domain) => domain.id === domainId);
}

export function getToolsForDomain(domainId: string) {
  return catalog.tools.filter((tool) => tool.domainIds.includes(domainId));
}

export function getInstallLink(tool: Tool, os: OSKey) {
  return tool.links[os] ?? tool.links.windows ?? tool.officialSite;
}

export function hasInstallLinkForOS(tool: Tool, os: OSKey) {
  return Boolean(tool.links[os]);
}

export function getToolPriority(tool: Tool): ToolPriority {
  return tool.priority ?? "required";
}

export function isValidHttpUrl(candidate: string) {
  try {
    const url = new URL(candidate);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}
