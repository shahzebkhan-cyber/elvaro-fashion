import { db } from "@/db";
import { orders } from "@/db/schema";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

type OrderItemPayload = {
  name: string;
  size: string;
  color: string;
  qty: number;
  price: number;
};

function generateOrderNumber() {
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `ELV-${rand}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      phone,
      email,
      address,
      city,
      province,
      postalCode,
      paymentMethod,
      notes,
      items,
      subtotal,
      shipping,
      total,
    } = body as {
      fullName: string;
      phone: string;
      email: string;
      address: string;
      city: string;
      province: string;
      postalCode: string;
      paymentMethod: string;
      notes?: string;
      items: OrderItemPayload[];
      subtotal: number;
      shipping: number;
      total: number;
    };

    if (!fullName || !phone || !email || !address || !city || !province || !postalCode) {
      return Response.json({ error: "Missing required fields." }, { status: 400 });
    }
    if (!Array.isArray(items) || items.length === 0) {
      return Response.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const orderNumber = generateOrderNumber();

    const [created] = await db
      .insert(orders)
      .values({
        orderNumber,
        fullName,
        phone,
        email,
        address,
        city,
        province,
        postalCode,
        paymentMethod: paymentMethod || "cod",
        notes: notes || null,
        items,
        subtotal: String(subtotal),
        shipping: String(shipping),
        total: String(total),
      })
      .returning();

    return Response.json({ ok: true, orderNumber: created.orderNumber, id: created.id });
  } catch (err) {
    console.error("Failed to create order", err);
    return Response.json({ error: "Something went wrong placing your order." }, { status: 500 });
  }
}
