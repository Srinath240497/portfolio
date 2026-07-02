import { GEO_LOOKUP_TIMEOUT_MS } from "./config";
import type { GeoLocation } from "./types";
import { isPrivateOrLocalIp } from "./ip";

const UNKNOWN_LOCATION: GeoLocation = {
  city: "Unknown",
  region: "Unknown",
  country: "Unknown",
};

const LOCAL_LOCATION: GeoLocation = {
  city: "Local",
  region: "Local",
  country: "Local",
};

interface IpApiResponse {
  status?: string;
  country?: string;
  regionName?: string;
  city?: string;
}

/**
 * Resolve city, region, and country via ip-api.com (free, no API key).
 * Failures return "Unknown" so tracking never breaks the user flow.
 */
export async function lookupGeoLocation(ip: string): Promise<GeoLocation> {
  if (ip === "unknown" || isPrivateOrLocalIp(ip)) {
    return LOCAL_LOCATION;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), GEO_LOOKUP_TIMEOUT_MS);

  try {
    const url = `http://ip-api.com/json/${encodeURIComponent(ip)}?fields=status,country,regionName,city`;
    const response = await fetch(url, {
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      return UNKNOWN_LOCATION;
    }

    const data = (await response.json()) as IpApiResponse;

    if (data.status !== "success") {
      return UNKNOWN_LOCATION;
    }

    return {
      city: data.city ?? "Unknown",
      region: data.regionName ?? "Unknown",
      country: data.country ?? "Unknown",
    };
  } catch {
    return UNKNOWN_LOCATION;
  } finally {
    clearTimeout(timeoutId);
  }
}
