import { jsPDF } from "jspdf";

const weddingNames = ["Daniel Okentu Conteh", "&", "Isata Monjama Sheriff"];

export function createWeddingInvitationPdf(floralData: string): ArrayBuffer {
  const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a5" });
  const pageWidth = 148;
  const pageHeight = 210;
  const textWidth = 92;
  const textCenter = 95;
  const floralX = 6;
  const floralWidth = 34;

  function decoratePage() {
    pdf.setFillColor(250, 247, 239);
    pdf.rect(0, 0, pageWidth, pageHeight, "F");
    pdf.setDrawColor(127, 48, 34);
    pdf.setLineWidth(0.5);
    pdf.rect(5, 5, pageWidth - 10, pageHeight - 10);
    pdf.setDrawColor(208, 192, 160);
    pdf.setLineWidth(0.25);
    pdf.rect(7, 7, pageWidth - 14, pageHeight - 14);
    pdf.addImage(floralData, "PNG", floralX, 7, floralWidth, pageHeight - 14);
  }

  function addCenteredText(text: string, y: number, size: number, style: "normal" | "bold" | "italic" = "normal") {
    pdf.setFont("times", style);
    pdf.setFontSize(size);
    pdf.setTextColor(54, 35, 29);
    pdf.text(text, textCenter, y, { align: "center", maxWidth: textWidth });
  }

  decoratePage();
  pdf.setFont("times", "bold");
  pdf.setFontSize(9);
  pdf.setTextColor(154, 82, 50);
  pdf.text("TOGETHER WITH THEIR FAMILIES", textCenter, 27, { align: "center" });
  addCenteredText(weddingNames[0], 50, 20, "italic");
  addCenteredText("&", 61, 17, "italic");
  addCenteredText(weddingNames[2], 72, 20, "italic");
  pdf.setDrawColor(208, 192, 160);
  pdf.line(54, 80, 136, 80);
  addCenteredText("We joyfully invite you to celebrate", 89, 11, "italic");
  addCenteredText("our wedding day", 96, 11, "italic");

  pdf.setFillColor(248, 240, 229);
  pdf.setDrawColor(201, 107, 60);
  pdf.setLineWidth(0.5);
  pdf.roundedRect(48, 104, 94, 13, 6, 6, "F");
  pdf.roundedRect(48, 104, 94, 13, 6, 6, "S");
  pdf.setFont("times", "normal");
  pdf.setFontSize(12);
  pdf.setTextColor(59, 39, 28);
  pdf.text("Saturday, April 24, 2027", textCenter, 112.5, { align: "center" });

  pdf.setTextColor(54, 35, 29);
  pdf.setFont("times", "bold");
  pdf.setFontSize(10);
  pdf.text("CEREMONY - 12:30pm", textCenter, 131, { align: "center" });
  pdf.setFont("times", "normal");
  pdf.setFontSize(10);
  pdf.text(["10 Lunar Street, Kissy", "Kingdom Hall, Freetown, SL"], textCenter, 140, { align: "center", lineHeightFactor: 1.4 });
  pdf.setDrawColor(208, 192, 160);
  pdf.line(60, 154, 130, 154);
  pdf.setFont("times", "bold");
  pdf.setFontSize(9);
  pdf.text("WEDDING DINNER - 5:00 PM", textCenter, 163, { align: "center" });
  pdf.setFont("times", "normal");
  pdf.setFontSize(8);
  pdf.text(["20/20 Entertainment Hall", "Approved School Road, Portee,", "Freetown, Western Area"], textCenter, 171, { align: "center", lineHeightFactor: 1.4 });
  pdf.setFont("times", "italic");
  pdf.setFontSize(9);
  pdf.text("With love, Isata & Daniel", textCenter, 194, { align: "center" });

  pdf.addPage("a5", "portrait");
  decoratePage();
  pdf.setFont("times", "italic");
  pdf.setFontSize(23);
  pdf.setTextColor(54, 35, 29);
  pdf.text("Wedding Program", textCenter, 29, { align: "center" });
  pdf.setDrawColor(201, 107, 60);
  pdf.line(51, 35, 81, 35);
  pdf.setFillColor(127, 48, 34);
  pdf.circle(91, 35, 1.7, "F");
  pdf.line(101, 35, 131, 35);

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
    const lines = pdf.splitTextToSize(item, textWidth);
    pdf.circle(47, programY - 1, 0.6, "F");
    pdf.text(lines, 52, programY, { lineHeightFactor: 1.3 });
    programY += lines.length * 5.5 + 2.5;
  }

  pdf.setDrawColor(201, 107, 60);
  pdf.line(51, 163, 81, 163);
  pdf.setFillColor(127, 48, 34);
  pdf.circle(91, 163, 1.7, "F");
  pdf.line(101, 163, 131, 163);
  pdf.setFont("times", "italic");
  pdf.setFontSize(13);
  pdf.text(['"My dear one is mine"', "Song of Solomon 2:16"], textCenter, 174, { align: "center", lineHeightFactor: 1.3 });
  pdf.setFontSize(10);
  pdf.text("Daniel & Isata", textCenter, 193, { align: "center" });

  return pdf.output("arraybuffer");
}
