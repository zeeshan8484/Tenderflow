import { RfxResponseManagementPageClient } from "@/components/rfx/RfxPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RFx Response Management | TenderFlow Platform",
  description:
    "Automate RFPs, RFIs, DDQs, and Security Questionnaires with AI-driven precision, enterprise-grade compliance, and built-in collaboration.",
};

export default function RfxResponseManagementPage() {
  return <RfxResponseManagementPageClient />;
}
