"use client";

import { PortalProvider } from "@/components/portal/PortalProvider";

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return <PortalProvider>{children}</PortalProvider>;
}
