import { randomUUID } from "node:crypto";
import { Router, type IRouter } from "express";
import { db, inquiriesTable } from "@workspace/db";
import { SubmitInquiryBody, SubmitInquiryResponse } from "@workspace/api-zod";

const router: IRouter = Router();
const attempts = new Map<string, { count: number; expires: number }>();
const windowMs = 15 * 60 * 1000;

// No inquiry-list endpoint is public: contact details remain server-side.
router.post("/inquiries", async (req, res): Promise<void> => {
  const origin = req.get("origin");
  if (origin && new URL(origin).host !== req.get("host") &&
      new URL(origin).host !== req.get("x-forwarded-host")) {
    res.status(403).json({ error: "Please submit the form from this website." });
    return;
  }

  const now = Date.now();
  for (const [key, value] of attempts) {
    if (value.expires <= now) attempts.delete(key);
  }
  const key = req.ip || "unknown";
  const previous = attempts.get(key);
  if (previous && previous.count >= 8) {
    res.set("Retry-After", String(Math.ceil((previous.expires - now) / 1000)));
    res.status(429).json({ error: "Too many requests. Please try again later or call 250-826-4810." });
    return;
  }
  attempts.set(key, { count: (previous?.count || 0) + 1, expires: previous?.expires || now + windowMs });

  const parsed = SubmitInquiryBody.safeParse(req.body);
  if (!parsed.success || (parsed.success &&
      (!parsed.data.name.trim() || parsed.data.message.trim().length < 5))) {
    res.status(400).json({ error: "Please enter your name, a valid email, a service and a message of at least 5 characters." });
    return;
  }
  if (parsed.data.website) {
    res.status(400).json({ error: "Unable to submit. Please call 250-826-4810." });
    return;
  }
  const reference = `JL-${randomUUID().slice(0, 8).toUpperCase()}`;
  try {
    await db.insert(inquiriesTable).values({
      reference,
      name: parsed.data.name.trim(),
      email: parsed.data.email.trim(),
      phone: parsed.data.phone?.trim() || null,
      service: parsed.data.service,
      message: parsed.data.message.trim(),
    });
    res.status(201).json(SubmitInquiryResponse.parse({
      reference,
      message: "Your inquiry has been saved. For immediate assistance, call 250-826-4810.",
    }));
  } catch {
    req.log.error("Unable to save project inquiry");
    res.status(503).json({ error: "Your inquiry could not be saved. Please try again or call 250-826-4810." });
  }
});

export default router;
