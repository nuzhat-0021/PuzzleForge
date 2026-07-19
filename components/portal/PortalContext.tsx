"use client";

import { createContext, useContext } from "react";

interface PortalContextValue {
  openPortal: () => void;
  isOpen: boolean;
}

export const PortalContext = createContext<PortalContextValue | null>(null);

export function usePortal() {
  const context = useContext(PortalContext);
  if (!context) {
    throw new Error("usePortal must be used within PortalProvider");
  }
  return context;
}
