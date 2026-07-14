"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initSession } from "../lib/session";
import { trackPageVisit } from "../lib/events";

export default function TrackingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    initSession();
  }, []);

  useEffect(() => {
    trackPageVisit(pathname);
  }, [pathname]);

  return <>{children}</>;
}
