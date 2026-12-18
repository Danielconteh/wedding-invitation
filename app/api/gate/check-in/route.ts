import { NextResponse } from "next/server";
import { checkIn } from "@/lib/store";
import { passcodeFromPayload } from "@/lib/passcode";
export const runtime = "nodejs";
export async function POST(request: Request) { try { const { payload, passcode } = await request.json(); const result = await checkIn(passcodeFromPayload(payload ?? passcode)); if (!result.household) return NextResponse.json({ checked_in: false, error: "Pass not recognised" }, { status: 404 }); if (result.alreadyCheckedIn) return NextResponse.json({ checked_in: false, already_checked_in: true, checked_in_at: result.household.checked_in_at, error: "This household has already checked in" }, { status: 409 }); return NextResponse.json({ checked_in: true, household: result.household }); } catch { return NextResponse.json({ checked_in: false, error: "Invalid request" }, { status: 400 }); } }
