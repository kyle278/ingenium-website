import { headers } from "next/headers";
import "./website-editor.css";
import type { Metadata } from "next";
import { Manrope, Public_Sans } from "next/font/google";

import { getSeoRevision } from "@/lib/portalIntegration/seo-runtime";
import IngeniumTracking from "@/app/components/IngeniumTracking";
import {
  DEFAULT_DESCRIPTION,
  ORGANIZATION_LEGAL_NAME,
  SITE_NAME,
  SITE_URL,
  buildMetadata,
  keywordClusters,
  pageSeo,
} from "@/lib/seo";

import "./globals.css";
import "./rebuild.css";
import "./hero.css";
import "./local-business.css";
import "./brand-renewal.css";
import "./forms.css";
import "./packages.css";
import "./crm.css";
import "./home.css";
import "./consulting.css";

const manropeDisplay = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const publicSansBody = Public_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  ...buildMetadata(pageSeo["/"]),
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  description: DEFAULT_DESCRIPTION,
  keywords: [
    ...keywordClusters.platform,
    ...keywordClusters.websites,
    ...keywordClusters.crm,
    ...keywordClusters.ai,
    ...keywordClusters.automation,
    ...keywordClusters.governance,
  ],
  authors: [{ name: ORGANIZATION_LEGAL_NAME }],
  creator: ORGANIZATION_LEGAL_NAME,
  publisher: ORGANIZATION_LEGAL_NAME,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  referrer: "origin-when-cross-origin",
  icons: {
    icon: [{ url: "/favicon.ico?v=ingenium-mark-v2", type: "image/x-icon", sizes: "16x16 32x32 48x48 64x64" }, { url: "/brand/icon-32.png?v=2", type: "image/png", sizes: "32x32" }, { url: "/brand/ingenium-icon.png?v=2", type: "image/png", sizes: "512x512" }],
    shortcut: "/favicon.ico?v=ingenium-mark-v2",
    apple: [{ url: "/brand/icon-180.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const seoRevision = await getSeoRevision();
  const editorPreview = (await headers()).get("x-ingenium-editor-preview") === "1";
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>{seoRevision && <meta name="ingenium-seo-revision" content={seoRevision.id} />}</head>
      <body
        className={`${manropeDisplay.variable} ${publicSansBody.variable} min-h-screen bg-[var(--color-bg)] font-[var(--font-body)] text-[var(--color-text)] antialiased`}
      >
        {!editorPreview && <IngeniumTracking />}
        {children}
      </body>
    </html>
  );
}
