module.exports = [
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/worker_threads [external] (worker_threads, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("worker_threads", () => require("worker_threads"));

module.exports = mod;
}),
"[project]/app/api/invitation/pdf/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "dynamic",
    ()=>dynamic,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$wedding$2d$invitation$2d$pdf$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/wedding-invitation-pdf.ts [app-route] (ecmascript)");
;
;
const runtime = "nodejs";
const dynamic = "force-dynamic";
async function GET() {
    try {
        const pdf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$wedding$2d$invitation$2d$pdf$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createWeddingInvitationPdf"])();
        return new Response(pdf, {
            headers: {
                "Content-Type": "application/pdf",
                "Content-Disposition": 'attachment; filename="Daniel-and-Isata-Wedding-Invitation.pdf"',
                "Cache-Control": "no-store"
            }
        });
    } catch (error) {
        console.error("Unable to generate wedding invitation PDF:", error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: "Unable to generate the invitation PDF."
        }, {
            status: 500
        });
    }
}
}),
"[project]/lib/wedding-invitation-pdf.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createWeddingInvitationPdf",
    ()=>createWeddingInvitationPdf
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jspdf$2f$dist$2f$jspdf$2e$node$2e$min$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jspdf/dist/jspdf.node.min.js [app-route] (ecmascript)");
;
function createWeddingInvitationPdf(floralSide, floralBanner) {
    const pdf = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jspdf$2f$dist$2f$jspdf$2e$node$2e$min$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jsPDF"]({
        orientation: "portrait",
        unit: "mm",
        format: "a5"
    });
    const pageWidth = 148;
    const pageHeight = 210;
    const textWidth = 106;
    const textCenter = pageWidth / 2;
    function decoratePage(withFlorals = false) {
        pdf.setFillColor(250, 247, 239);
        pdf.rect(0, 0, pageWidth, pageHeight, "F");
        if (withFlorals) {
            pdf.addImage(floralSide, "PNG", 0, 0, 34, pageHeight);
            pdf.addImage(floralSide, "PNG", pageWidth - 34, 0, 34, pageHeight, undefined, "FAST", 180);
            pdf.addImage(floralBanner, "PNG", 0, 0, pageWidth, 35);
        }
        pdf.setDrawColor(201, 186, 145);
        pdf.setLineWidth(0.45);
        pdf.rect(5, 5, pageWidth - 10, pageHeight - 10);
        pdf.setDrawColor(225, 214, 188);
        pdf.setLineWidth(0.2);
        pdf.rect(7, 7, pageWidth - 14, pageHeight - 14);
    }
    function addCenteredText(text, y, size, color, style = "normal") {
        pdf.setFont("times", style);
        pdf.setFontSize(size);
        pdf.setTextColor(...color);
        pdf.text(text, textCenter, y, {
            align: "center",
            maxWidth: textWidth
        });
    }
    decoratePage(true);
    pdf.setFont("times", "bold");
    pdf.setFontSize(9);
    pdf.setTextColor(112, 70, 48);
    pdf.text("TOGETHER WITH THEIR FAMILIES", textCenter, 43, {
        align: "center"
    });
    pdf.setFont("times", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(116, 84, 66);
    pdf.text("YOU ARE INVITED TO THE WEDDING OF", textCenter, 51, {
        align: "center"
    });
    pdf.setTextColor(123, 66, 39);
    pdf.setFont("times", "italic");
    pdf.setFontSize(24);
    pdf.text("Daniel", textCenter, 72, {
        align: "center"
    });
    pdf.setFontSize(18);
    pdf.text("&", textCenter, 85, {
        align: "center"
    });
    pdf.setFontSize(24);
    pdf.text("Isata", textCenter, 99, {
        align: "center"
    });
    pdf.setDrawColor(191, 143, 82);
    pdf.setLineWidth(0.35);
    pdf.line(50, 106, 98, 106);
    pdf.setFont("times", "italic");
    pdf.setFontSize(9);
    pdf.setTextColor(91, 67, 54);
    pdf.text("Joyfully invite you to share in the celebration", textCenter, 114, {
        align: "center",
        maxWidth: 75
    });
    pdf.text("of their wedding.", textCenter, 120, {
        align: "center"
    });
    pdf.setDrawColor(169, 178, 184);
    pdf.setLineWidth(1.1);
    pdf.ellipse(textCenter - 3, 130, 6.5, 3.8, "S");
    pdf.ellipse(textCenter + 3, 130, 6.5, 3.8, "S");
    pdf.setDrawColor(255, 255, 255);
    pdf.setLineWidth(0.35);
    pdf.ellipse(textCenter - 3, 129.1, 4.7, 1, "S");
    pdf.ellipse(textCenter + 3, 129.1, 4.7, 1, "S");
    pdf.setFont("times", "bold");
    pdf.setFontSize(9);
    pdf.setTextColor(112, 70, 48);
    pdf.text("SATURDAY, APRIL 24, 2027", textCenter, 141, {
        align: "center"
    });
    pdf.setFontSize(8);
    pdf.text("CEREMONY · 12:30 PM", textCenter, 153, {
        align: "center"
    });
    pdf.setFont("times", "normal");
    pdf.setFontSize(8);
    pdf.text([
        "Kingdom Hall of Jehovah's Witnesses",
        "10 Lunar Street, Kissy, Freetown"
    ], textCenter, 160, {
        align: "center",
        lineHeightFactor: 1.4
    });
    pdf.setFont("times", "italic");
    pdf.setFontSize(8);
    pdf.text("With love, Daniel & Isata", textCenter, 177, {
        align: "center"
    });
    pdf.addPage("a5", "portrait");
    decoratePage(true);
    addCenteredText("Wedding Program", 29, 23, [
        54,
        35,
        29
    ], "italic");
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
        "Announcements and Reminders"
    ];
    pdf.setFont("times", "normal");
    pdf.setFontSize(11);
    pdf.setTextColor(38, 35, 59);
    let programY = 49;
    for (const item of program){
        const lines = pdf.splitTextToSize(item, textWidth - 8);
        pdf.circle(23, programY - 1, 0.6, "F");
        pdf.text(lines, 28, programY, {
            lineHeightFactor: 1.3
        });
        programY += lines.length * 5.5 + 2.5;
    }
    pdf.setDrawColor(201, 107, 60);
    pdf.line(30, 163, 60, 163);
    pdf.setFillColor(127, 48, 34);
    pdf.circle(textCenter, 163, 1.7, "F");
    pdf.line(88, 163, 118, 163);
    pdf.setFont("times", "italic");
    pdf.setFontSize(13);
    pdf.text([
        '"My dear one is mine"',
        "Song of Solomon 2:16"
    ], textCenter, 174, {
        align: "center",
        lineHeightFactor: 1.3
    });
    pdf.setFontSize(10);
    pdf.text("Daniel & Isata", textCenter, 193, {
        align: "center"
    });
    return pdf.output("arraybuffer");
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__1mx72l1._.js.map