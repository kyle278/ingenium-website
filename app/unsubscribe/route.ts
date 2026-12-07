import { handlePreferences } from "@/lib/portalIntegration/preferences";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const GET = handlePreferences;
export const POST = handlePreferences;
