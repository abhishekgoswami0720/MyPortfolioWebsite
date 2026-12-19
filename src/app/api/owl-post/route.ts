import { readLetters, saveLetter } from "@/lib/owlery";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// POST /api/owl-post — a visitor sends a message from the contact form
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: pretend success, store nothing
  if (typeof body.website === "string" && body.website.trim()) {
    return Response.json({ ok: true });
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();

  if (!name || name.length > 100) return Response.json({ error: "Please enter your name." }, { status: 400 });
  if (!EMAIL.test(email) || email.length > 200) return Response.json({ error: "Please enter a valid email." }, { status: 400 });
  if (message.length < 10 || message.length > 3000)
    return Response.json({ error: "Message should be 10–3000 characters." }, { status: 400 });

  await saveLetter({ name, email, message });
  return Response.json({ ok: true }, { status: 201 });
}

// GET /api/owl-post — read your messages. Needs the OWLERY_KEY from .env.local
// sent as:  Authorization: Bearer <key>
export async function GET(request: Request) {
  const key = process.env.OWLERY_KEY;
  if (!key || request.headers.get("authorization") !== `Bearer ${key}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  return Response.json({ letters: await readLetters() });
}
