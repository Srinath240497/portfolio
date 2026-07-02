import { ANONYMIZE_IP } from "./config";

/** Extract the client IP from common reverse-proxy headers. */
export function getClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() ?? "unknown";
  }

  const realIp = headers.get("x-real-ip");
  if (realIp) {
    return realIp.trim();
  }

  return "unknown";
}

/** True for loopback and RFC1918 addresses where geo lookup is not useful. */
export function isPrivateOrLocalIp(ip: string): boolean {
  if (ip === "unknown") {
    return true;
  }

  if (ip === "::1" || ip.startsWith("fe80:") || ip.startsWith("fc") || ip.startsWith("fd")) {
    return true;
  }

  if (ip.includes(":")) {
    const normalized = ip.toLowerCase();
    return normalized === "::1" || normalized.startsWith("fc") || normalized.startsWith("fd");
  }

  const parts = ip.split(".").map(Number);
  if (parts.length !== 4 || parts.some((part) => Number.isNaN(part))) {
    return true;
  }

  const [a, b] = parts;
  return (
    a === 10 ||
    a === 127 ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168)
  );
}

/**
 * Redact the host-identifying portion of an IP for privacy (GDPR-friendly default).
 * IPv4: 203.0.113.45 → 203.0.113.0
 * IPv6: keeps the /48 prefix and zeroes the rest.
 */
export function anonymizeIp(ip: string): string {
  if (!ANONYMIZE_IP || ip === "unknown") {
    return ip;
  }

  if (ip.includes(":")) {
    if (ip === "::1") {
      return "::";
    }

    const segments = ip.split(":").filter(Boolean);
    if (segments.length === 0) {
      return "::";
    }

    return `${segments.slice(0, 3).join(":")}::`;
  }

  const octets = ip.split(".");
  if (octets.length === 4) {
    octets[3] = "0";
    return octets.join(".");
  }

  return ip;
}
