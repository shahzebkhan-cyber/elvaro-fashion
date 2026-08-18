import { db } from "@/db";
import { contactMessages } from "@/db/schema";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return Response.json({ error: "Please fill in all required fields." }, { status: 400 });
    }

    await db.insert(contactMessages).values({
      name,
      email,
      subject: subject || null,
      message,
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Failed to save contact message", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
