/**
 * Validates and constructs safe WhatsApp click-to-chat URLs.
 * Allows only https:// URLs targeting official WhatsApp domains.
 */

const ALLOWED_WHATSAPP_HOSTS = new Set([
  "wa.me",
  "api.whatsapp.com",
  "web.whatsapp.com",
  "chat.whatsapp.com",
]);

export function isValidWhatsAppUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:") return false;

    const host = parsed.hostname.toLowerCase();
    if (!ALLOWED_WHATSAPP_HOSTS.has(host)) return false;

    if (host === "wa.me") {
      // Must be https://wa.me/<digits> (8 to 15 digits, optional trailing slash)
      const cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, "");
      return /^\d{8,15}$/.test(cleanPath);
    }

    if (host === "api.whatsapp.com") {
      // Must be /send with a numeric phone parameter
      const cleanPath = parsed.pathname.replace(/\/+$/, "");
      const phone = parsed.searchParams.get("phone") || "";
      return cleanPath === "/send" && /^\d{8,15}$/.test(phone);
    }

    // web.whatsapp.com / chat.whatsapp.com require a non-empty path
    return parsed.pathname.replace(/^\/+|\/+$/g, "").length > 0;
  } catch {
    return false;
  }
}

export function buildWhatsAppHref(
  rawUrl?: string | null,
  prefilledMessage?: string | null
): string | null {
  if (!isValidWhatsAppUrl(rawUrl)) return null;

  try {
    const parsed = new URL(rawUrl!.trim());
    const cleanMsg = prefilledMessage?.trim();
    if (cleanMsg) {
      parsed.searchParams.set("text", cleanMsg);
    }
    return parsed.toString();
  } catch {
    return null;
  }
}
