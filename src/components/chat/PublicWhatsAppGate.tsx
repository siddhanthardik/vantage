"use client";

import React from "react";
import { usePathname } from "next/navigation";
import WhatsAppFloatingWidget, {
  WhatsAppFloatingWidgetProps,
} from "./WhatsAppFloatingWidget";

/**
 * Suppresses the public WhatsApp launcher inside /admin routes.
 */
export default function PublicWhatsAppGate(props: WhatsAppFloatingWidgetProps) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return <WhatsAppFloatingWidget {...props} />;
}
