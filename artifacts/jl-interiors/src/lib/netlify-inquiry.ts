import type { InquiryInput } from "@workspace/api-client-react";

export const NETLIFY_FORM_NAME = "jl-quote-request";

export async function submitNetlifyInquiry(
  data: InquiryInput,
  baseUrl: string,
  request: typeof fetch = fetch,
): Promise<{ message: string }> {
  // Keep this field list in sync with the build-time form in index.html.
  const body = new URLSearchParams({
    "form-name": NETLIFY_FORM_NAME,
    name: data.name,
    email: data.email,
    phone: data.phone || "",
    service: data.service,
    message: data.message,
    website: data.website || "",
  });
  const response = await request(baseUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!response.ok) {
    throw new Error(
      response.status === 429
        ? "Too many requests. Please wait a moment before trying again."
        : "We couldn't submit your enquiry. Please try again or call 250-826-4810.",
    );
  }
  // Netlify accepts the submission but does not return a reference or promise
  // notification delivery. Never generate a fake receipt number.
  return {
    message: "Thank you. Your enquiry has been submitted. For immediate assistance, call 250-826-4810.",
  };
}
