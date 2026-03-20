import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DomainToolsView } from "@/components/domain-tools-view";
import { getCatalog, getDomainById, getToolsForDomain } from "@/lib/catalog";

type DomainPageProps = {
  params: Promise<{ domainId: string }>;
};

export async function generateMetadata({ params }: DomainPageProps): Promise<Metadata> {
  const { domainId } = await params;
  const domain = getDomainById(domainId);

  if (!domain) {
    return {
      title: "Domain not found | StarterStack",
    };
  }

  return {
    title: `${domain.name} Starter Pack | StarterStack`,
    description: domain.description,
  };
}

export default async function DomainPage({ params }: DomainPageProps) {
  const { domainId } = await params;
  const catalog = getCatalog();
  const domain = getDomainById(domainId);

  if (!domain) {
    notFound();
  }

  const tools = getToolsForDomain(domainId);

  return <DomainToolsView domain={domain} categories={catalog.categories} tools={tools} />;
}
