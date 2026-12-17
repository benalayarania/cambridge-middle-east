import { siteConfig } from "./siteConfig";

export interface Enquiry {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  date: string;
  message: string;
}
export type SubmitResult = { ok: true; delivered: boolean } | { ok: false; reason: "notConfigured" | "failed" };

/**
 * Sends the consultation form to VITE_FORM_ENDPOINT as JSON.
 * - Endpoint set      -> real POST; success only if the server answers 2xx.
 * - No endpoint, DEV  -> lets you test the flow, but reports delivered:false so the UI says so.
 * - No endpoint, PROD -> fails honestly with "notConfigured". Nothing is pretended to be sent.
 */
export async function submitEnquiry(data: Enquiry, language: string): Promise<SubmitResult> {
  if (!siteConfig.formEndpoint) {
    return import.meta.env.DEV ? { ok: true, delivered: false } : { ok: false, reason: "notConfigured" };
  }
  try {
    const res = await fetch(siteConfig.formEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...data, language, source: "cambridge-middle-east-website" }),
    });
    return res.ok ? { ok: true, delivered: true } : { ok: false, reason: "failed" };
  } catch {
    return { ok: false, reason: "failed" };
  }
}
