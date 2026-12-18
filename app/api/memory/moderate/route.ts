import { NextResponse } from "next/server";
import { setPhotoStatus } from "@/lib/store";
export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const { id, status } = await request.json();
    if (!id || !["approved", "rejected"].includes(status)) {
      return NextResponse.json({ error: "Invalid moderation request" }, { status: 400 });
    }
    const photo = await setPhotoStatus(id, status);
    return photo ? NextResponse.json({ photo }) : NextResponse.json({ error: "Photo not found" }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "Unable to moderate photo" }, { status: 400 });
  }
}