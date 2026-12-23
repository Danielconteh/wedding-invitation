import { readFile } from "node:fs/promises";
import path from "node:path";
import QRCode from "qrcode";
import { NextResponse } from "next/server";
import { householdByCode } from "@/lib/store";
import { createWeddingInvitationPdf } from "@/lib/wedding-invitation-pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const passcode = new URL(request.url).searchParams.get("code")?.trim().toUpperCase();
    if (!passcode) return NextResponse.json({ error: "An invitation code is required." }, { status: 400 });
    const household = await householdByCode(passcode);
    if (!household) return NextResponse.json({ error: "Invitation not found." }, { status: 404 });

    const imagesDirectory = path.join(process.cwd(), "public", "images");
    const floralSide = await readFile(path.join(imagesDirectory, "floral-side.png"));
    const qrCode = await QRCode.toBuffer(JSON.stringify({ type: "wedding-gate-pass", passcode: household.passcode }), {
      errorCorrectionLevel: "M",
      margin: 1,
      width: 256,
    });
    const pdf = createWeddingInvitationPdf(`data:image/png;base64,${floralSide.toString("base64")}`, household.passcode, qrCode);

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
