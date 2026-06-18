import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { ClientConfig, WashProgram } from "@/contexts/CatalogueContext";

// Gold / warm brown color from our palette
const PRIMARY_RGB: [number, number, number] = [160, 110, 50];
const DARK_RGB: [number, number, number] = [50, 40, 30];
const LIGHT_BG: [number, number, number] = [250, 247, 242];
const WHITE: [number, number, number] = [255, 255, 255];
const MUTED_RGB: [number, number, number] = [120, 110, 100];

function getLastY(doc: jsPDF): number {
  return (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY;
}

function addHeaderBar(doc: jsPDF) {
  const pageWidth = doc.internal.pageSize.getWidth();
  doc.setFillColor(...PRIMARY_RGB);
  doc.rect(0, 0, pageWidth, 4, "F");
}

function addFooter(doc: jsPDF, contactName: string, contactEmail: string, contactPhone: string) {
  const totalPages = doc.getNumberOfPages();
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    if (i > 1) {
      doc.setFontSize(8);
      doc.setTextColor(...MUTED_RGB);
      doc.text(`Page ${i - 1} of ${totalPages - 1}`, pageWidth - margin, pageHeight - 10, { align: "right" });
      doc.setDrawColor(...PRIMARY_RGB);
      doc.setLineWidth(0.3);
      doc.line(margin, pageHeight - 15, pageWidth - margin, pageHeight - 15);
      doc.setFontSize(7);
      doc.text(
        `Archemics Ltd  |  ${contactEmail}  |  ${contactPhone}`,
        margin,
        pageHeight - 10
      );
    }
  }
}

export function generateFullCataloguePDF(
  config: ClientConfig,
  calculateProgramCost: (program: WashProgram, capacityKg: number) => number,
  calculateProductCostPerWash: (productId: string, dosageMlPerKg: number, capacityKg: number) => number
) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 20;
  let y = 0;

  const clientLabel = config.clientName || "Your Hotel";
  const machineTypes = Array.from(new Set(config.machines.map((m) => m.capacityKg))).sort((a, b) => b - a);

  // ─── COVER PAGE ───
  doc.setFillColor(...LIGHT_BG);
  doc.rect(0, 0, pageWidth, pageHeight, "F");
  doc.setFillColor(...PRIMARY_RGB);
  doc.rect(0, 0, pageWidth, 4, "F");

  y = 50;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...PRIMARY_RGB);
  doc.text("ARCHEMICS LTD", pageWidth / 2, y, { align: "center" });

  y += 25;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(32);
  doc.setTextColor(...DARK_RGB);
  doc.text("Laundry Solution", pageWidth / 2, y, { align: "center" });
  y += 14;
  doc.text("Proposal & Costing", pageWidth / 2, y, { align: "center" });

  y += 16;
  doc.setFontSize(16);
  doc.setTextColor(...MUTED_RGB);
  doc.text("Excluding VAT", pageWidth / 2, y, { align: "center" });

  y += 20;
  doc.setFontSize(14);
  doc.setTextColor(...PRIMARY_RGB);
  doc.text(`Prepared for ${clientLabel}`, pageWidth / 2, y, { align: "center" });

  y += 12;
  doc.setDrawColor(...PRIMARY_RGB);
  doc.setLineWidth(0.5);
  doc.line(pageWidth / 2 - 30, y, pageWidth / 2 + 30, y);

  // Machine setup summary
  y += 20;
  doc.setFontSize(11);
  doc.setTextColor(...DARK_RGB);
  doc.setFont("helvetica", "bold");
  doc.text("Machine Setup", pageWidth / 2, y, { align: "center" });
  y += 8;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...MUTED_RGB);
  const machineStr = config.machines.map((m) => `${m.quantity} x ${m.capacityKg} kg`).join("  |  ");
  const totalCap = config.machines.reduce((s, m) => s + m.capacityKg * m.quantity, 0);
  doc.text(`${machineStr}  |  Total: ${totalCap} kg capacity`, pageWidth / 2, y, { align: "center" });

  // Cover footer
  doc.setFillColor(...PRIMARY_RGB);
  doc.rect(0, pageHeight - 20, pageWidth, 20, "F");
  doc.setFontSize(9);
  doc.setTextColor(...WHITE);
  doc.text(
    `Archemics Ltd  |  Bois Marchand, Terre Rouge, Mauritius  |  ${config.contactPhone}`,
    pageWidth / 2,
    pageHeight - 10,
    { align: "center" }
  );

  // ─── PAGE: PRODUCT RANGE ───
  doc.addPage();
  addHeaderBar(doc);
  y = 20;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...DARK_RGB);
  doc.text("Laundry Chemical Range", margin, y);
  y += 12;

  const productTableRows = config.products.map((p) => [
    p.id,
    p.name,
    p.usage,
    p.dosageRange,
    `Rs ${p.pricePerLiter.toLocaleString()}/L`,
    p.certifications.join(", "),
  ]);

  autoTable(doc, {
    startY: y,
    head: [["ID", "Name", "Usage", "Dosage Range", "Price", "Certifications"]],
    body: productTableRows,
    margin: { left: margin, right: margin },
    styles: { fontSize: 8, cellPadding: 4, textColor: DARK_RGB, lineColor: [220, 215, 210], lineWidth: 0.3 },
    headStyles: { fillColor: PRIMARY_RGB, textColor: WHITE, fontStyle: "bold", fontSize: 8 },
    alternateRowStyles: { fillColor: LIGHT_BG },
    columnStyles: { 0: { fontStyle: "bold", textColor: PRIMARY_RGB } },
  });

  // ─── PAGES: COST PER WASH BY MACHINE ───
  for (const cap of machineTypes) {
    doc.addPage();
    addHeaderBar(doc);
    y = 20;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(...DARK_RGB);
    doc.text("Chemical Cost per Wash", margin, y);
    y += 10;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(...PRIMARY_RGB);
    doc.text(`${cap} kg Machine`, margin, y);
    y += 8;

    const rows = config.products.map((p) => {
      const volumePerWash = Math.round(p.defaultDosage * cap);
      const costPerWash = calculateProductCostPerWash(p.id, p.defaultDosage, cap);
      return [
        p.id,
        p.name,
        `${p.defaultDosage} ml/kg`,
        `${volumePerWash} ml`,
        `Rs ${p.pricePerLiter.toLocaleString()}`,
        `Rs ${costPerWash.toFixed(2)}`,
      ];
    });

    const totalCost = config.products.reduce(
      (sum, p) => sum + calculateProductCostPerWash(p.id, p.defaultDosage, cap),
      0
    );
    rows.push(["", `TOTAL COST PER WASH (${cap} kg)`, "", "", "", `Rs ${totalCost.toFixed(2)}`]);

    autoTable(doc, {
      startY: y,
      head: [["Product", "Name", "Dosage", "Volume/Wash", "Price/L", "Cost/Wash"]],
      body: rows,
      margin: { left: margin, right: margin },
      styles: { fontSize: 9, cellPadding: 4, textColor: DARK_RGB, lineColor: [220, 215, 210], lineWidth: 0.3 },
      headStyles: { fillColor: PRIMARY_RGB, textColor: WHITE, fontStyle: "bold", fontSize: 9 },
      alternateRowStyles: { fillColor: LIGHT_BG },
      didParseCell: (data) => {
        if (data.row.index === rows.length - 1) {
          data.cell.styles.fontStyle = "bold";
          data.cell.styles.fillColor = [240, 230, 215];
          data.cell.styles.textColor = PRIMARY_RGB;
        }
      },
    });
  }

  // ─── PAGE: WASH PROGRAM COSTS ───
  doc.addPage();
  addHeaderBar(doc);
  y = 20;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...DARK_RGB);
  doc.text("Cost per Wash by Program", margin, y);
  y += 12;

  const programHead = [
    "Wash Program",
    ...machineTypes.map((c) => `${c}kg Machine`),
    ...machineTypes.map((c) => `Cost/kg (${c}kg)`),
  ];

  const programRows = config.washPrograms.map((program) => {
    const costs = machineTypes.map((c) => `Rs ${calculateProgramCost(program, c).toFixed(2)}`);
    const costPerKg = machineTypes.map((c) => `Rs ${(calculateProgramCost(program, c) / c).toFixed(2)}/kg`);
    return [program.name, ...costs, ...costPerKg];
  });

  autoTable(doc, {
    startY: y,
    head: [programHead],
    body: programRows,
    margin: { left: margin, right: margin },
    styles: { fontSize: 8, cellPadding: 4, textColor: DARK_RGB, lineColor: [220, 215, 210], lineWidth: 0.3 },
    headStyles: { fillColor: PRIMARY_RGB, textColor: WHITE, fontStyle: "bold", fontSize: 8 },
    alternateRowStyles: { fillColor: LIGHT_BG },
    columnStyles: { 0: { fontStyle: "bold" } },
  });

  // ─── FINANCIAL PROJECTIONS ───
  y = getLastY(doc) + 20;

  // Check if we need a new page
  if (y > pageHeight - 80) {
    doc.addPage();
    addHeaderBar(doc);
    y = 20;
  }

  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.setTextColor(...DARK_RGB);
  doc.text("Financial Projections", margin, y);

  y += 10;
  doc.setFontSize(10);
  doc.setTextColor(...MUTED_RGB);
  doc.setFont("helvetica", "normal");
  const assumptions = config.machines
    .map((m) => `${m.washesPerDay} washes/day per ${m.capacityKg}kg`)
    .join(", ");
  doc.text(`Based on: ${assumptions}, ${config.workingDaysPerMonth} days/month`, margin, y);
  y += 10;

  const projectionRows: string[][] = [];
  let totalMonthlyCost = 0;
  config.machines.forEach((machine) => {
    const totalProductCost = config.products.reduce(
      (sum, p) => sum + calculateProductCostPerWash(p.id, p.defaultDosage, machine.capacityKg),
      0
    );
    const monthlyWashes = machine.washesPerDay * config.workingDaysPerMonth * machine.quantity;
    const monthlyCost = totalProductCost * monthlyWashes;
    totalMonthlyCost += monthlyCost;
    projectionRows.push([
      `Monthly — ${machine.name} (${machine.capacityKg}kg x ${machine.quantity})`,
      `${monthlyWashes} washes`,
      `Rs ${Math.round(monthlyCost).toLocaleString()}`,
    ]);
  });
  projectionRows.push(["Total Monthly Cost", "All machines", `Rs ${Math.round(totalMonthlyCost).toLocaleString()}`]);
  projectionRows.push(["Annual Cost (12 months)", "Projection", `Rs ${Math.round(totalMonthlyCost * 12).toLocaleString()}`]);

  autoTable(doc, {
    startY: y,
    head: [["Description", "Volume", "Amount"]],
    body: projectionRows,
    margin: { left: margin, right: margin },
    styles: { fontSize: 10, cellPadding: 5, textColor: DARK_RGB, lineColor: [220, 215, 210], lineWidth: 0.3 },
    headStyles: { fillColor: PRIMARY_RGB, textColor: WHITE, fontStyle: "bold" },
    alternateRowStyles: { fillColor: LIGHT_BG },
    columnStyles: { 0: { fontStyle: "bold" }, 2: { halign: "right", fontStyle: "bold" } },
    didParseCell: (data) => {
      if (data.row.index >= projectionRows.length - 2) {
        data.cell.styles.fillColor = [240, 230, 215];
        data.cell.styles.textColor = PRIMARY_RGB;
        data.cell.styles.fontStyle = "bold";
      }
    },
  });

  // ─── NOTES ───
  y = getLastY(doc) + 15;
  if (y > pageHeight - 60) {
    doc.addPage();
    addHeaderBar(doc);
    y = 20;
  }

  doc.setFillColor(...LIGHT_BG);
  doc.roundedRect(margin, y, pageWidth - margin * 2, 45, 3, 3, "F");
  y += 10;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(...DARK_RGB);
  doc.text("Important Notes", margin + 6, y);
  y += 7;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(...MUTED_RGB);
  const notes = [
    "All prices are excluding VAT and based on current pricing.",
    "Dosages are configurable values — actual costs may vary based on water hardness, soil level, and temperature.",
    "Automated dosing system provided free on loan with Archemics chemical usage.",
    `Monthly projections assume ${config.workingDaysPerMonth} operating days per month.`,
  ];
  notes.forEach((note) => {
    doc.text(`•  ${note}`, margin + 6, y);
    y += 6;
  });

  // Add footers to all pages
  addFooter(doc, config.contactName, config.contactEmail, config.contactPhone);

  const filename = `Archemics_Laundry_Proposal_${clientLabel.replace(/\s+/g, "_")}.pdf`;
  doc.save(filename);
}
