import SiteFooter from "./components/SiteFooter";
import SiteNav from "./components/SiteNav";
import CallBanner from "./components/CallBanner";
import SiteMotion from "@/components/rebuild/SiteMotion";
import { EditorProvider } from "@/components/website-editor/EditorProvider";
import { getEditorRelease } from "@/lib/website-editor/server";
import { editorParentOrigins } from "@/lib/website-editor/connection";

export const revalidate = 300;

export default async function WebsiteLayout({ children }: { children: React.ReactNode }) {
  const release=await getEditorRelease();
  return (
    <EditorProvider snapshot={release.snapshot} parentOrigins={editorParentOrigins()}>
    <div className="site-shell">
      <meta name="ingenium-editor-release" content={release.releaseId} />
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteMotion />
      <CallBanner />
      <SiteNav />
      <main id="main-content" className="site-main" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </div>
    </EditorProvider>
  );
}
