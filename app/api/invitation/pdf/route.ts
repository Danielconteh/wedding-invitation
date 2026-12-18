import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { createWeddingInvitationPdf } from "@/lib/wedding-invitation-pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const floralPath = path.join(process.cwd(), "public", "images", "floral-side.png");
    const floral = await readFile(floralPath);
    const floralData = `data:image/png;base64,${floral.toString("base64")}`;
    const pdf = createWeddingInvitationPdf(floralData);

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
