import { NextResponse } from "next/server";
import { createHousehold, listHouseholds } from "@/lib/store";
export const runtime = "nodejs";

export async function GET() {
  const households = await listHouseholds();
  return NextResponse.json({ households });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const household = await createHousehold(body);
    return NextResponse.json({ household }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Unable to create household" }, { status: 400 });
  }
}