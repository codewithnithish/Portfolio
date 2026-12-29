import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { getPortfolioData } from "@/data/portfolio";

const data = getPortfolioData("abroad");

export const metadata: Metadata = {
  title: `${data.name} — Backend Software Engineer (EU / Abroad)`,
  description: data.summary,
};

export default function AbroadPortfolioPage() {
  return <PortfolioView variant="abroad" />;
}
