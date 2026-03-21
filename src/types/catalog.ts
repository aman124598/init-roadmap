export type Domain = {
  id: string;
  name: string;
  description: string;
  audience: string;
  goal: string;
  color: string;
};

export type OSKey = "windows" | "mac" | "linux";
export type LearningLevel = "beginner" | "intermediate" | "advanced";
export type ToolPriority = "required" | "optional";

export type Tool = {
  id: string;
  name: string;
  domainIds: string[];
  category: string;
  level: LearningLevel;
  priority?: ToolPriority;
  description: string;
  officialSite: string;
  links: Partial<Record<OSKey, string>>;
  tags: string[];
  lastVerified: string;
};

export type Catalog = {
  domains: Domain[];
  categories: string[];
  tools: Tool[];
};
