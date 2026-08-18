import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";
import { NextRequest } from "next/server";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email || typeof email !== "string" || !email.includes("@")) {
      return Response.json({ error: "Please provide a valid email." }, { status: 400 });
    }

    await db
      .insert(newsletterSubscribers)
      .values({ email })
      .onConflictDoUpdate({
        target: newsletterSubscribers.email,
        set: { createdAt: sql`now()` },
      });

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Failed to save newsletter subscriber", err);
    return Response.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
