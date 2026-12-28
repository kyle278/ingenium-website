"use client";
import CallRequestJourney from "./CallRequestJourney";
import GuidedEnquiry from "@/components/forms/GuidedEnquiry";
export default function LocalRequestForm({ kind, contextName, initialService, initialPackage, initialNow }: { kind: "call" | "visibility"; contextName?: string; initialService?: string; initialPackage?: string; initialNow?: number }) {
  return kind === "call" ? <CallRequestJourney contextName={contextName} initialService={initialService} initialPackage={initialPackage} initialNow={initialNow} /> : <GuidedEnquiry kind="visibility" formName="Google Visibility Check" formSlug="contact" submitLabel="Request my free visibility check" />;
}
