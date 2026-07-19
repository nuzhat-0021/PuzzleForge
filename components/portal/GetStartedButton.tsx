"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { usePortal } from "@/components/portal/PortalContext";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";

interface GetStartedButtonProps {
  children?: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

export function GetStartedButton({
  children = "Get Started",
  variant = "primary",
  className = "",
}: GetStartedButtonProps) {
  const { openPortal } = usePortal();

  return (
    <Button variant={variant} className={className} onClick={openPortal}>
      {children}
    </Button>
  );
}
