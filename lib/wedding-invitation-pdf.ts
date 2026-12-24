import { jsPDF } from "jspdf";

export function createWeddingInvitationPdf(
  invitationCard: Uint8Array,
  cardWidth: number,
  cardHeight: number,
  passcode: string,
  qrCode: Uint8Array,
): ArrayBuffer {
  const pageWidth = 148;
  const pageHeight = 210;
  const textCenter = pageWidth / 2;
  const cardX = 5;
  const cardY = 5;
  const cardWidthMm = pageWidth - cardX * 2;
  const cardHeightMm = cardWidthMm * cardHeight / cardWidth;
  const firstPageHeight = cardY + cardHeightMm + 52;
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: [pageWidth, firstPageHeight] });

  function decoratePage() {
    pdf.setFillColor(250, 247, 239);
    pdf.rect(0, 0, pageWidth, pageHeight, "F");
    pdf.setDrawColor(127, 48, 34);
    pdf.setLineWidth(0.5);
    pdf.rect(5, 5, pageWidth - 10, pageHeight - 10);
    pdf.setDrawColor(208, 192, 160);
    pdf.setLineWidth(0.25);
    pdf.rect(7, 7, pageWidth - 14, pageHeight - 14);
  }

  pdf.setFillColor(248, 240, 229);
  pdf.rect(0, 0, pageWidth, firstPageHeight, "F");
  pdf.addImage(invitationCard, "PNG", cardX, cardY, cardWidthMm, cardHeightMm);
  pdf.setDrawColor(201, 107, 60);
  pdf.setLineDashPattern([1, 1], 0);
  pdf.line(25, cardY + cardHeightMm + 5, 123, cardY + cardHeightMm + 5);
  pdf.setLineDashPattern([], 0);
  pdf.addImage(qrCode, "PNG", textCenter - 12, cardY + cardHeightMm + 8, 24, 24);
  pdf.setFont("times", "bold");
  pdf.setFontSize(6);
  pdf.setTextColor(154, 82, 50);
  pdf.text("GATE PASS CODE", textCenter, cardY + cardHeightMm + 36, { align: "center" });
  pdf.setFont("courier", "bold");
  pdf.setFontSize(11);
  pdf.setTextColor(54, 35, 29);
  pdf.text(passcode, textCenter, cardY + cardHeightMm + 43, { align: "center" });

  pdf.addPage("a5", "portrait");
  pdf.setPage(2);
  decoratePage();
  pdf.setFont("times", "italic");
  pdf.setFontSize(23);
  pdf.setTextColor(54, 35, 29);
  pdf.text("Wedding Program", textCenter, 29, { align: "center" });
  pdf.setDrawColor(201, 107, 60);
  pdf.line(30, 35, 60, 35);
  pdf.setFillColor(127, 48, 34);
  pdf.circle(textCenter, 35, 1.7, "F");
  pdf.line(88, 35, 118, 35);

  const program = [
    "Arrival of the Bride",
    "Welcome and Announcements",
    "Opening song - 106 Cultivating the Quality of Love",
    "Opening Prayer",
    "Wedding Discourse",
    "Officiation",
    "Closing Prayer",
    "Closing song - 131 What God Has Yoked Together",
    "Announcements and Reminders",
  ];
  pdf.setFont("times", "normal");
  pdf.setFontSize(11);
  pdf.setTextColor(38, 35, 59);
  let programY = 49;
  for (const item of program) {
    const lines = pdf.splitTextToSize(item, 92);
    pdf.circle(23, programY - 1, 0.6, "F");
    pdf.text(lines, 28, programY, { lineHeightFactor: 1.3 });
    programY += lines.length * 5.5 + 2.5;
  }

  pdf.setDrawColor(201, 107, 60);
  pdf.line(30, 163, 60, 163);
  pdf.setFillColor(127, 48, 34);
  pdf.circle(textCenter, 163, 1.7, "F");
  pdf.line(88, 163, 118, 163);
  pdf.setFont("times", "italic");
  pdf.setFontSize(13);
  pdf.text(['"My dear one is mine"', "Song of Solomon 2:16"], textCenter, 174, { align: "center", lineHeightFactor: 1.3 });
  pdf.setFontSize(10);
  pdf.text("Daniel & Isata", textCenter, 193, { align: "center" });

  return pdf.output("arraybuffer");
}
