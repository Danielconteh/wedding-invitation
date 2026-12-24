import QRCode from "qrcode";
import { NextResponse } from "next/server";
import { householdByCode } from "@/lib/store";
import { createWeddingInvitationPdf } from "@/lib/wedding-invitation-pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);
    if (contentLength > 20_000_000) {
      return NextResponse.json({ error: "The invitation image is too large to download." }, { status: 413 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "The invitation image could not be read." }, { status: 400 });
    }
    if (typeof body !== "object" || body === null || !("code" in body) || !("cardImage" in body) || !("cardWidth" in body) || !("cardHeight" in body)) {
      return NextResponse.json({ error: "The invitation image is incomplete." }, { status: 400 });
    }

    const { code, cardImage, cardWidth, cardHeight } = body;
    if (typeof code !== "string" || typeof cardImage !== "string" || cardImage.length > 19_000_000) {
      return NextResponse.json({ error: "The invitation image is invalid or too large." }, { status: 400 });
    }
    if (
      typeof cardWidth !== "number" || !Number.isFinite(cardWidth) || cardWidth <= 0 ||
      typeof cardHeight !== "number" || !Number.isFinite(cardHeight) || cardHeight <= 0 ||
      cardWidth * cardHeight > 12_000_000
    ) {
      return NextResponse.json({ error: "The invitation image dimensions are invalid." }, { status: 400 });
    }

    const imageMatch = /^data:image\/png;base64,([A-Za-z0-9+/]+={0,2})$/.exec(cardImage);
    if (!imageMatch) return NextResponse.json({ error: "The invitation image must be a PNG." }, { status: 400 });
    const invitationCard = Buffer.from(imageMatch[1], "base64");
    const pngSignature = [137, 80, 78, 71, 13, 10, 26, 10];
    if (invitationCard.length < pngSignature.length || !pngSignature.every((byte, index) => invitationCard[index] === byte)) {
      return NextResponse.json({ error: "The invitation image is not a valid PNG." }, { status: 400 });
    }

    const passcode = code.trim().toUpperCase();
    if (!passcode) return NextResponse.json({ error: "An invitation code is required." }, { status: 400 });
    const household = await householdByCode(passcode);
    if (!household) return NextResponse.json({ error: "Invitation not found." }, { status: 404 });

    const qrCode = await QRCode.toBuffer(JSON.stringify({ type: "wedding-gate-pass", passcode: household.passcode }), {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 256,
    });
    const pdf = createWeddingInvitationPdf(invitationCard, cardWidth, cardHeight, household.passcode, qrCode);

    return new Response(pdf, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="Daniel-and-Isata-Wedding-Invitation.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("Unable to generate wedding invitation PDF:", error);
    return NextResponse.json({ error: "Unable to generate the invitation PDF." }, { status: 500 });
  }
}
