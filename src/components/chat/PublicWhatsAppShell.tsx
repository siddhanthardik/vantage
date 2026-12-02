import { cacheTag } from "next/cache";
import { getBusinessSettings } from "@/server/repositories/serviceRepository";
import PublicWhatsAppGate from "./PublicWhatsAppGate";

/**
 * Server component loading published WhatsApp settings from PostgreSQL.
 * Tagged with "business-settings" so Admin updates propagate immediately.
 */
export async function PublicWhatsAppShell() {
  "use cache";
  cacheTag("business-settings");

  try {
    const settings = await getBusinessSettings();
    return (
      <PublicWhatsAppGate
        enabled={Boolean(settings.whatsappEnabled)}
        url={settings.whatsappUrl || ""}
        message={settings.whatsappMessage || ""}
        tooltip={settings.whatsappTooltip || ""}
      />
    );
  } catch (err) {
    console.error("Failed to load WhatsApp settings:", err);
    return null;
  }
}
