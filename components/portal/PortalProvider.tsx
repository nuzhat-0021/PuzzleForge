"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PortalContext } from "@/components/portal/PortalContext";
import { PORTAL_DESTINATION } from "@/components/portal/constants";
import { PortalTransition } from "@/components/portal/PortalTransition";

interface PortalProviderProps {
  children: React.ReactNode;
}

export function PortalProvider({ children }: PortalProviderProps) {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);

  const openPortal = useCallback(() => {
    setIsOpen(true);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsOpen(false);
    window.setTimeout(() => {
      router.push(PORTAL_DESTINATION);
    }, 450);
  }, [router]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <PortalContext.Provider value={{ openPortal, isOpen }}>
      {children}
      <PortalTransition isOpen={isOpen} onLoadingComplete={handleLoadingComplete} />
    </PortalContext.Provider>
  );
}
