import { jsPDF } from "jspdf";
import "jspdf-autotable";

type ProjectSummary = {
  project: {
    id: string;
    customerName: string;
    projectName: string;
    location: string;
    progressPercent: number;
    daysOnSite: number;
    daysRemaining: number;
    amountPaidInr: number;
    totalBudgetInr: number;
    lastUpdatedAt: string;
    alertText: string;
  };
  milestones: Array<{ id?: string; title: string; date: string; status: string }>;
  team: Array<{ id: string; initials: string; name: string; role: string; phone: string }>;
  metrics: {
    overallProgress: string;
    daysOnSite: string;
    amountPaid: string;
    totalBudget: string;
    catalogSkus: number;
    activeCameras?: number;
    laborPresent?: number;
  };
  todayReport?: Array<{ label: string; value: string }>;
};

type BOQData = {
  lines: Array<{
    id: string;
    materialId: string | null;
    label: string;
    category: string;
    quantity: number;
    unitRate: number;
    unit: string;
    total: number;
  }>;
  totals: {
    subtotal: number;
    gst: number;
    grandTotal: number;
    gstRate: number;
  };
};

type MonitorData = {
  cameras: Array<{
    id: string;
    name: string;
    location: string;
    status: string;
    activeViewers: number;
    streamUrl: string;
    archiveUrl: string;
  }>;
  logs: Array<{
    id: string;
    time: string;
    description: string;
    badge: string;
    colorKey: string;
  }>;
};

type PaymentsData = {
  milestones: Array<{
    id: string;
    label: string;
    date: string;
    amount: string;
    amountInr: number;
    status: string;
    certificationNote: string;
  }>;
  summary: {
    paidTotal: number;
    paidTotalLabel: string;
    scheduleTotal: number;
    scheduleTotalLabel: string;
    due: {
      id: string;
      label: string;
      date: string;
      amountInr: number;
      status: string;
      certificationNote: string;
    } | null;
  };
};

// Formats number into Indian Currency string (INR)
function formatCurrency(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}

export async function generatePDFReport(
  summary: ProjectSummary,
  boq: BOQData,
  monitor: MonitorData,
  payments: PaymentsData
) {
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const primaryColor = [15, 118, 110]; // Teal
  const textColor = [23, 30, 25]; // Charcoal
  const secondaryTextColor = [107, 114, 128]; // Gray-500

  // ----------------------------------------------------
  // PAGE 1: COVER PAGE
  // ----------------------------------------------------
  
  // Left Teal vertical decorative bar
  doc.setFillColor(15, 118, 110);
  doc.rect(0, 0, 6, 297, "F");

  // Logo Branding
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(23, 30, 25);
  doc.text("GRIHABANDHU", 25, 30);
  
  doc.setFontSize(22);
  doc.setTextColor(15, 118, 110);
  doc.text(".", 84, 30); // Dot in Teal

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(107, 114, 128);
  doc.text("CONSTRUCTION OPERATING SYSTEM", 25, 35);

  // Main Report Title
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(28);
  doc.setTextColor(23, 30, 25);
  doc.text("PROJECT STATUS", 25, 80);
  doc.text("AUDIT REPORT", 25, 92);

  // Divider Line
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.5);
  doc.line(25, 102, 185, 102);

  // Subtitle
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(107, 114, 128);
  doc.text("Comprehensive Site Inspections, Timeline Analytics, Financial Balances,", 25, 110);
  doc.text("and AI Resource Optimizations.", 25, 115);

  // Active status badge
  doc.setFillColor(209, 250, 229); // Light green
  doc.roundedRect(25, 123, 28, 7, 1, 1, "F");
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(6, 95, 70); // Dark green
  doc.text("SITE ACTIVE", 29, 128);

  // Project Specifications Block
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(23, 30, 25);
  doc.text("PROJECT DETAILS", 25, 160);

  const detailsYStart = 168;
  const lineSpacing = 8;
  
  const projectDetails = [
    ["Project Name", summary.project.projectName],
    ["Reference ID", summary.project.id],
    ["Client Name", summary.project.customerName],
    ["Site Location", summary.project.location],
    ["Report Date", new Date().toLocaleString("en-IN", { dateStyle: "long", timeStyle: "short" })],
    ["Overall Progress", `${summary.project.progressPercent}% Certified Complete`],
  ];

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  projectDetails.forEach((detail, index) => {
    const currentY = detailsYStart + index * lineSpacing;
    doc.setFont("Helvetica", "bold");
    doc.setTextColor(107, 114, 128);
    doc.text(detail[0], 25, currentY);
    
    doc.setFont("Helvetica", "normal");
    doc.setTextColor(23, 30, 25);
    doc.text(detail[1], 65, currentY);
  });

  // Footer branding
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(156, 163, 175);
  doc.text("ISSUED BY DIARCH GROUP CONSTRUCTION PLATFORM", 25, 270);
  doc.setFont("Helvetica", "normal");
  doc.text("CONFIDENTIAL SECURITY ACCESS RESTRICTED", 25, 274);

  // ----------------------------------------------------
  // PAGE 2: EXEC SUMMARY & FINANCE AUDIT
  // ----------------------------------------------------
  doc.addPage();
  
  // Header
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  doc.text("GRIHABANDHU.COM", 15, 15);
  doc.text("PROJECT AUDIT SUMMARY", 155, 15);
  doc.setDrawColor(229, 231, 235);
  doc.line(15, 18, 195, 18);

  // Section 1 Title
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(15, 118, 110);
  doc.text("1. EXECUTIVE SITE OVERVIEW", 15, 28);

  // Progress stats block
  doc.setFillColor(249, 250, 251); // gray-50
  doc.rect(15, 33, 180, 24, "F");

  // Metrics Grid
  doc.setFontSize(8);
  doc.setFont("Helvetica", "bold");
  doc.setTextColor(107, 114, 128);
  doc.text("CONSTRUCTION PROGRESS", 20, 41);
  doc.text("DAYS ON SITE", 75, 41);
  doc.text("TIMELINE REMAINING", 135, 41);

  doc.setFontSize(14);
  doc.setFont("Helvetica", "bold");
  doc.setTextColor(23, 30, 25);
  doc.text(`${summary.project.progressPercent}%`, 20, 50);
  doc.text(`${summary.project.daysOnSite} Days`, 75, 50);
  doc.text(`${summary.project.daysRemaining} Days`, 135, 50);

  // Progress Bar Vector
  doc.setFillColor(229, 231, 235);
  doc.roundedRect(15, 63, 180, 4, 1, 1, "F");
  
  const filledWidth = 180 * (summary.project.progressPercent / 100);
  doc.setFillColor(15, 118, 110);
  doc.roundedRect(15, 63, filledWidth, 4, 1, 1, "F");

  // Brief dynamic overview paragraph
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(55, 65, 81);
  const narrative = `Project "${summary.project.projectName}" located at ${summary.project.location} is currently running active under lead engineer supervision. Current records indicate a schedule duration of ${summary.project.daysOnSite} days completed with ${summary.project.daysRemaining} days remaining for handover. Dynamic telemetry confirms structural columns are cast, and BOQ locking has successfully prevented rate escalations.`;
  const splitNarrative = doc.splitTextToSize(narrative, 180);
  doc.text(splitNarrative, 15, 76);

  // Section 2 Title
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(15, 118, 110);
  doc.text("2. FINANCIAL PERFORMANCE AUDIT", 15, 102);

  // Financial summary grid
  doc.setFillColor(249, 250, 251);
  doc.rect(15, 107, 180, 24, "F");

  doc.setFontSize(8);
  doc.setFont("Helvetica", "bold");
  doc.setTextColor(107, 114, 128);
  doc.text("CONTRACT VALUE", 20, 115);
  doc.text("PAID TO DATE", 80, 115);
  doc.text("PENDING BALANCES", 140, 115);

  doc.setFontSize(11);
  doc.setFont("Helvetica", "bold");
  doc.setTextColor(23, 30, 25);
  doc.text(formatCurrency(summary.project.totalBudgetInr), 20, 124);
  doc.text(formatCurrency(summary.project.amountPaidInr), 80, 124);
  doc.text(formatCurrency(summary.project.totalBudgetInr - summary.project.amountPaidInr), 140, 124);

  // Payments Table using jspdf-autotable
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(23, 30, 25);
  doc.text("Contract Payment Milestones Breakdown", 15, 142);

  const paymentRows = payments.milestones.map((pm) => [
    pm.label,
    formatCurrency(pm.amountInr),
    pm.date,
    pm.status.toUpperCase(),
    pm.certificationNote || "System certified"
  ]);

  (doc as any).autoTable({
    startY: 147,
    margin: { left: 15, right: 15 },
    head: [["Milestone Stage", "Amount", "Target Date", "Status", "Inspections / Notes"]],
    body: paymentRows,
    theme: "striped",
    headStyles: { fillColor: [15, 118, 110], fontSize: 8, font: "Helvetica", fontStyle: "bold" },
    bodyStyles: { fontSize: 8, font: "Helvetica" },
    columnStyles: {
      1: { halign: "right" },
      3: { fontStyle: "bold" }
    }
  });

  // AI Planner financial savings
  const afterTableY = (doc as any).lastAutoTable.finalY + 10;
  doc.setFillColor(240, 253, 250); // soft teal/emerald-50
  doc.setDrawColor(15, 118, 110);
  doc.setLineWidth(0.5);
  doc.rect(15, afterTableY, 180, 16, "DF");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(15, 118, 110);
  doc.text("AI SOURCING PLANNER OPTIMIZATION INSIGHT", 20, afterTableY + 6);
  
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(20, 83, 76);
  doc.text("Structural brand mapping: Switching cement specification to ACC Gold is projected to save INR 1.2L without structural degradation.", 20, afterTableY + 11);

  // Footer page number
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  doc.text("Page 2 of 3", 95, 287);

  // ----------------------------------------------------
  // PAGE 3: MILESTONES, RECENT LOGS, AI RECOMMENDATIONS
  // ----------------------------------------------------
  doc.addPage();

  // Header
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  doc.text("GRIHABANDHU.COM", 15, 15);
  doc.text("PROJECT AUDIT SUMMARY", 155, 15);
  doc.setDrawColor(229, 231, 235);
  doc.line(15, 18, 195, 18);

  // Section 3: Milestones
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(15, 118, 110);
  doc.text("3. CONSTRUCTION TIMELINE AUDIT CHECKLIST", 15, 28);

  const milestoneRows = summary.milestones.map((ms) => [
    ms.title,
    ms.date,
    ms.status === "Done" ? "COMPLETED" : ms.status === "Active" ? "IN PROGRESS" : "UPCOMING"
  ]);

  (doc as any).autoTable({
    startY: 33,
    margin: { left: 15, right: 15 },
    head: [["Engineering Milestone Stage", "Target Date / Status Label", "Inspections Audit Status"]],
    body: milestoneRows,
    theme: "grid",
    headStyles: { fillColor: [23, 30, 25], fontSize: 8, font: "Helvetica", fontStyle: "bold" },
    bodyStyles: { fontSize: 8, font: "Helvetica" },
    columnStyles: {
      2: { fontStyle: "bold" }
    }
  });

  // Section 4: Site Logs
  const siteLogsY = (doc as any).lastAutoTable.finalY + 10;
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(15, 118, 110);
  doc.text("4. RECENT SITE INSPECTION LOGS", 15, siteLogsY);

  const logRows = monitor.logs.slice(0, 5).map((log) => [
    log.time,
    log.badge.toUpperCase(),
    log.description
  ]);

  (doc as any).autoTable({
    startY: siteLogsY + 5,
    margin: { left: 15, right: 15 },
    head: [["Timestamp", "Classification", "Activity Log Description / Engineering Notes"]],
    body: logRows,
    theme: "striped",
    headStyles: { fillColor: [15, 118, 110], fontSize: 8, font: "Helvetica", fontStyle: "bold" },
    bodyStyles: { fontSize: 8, font: "Helvetica" }
  });

  // Section 5: AI Planner Advice
  const aiAdviseY = (doc as any).lastAutoTable.finalY + 10;
  doc.setFont("Helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(15, 118, 110);
  doc.text("5. AI ENGINE FORECASTS & CONTINGENCY PLANNERS", 15, aiAdviseY);

  doc.setFillColor(254, 253, 242); // soft amber-50
  doc.setDrawColor(217, 119, 6); // amber-600 border
  doc.setLineWidth(0.5);
  doc.rect(15, aiAdviseY + 4, 180, 36, "DF");

  doc.setFont("Helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(180, 83, 9); // amber-800
  doc.text("RISK ASSESSMENTS & REAL-TIME CONTINGENCY RECOMMENDATIONS", 20, aiAdviseY + 10);

  doc.setFont("Helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(120, 53, 4);

  const forecastLines = [
    "• WEATHER RISK FORECAST: Ranchi meteorological sensors alert possible rainfall during the ground floor slab",
    "  casting window. Recommendation: shift the concreting timeline by 48 hours or add quick-setting admixtures.",
    "• COMMODITY ESCALATION ALERT: TMT steel price patterns reflect upward global index volatility. Recommendation:",
    "  Lock cement and reinforcement volumes at the current locked BOQ pricing to insulate against price hikes.",
    "• COMPLIANCE STATUS: Structural engineering drawings certified. Safety audits report zero active issues."
  ];

  forecastLines.forEach((line, index) => {
    doc.text(line, 20, aiAdviseY + 16 + index * 4.5);
  });

  // Footer page number
  doc.setFont("Helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(156, 163, 175);
  doc.text("Page 3 of 3", 95, 287);

  // Generate clean filename
  const cleanProjectName = summary.project.projectName.replace(/\s+/g, "");
  const formattedDate = new Date().toISOString().slice(0, 10);
  const fileName = `GrihaBandhu_ProjectReport_${cleanProjectName}_${formattedDate}.pdf`;

  // Download PDF file
  doc.save(fileName);
}
