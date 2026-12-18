import { NextResponse } from "next/server";
import { householdByCode, saveRsvp } from "@/lib/store";
export const runtime = "nodejs";
export async function GET(_: Request, { params }: { params: Promise<{ code: string }> }) { const household = await householdByCode((await params).code); return household ? NextResponse.json(household) : NextResponse.json({ error: "Invitation not found" }, { status: 404 }); }
export async function PATCH(request: Request, { params }: { params: Promise<{ code: string }> }) { try { const body = await request.json(); const household = await saveRsvp((await params).code, body.guests); return household ? NextResponse.json(household) : NextResponse.json({ error: "Invitation not found" }, { status: 404 }); } catch { return NextResponse.json({ error: "Please submit a valid guest list" }, { status: 400 }); } }
