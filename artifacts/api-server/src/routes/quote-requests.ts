import { Router, type IRouter } from "express";
import { db, quoteRequestsTable } from "@workspace/db";
import { SubmitQuoteRequestBody, SubmitQuoteRequestResponse } from "@workspace/api-zod";

const router: IRouter = Router();
const attempts = new Map<string, { count: number; expires: number }>();
const windowMs = 15 * 60 * 1000;

router.post("/quote-requests", async (req, res): Promise<void> => {
  const now = Date.now();
  for (const [key, value] of attempts) {
    if (value.expires <= now) attempts.delete(key);
  }
  const key = req.ip ?? "unknown";
  const attempt = attempts.get(key) ?? { count: 0, expires: now + windowMs };
  attempt.count += 1;
  attempts.set(key, attempt);
  if (attempt.count > 10) {
    res.setHeader("Retry-After", Math.ceil((attempt.expires - now) / 1000));
    res.status(429).json({ error: "Too many requests. Please try again later or call (778) 392-6341." });
    return;
  }

  const parsed = SubmitQuoteRequestBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Please provide your name, phone, valid email, and a service. Your message is optional." });
    return;
  }
  const { fullName, phone, email, service, message } = parsed.data;
  if (fullName.trim().length < 2 || phone.replace(/\D/g, "").length < 7) {
    res.status(400).json({ error: "Please enter your full name and a valid phone number." });
    return;
  }

  try {
    const [saved] = await db.insert(quoteRequestsTable).values({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim().toLowerCase(),
      service,
      message: message?.trim() ?? "",
    }).returning({ id: quoteRequestsTable.id });
    res.status(201).json(SubmitQuoteRequestResponse.parse({
      reference: saved.id,
      message: "Your project request has been received. Thank you for contacting Zehner Construction Solutions.",
    }));
  } catch (error) {
    req.log.error({ err: error }, "Unable to save project inquiry");
    res.status(500).json({ error: "Your request could not be saved. Please try again or call (778) 392-6341." });
  }
});

export default router;
