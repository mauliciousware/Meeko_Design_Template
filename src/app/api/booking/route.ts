import { createHash } from "node:crypto";

const recent: number[] = [];

export async function POST(request: Request) {
  if (
    request.headers.get("content-type")?.split(";")[0] !== "application/json"
  ) {
    return new Response(null, { status: 415 });
  }
  const data = await request.json().catch(() => null);
  const { name, email, phone, method, reachTime, summary, website } = data ?? {};
  if (
    website ||
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
    typeof phone !== "string" ||
    phone.length > 30 ||
    !/^\+?[0-9 ().-]+$/.test(phone) ||
    !/^\d{7,15}$/.test(phone.replace(/\D/g, "")) ||
    !["Email", "Phone call", "Text message"].includes(method) ||
    typeof reachTime !== "string" ||
    !reachTime.trim() ||
    reachTime.length > 100 ||
    /[\r\n]/.test(reachTime) ||
    typeof summary !== "string" ||
    !summary.startsWith("My celebration\nEvent: ") ||
    summary.length > 4000
  ) {
    return new Response(null, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) return new Response(null, { status: 503 });

  // Limit outgoing mail across this single NAS instance.
  const now = Date.now();
  while (recent.length && recent[0] <= now - 60000) recent.shift();
  if (recent.length >= 10) return new Response(null, { status: 429 });
  recent.push(now);

  const text = `Name: ${name.trim()}\nEmail: ${email}\nPhone: ${phone}\nPreferred contact: ${method}\nBest time: ${reachTime.trim()}\n\n${summary}`;
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      "Idempotency-Key": createHash("sha256").update(text).digest("hex"),
    },
    body: JSON.stringify({
      from: "DJ Good Vibes <bookings@djgoodvibesny.com>",
      to: ["Djgoodvibesny@outlook.com"],
      reply_to: email,
      subject: "New event inquiry from DJ Good Vibes",
      text,
    }),
    signal: AbortSignal.timeout(12000),
  }).catch(() => null);

  if (!response?.ok) {
    console.error(
      "Booking email failed",
      response?.status ?? "connection error",
    );
    return new Response(null, { status: 502 });
  }
  return Response.json({ sent: true });
}
