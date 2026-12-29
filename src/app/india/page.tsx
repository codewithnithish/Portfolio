import type { Metadata } from "next";
import { PortfolioView } from "@/components/PortfolioView";
import { getPortfolioData } from "@/data/portfolio";

const data = getPortfolioData("india");

export const metadata: Metadata = {
  title: `${data.name} — Backend Software Engineer (India)`,
  description: data.summary,
};

export default function IndiaPortfolioPage() {
  return <PortfolioView variant="india" />;
}
