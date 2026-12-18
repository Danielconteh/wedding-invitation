import { NextResponse } from "next/server";
import { deleteHousehold, updateHousehold } from "@/lib/store";
export const runtime = "nodejs";

export async function PATCH(request: Request, { params }: { params: Promise<{ code: string }> }) {
  try {
    const body = await request.json();
    const household = await updateHousehold((await params).code, body);
    return household ? NextResponse.json({ household }) : NextResponse.json({ error: "Household not found" }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "Invalid update" }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ code: string }> }) {
  const deleted = await deleteHousehold((await params).code);
  return deleted ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Household not found" }, { status: 404 });
}