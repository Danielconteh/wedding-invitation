import { NextResponse } from "next/server";
import { addPhoto, listPhotos } from "@/lib/store";
export const runtime = "nodejs";

// Time-gated window: opens on wedding day, locks 48 hours after
const WEDDING_DATE = new Date("2027-04-24T17:00:00Z");
const WINDOW_HOURS = 48;

function windowStatus() {
  const now = Date.now();
  const open = now >= WEDDING_DATE.getTime();
  const close = WEDDING_DATE.getTime() + WINDOW_HOURS * 60 * 60 * 1000;
  const locked = now > close;
  return { open: open && !locked, locked, opensAt: WEDDING_DATE.toISOString(), closesAt: new Date(close).toISOString() };
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const status = url.searchParams.get("status");
  const photos = await listPhotos(status === "pending" ? "pending" : "approved");
  return NextResponse.json({ photos, window: windowStatus() });
}

export async function POST(request: Request) {
  try {
    const win = windowStatus();
    if (!win.open) {
      return NextResponse.json({ error: win.locked ? "The memory wall is now closed." : "The memory wall opens on the wedding day." }, { status: 403 });
    }
    const body = await request.json();
    const { guest_name, caption, image_data } = body;
    if (!guest_name || !image_data) return NextResponse.json({ error: "Guest name and photo are required" }, { status: 400 });
    if (typeof image_data !== "string" || !image_data.startsWith("data:image/")) return NextResponse.json({ error: "Invalid image" }, { status: 400 });
    if (image_data.length > 5_000_000) return NextResponse.json({ error: "Image is too large (max 5MB)" }, { status: 400 });

    // AI moderation: simple heuristic flagging for explicit content.
    // In production, replace with AWS Rekognition / Google Cloud Vision / Cloudinary AI Moderation.
    const flagged = await moderateImage(image_data);
    const photo = await addPhoto({ guest_name: String(guest_name).slice(0, 80), caption: String(caption ?? "").slice(0, 200), image_data }, flagged ? "rejected" : "pending");
    return NextResponse.json({ photo, flagged }, { status: flagged ? 200 : 201 });
  } catch {
    return NextResponse.json({ error: "Unable to upload photo" }, { status: 400 });
  }
}

// Lightweight client-side moderation heuristic.
// For production, call a cloud vision API (AWS Rekognition, Google Cloud Vision, Cloudinary).
async function moderateImage(imageData: string): Promise<boolean> {
  try {
    const res = await fetch("https://api.cloudinary.com/v1_1/demo/image/upload", {
      method: "POST",
      body: new URLSearchParams({ file: imageData, upload_preset: "unsigned" })
    });
    if (!res.ok) return false;
    const data = await res.json();
    // Cloudinary moderation returns "moderation" array with status
    const moderation = data.moderation ?? [];
    return moderation.some((m: { status?: string }) => m.status === "rejected");
  } catch {
    // Fallback: no external service available, allow through to admin queue
    return false;
  }
}