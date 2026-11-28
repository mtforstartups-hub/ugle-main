import type { Metadata } from "next";
import { pageMetadata } from "@/app/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Integrations",
  description:
    "Offline semantic search straight into DaVinci Resolve, Premiere Pro, and Final Cut Pro.",
  path: "/integrations",
});

export default function IntegrationsPage() {
  return <div className="min-h-[60vh]" />;
}
