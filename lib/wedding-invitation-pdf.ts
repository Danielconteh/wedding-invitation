import { jsPDF } from "jspdf";

export function createWeddingInvitationPdf(floralSide: string, passcode: string, qrCode: Uint8Array): ArrayBuffer {
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a5" });
  const pageWidth = 148;
  const pageHeight = 210;
  const textWidth = 96;
  const textCenter = 91;
  const floralX = 6;
  const floralWidth = 34;

  function decoratePage(withFlorals = false) {
    pdf.setFillColor(250, 247, 239);
    pdf.rect(0, 0, pageWidth, pageHeight, "F");
    if (withFlorals) {
      pdf.addImage(floralSide, "PNG", floralX, 7, floralWidth, pageHeight - 14);
    }
    pdf.setDrawColor(127, 48, 34);
    pdf.setLineWidth(0.5);
    pdf.rect(5, 5, pageWidth - 10, pageHeight - 10);
    pdf.setDrawColor(208, 192, 160);
    pdf.setLineWidth(0.25);
    pdf.rect(7, 7, pageWidth - 14, pageHeight - 14);
  }

  function addCenteredText(text: string, y: number, size: number, style: "normal" | "bold" | "italic" = "normal") {
    pdf.setFont("times", style);
    pdf.setFontSize(size);
    pdf.setTextColor(54, 35, 29);
    pdf.text(text, textCenter, y, { align: "center", maxWidth: textWidth });
  }

  decoratePage(true);
  addCenteredText("Daniel Okentu Conteh", 28, 17, "italic");
  addCenteredText("&", 37, 14, "italic");
  addCenteredText("Isata Monjama Sheriff", 46, 17, "italic");
  pdf.setDrawColor(208, 192, 160);
  pdf.line(54, 53, 128, 53);
  addCenteredText("Request the pleasure of your company to celebrate", 60, 8, "italic");
  addCenteredText("their wedding", 64, 8, "italic");

  pdf.setFont("times", "bold");
  pdf.setFontSize(8);
  pdf.setTextColor(154, 82, 50);
  pdf.text("APRIL", textCenter, 75, { align: "center" });

  pdf.setDrawColor(127, 105, 150);
  pdf.setLineWidth(0.6);
  pdf.line(61, 80, 61, 97);
  pdf.line(121, 80, 121, 97);
  pdf.setFont("times", "normal");
  pdf.setFontSize(6.5);
  pdf.setTextColor(127, 105, 150);
  pdf.text("SATURDAY", 58, 90, { align: "right" });
  pdf.text("AT 12:30 PM", 124, 90, { align: "left" });
  pdf.setFontSize(21);
  pdf.text("24", textCenter, 93, { align: "center" });
  pdf.setFontSize(11);
  pdf.text("2027", textCenter, 104, { align: "center" });

  pdf.setFont("times", "bold");
  pdf.setFontSize(6.5);
  pdf.setTextColor(154, 106, 34);
  pdf.text("WEDDING CEREMONY · 12:30 PM", textCenter, 113, { align: "center" });
  pdf.setFont("times", "normal");
  pdf.setFontSize(7);
  pdf.setTextColor(118, 107, 150);
  pdf.text(["Kingdom Hall of Jehovah's Witnesses", "10 Lunar Street, Kissy, Freetown"], textCenter, 118, { align: "center", lineHeightFactor: 1.2 });
  pdf.setDrawColor(208, 192, 160);
  pdf.line(57, 128, 125, 128);
  pdf.setFont("times", "bold");
  pdf.setFontSize(6.5);
  pdf.setTextColor(154, 106, 34);
  pdf.text("WEDDING DINNER · 5:00 PM", textCenter, 134, { align: "center" });
  pdf.setFont("times", "normal");
  pdf.setFontSize(7);
  pdf.setTextColor(118, 107, 150);
  pdf.text(["20/20 Entertainment Hall, Approved School Road", "Portee, Freetown, Western Area"], textCenter, 139, { align: "center", lineHeightFactor: 1.2 });

  pdf.addImage(qrCode, "PNG", 78.5, 147, 25, 25);
  pdf.setFont("times", "bold");
  pdf.setFontSize(6);
  pdf.setTextColor(154, 82, 50);
  pdf.text("GATE PASS CODE", textCenter, 177, { align: "center" });
  pdf.setFont("courier", "bold");
  pdf.setFontSize(11);
  pdf.setTextColor(54, 35, 29);
  pdf.text(passcode, textCenter, 184, { align: "center" });

  pdf.addPage("a5", "portrait");
  decoratePage();
  addCenteredText("Wedding Program", 29, 23, "italic");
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
