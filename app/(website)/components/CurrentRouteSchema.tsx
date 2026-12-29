"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

// The shared template can persist across client navigations. Keep the server
// graph in the initial HTML, then retire it when its route is no longer active.
export default function CurrentRouteSchema({ path, children }: { path: string; children: ReactNode }) {
  const current = usePathname();
  return current.replace(/\/$/, "") === path.replace(/\/$/, "") ? children : null;
}
