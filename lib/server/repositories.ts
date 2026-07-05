import { randomUUID } from "node:crypto";

import { getDb } from "@/lib/server/db";

export const DEFAULT_PROJECT_ID = "GRB-2026-0412";
const gstRate = 0.18;

type DbProject = {
  id: string;
  customer_name: string;
  project_name: string;
  location: string;
  progress_percent: number;
  days_on_site: number;
  days_remaining: number;
  amount_paid_inr: number;
  total_budget_inr: number;
  last_updated_at: string;
  alert_text: string;
};

type DbBoqLine = {
  id: string;
  material_id: string | null;
  label: string;
  category: string;
  quantity: number;
  unit_rate_inr: number;
  unit: string;
};

type ProjectMilestone = {
  id: string;
  title: string;
  date: string;
  status: "Done" | "Active" | "Upcoming";
};

type ProjectTeamMember = {
  id: string;
  initials: string;
  name: string;
  role: string;
  phone: string | null;
};

type MaterialRow = {
  id: string;
  name: string;
  category: string;
  unit: string;
  rateInr: number;
  selected: number;
  description: string;
};

export function formatInrShort(amount: number) {
  if (amount >= 10000000) return `₹${trimDecimal(amount / 10000000)} Cr`;
  if (amount >= 100000) return `₹${trimDecimal(amount / 100000)}L`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

function trimDecimal(value: number) {
  return Number.isInteger(value) ? value.toString() : value.toFixed(1);
}

function nowIso() {
  return new Date().toISOString();
}

function getProject(project_id: string) {
  return getDb().prepare("SELECT * FROM projects WHERE id = ?").get(project_id) as DbProject;
}

export function getProjectSummary(project_id: string) {
  const db = getDb();
  const project = getProject(project_id);
  const milestones = db.prepare("SELECT id, title, date_label as date, status FROM milestones WHERE project_id = ? ORDER BY sort_order").all(project_id) as ProjectMilestone[];
  const team = db.prepare("SELECT id, initials, name, role, phone FROM project_team WHERE project_id = ? ORDER BY rowid").all(project_id) as ProjectTeamMember[];
  const activeCameras = db.prepare("SELECT COUNT(*) as count FROM site_cameras WHERE project_id = ? AND status = 'live'").get(project_id) as { count: number };
  const laborPresent = 14;
  const catalogSkus = db.prepare("SELECT COUNT(*) as count FROM materials").get() as { count: number };

  return {
    project: {
      id: project.id,
      customerName: project.customer_name,
      projectName: project.project_name,
      location: project.location,
      progressPercent: project.progress_percent,
      daysOnSite: project.days_on_site,
      daysRemaining: project.days_remaining,
      amountPaidInr: project.amount_paid_inr,
      totalBudgetInr: project.total_budget_inr,
      lastUpdatedAt: project.last_updated_at,
      alertText: project.alert_text,
    },
    metrics: {
      overallProgress: `${project.progress_percent}%`,
      daysOnSite: project.days_on_site.toString(),
      amountPaid: formatInrShort(project.amount_paid_inr),
      totalBudget: formatInrShort(project.total_budget_inr),
      catalogSkus: catalogSkus.count,
      activeCameras: activeCameras.count,
      laborPresent,
    },
    milestones,
    team,
    todayReport: [
      { label: "Workers on site today", value: `${laborPresent} workers` },
      { label: "Work done today", value: "Shuttering GF columns" },
      { label: "Weather", value: "Sunny - no delay" },
      { label: "Quality check", value: "All passed" },
    ],
  };
}

export function getMaterials(project_id: string, category = "all") {
  const rows =
    category === "all"
      ? getDb().prepare("SELECT id, name, category, unit, rate_inr as rateInr, selected, description FROM materials ORDER BY category, name").all()
      : getDb().prepare("SELECT id, name, category, unit, rate_inr as rateInr, selected, description FROM materials WHERE category = ? ORDER BY name").all(category);

  return (rows as MaterialRow[]).map((row) => ({
    ...row,
    name: row.id === "tmt-fe550" ? "TMT Fe 550 Steel" : row.name,
    selected: Boolean(row.selected),
  }));
}

export function getBoq(project_id: string) {
  const lines = getDb()
    .prepare("SELECT id, material_id, label, category, quantity, unit_rate_inr, unit FROM boq_lines WHERE project_id = ? ORDER BY rowid")
    .all(project_id) as DbBoqLine[];

  const mappedLines = lines.map((line) => ({
    id: line.id,
    materialId: line.material_id,
    label: line.label,
    category: line.category,
    quantity: line.quantity,
    unitRate: line.unit_rate_inr,
    unit: line.unit,
    total: line.quantity * line.unit_rate_inr,
  }));
  const subtotal = mappedLines.reduce((sum, line) => sum + line.total, 0);
  const gst = Math.round(subtotal * gstRate);

  return {
    lines: mappedLines,
    totals: {
      subtotal,
      gst,
      grandTotal: subtotal + gst,
      gstRate,
    },
  };
}

export function updateBoqLineQuantity(project_id: string, id: string, quantity: number) {
  const result = getDb().prepare("UPDATE boq_lines SET quantity = ? WHERE id = ? AND project_id = ?").run(quantity, id, project_id);
  if (!result.changes) throw new Error("BOQ line not found");
  return getBoq(project_id);
}

export function getLiveMonitor(project_id: string) {
  const db = getDb();
  const cameras = db.prepare("SELECT id, name, location, status, active_viewers as activeViewers, stream_url as streamUrl, archive_url as archiveUrl FROM site_cameras WHERE project_id = ? ORDER BY sort_order").all(project_id);
  const logs = db.prepare("SELECT id, time_label as time, description, badge, color_key as colorKey FROM site_activity_logs WHERE project_id = ? ORDER BY sort_order").all(project_id);
  const activeCameras = cameras.filter((camera) => (camera as { status: string }).status === "live").length;

  return {
    cameras,
    logs,
    stats: {
      activeCameras,
      workersToday: 14,
      workDaysDone: getProject(project_id).days_on_site,
      photosToday: 12,
      delaysThisMonth: 0,
      photoArchiveCount: 1044,
      droneVideos: 3,
    },
    downloads: {
      todayPhotosUrl: `/downloads/${project_id.toLowerCase()}/today-photos.zip`,
      activityReportUrl: `/downloads/${project_id.toLowerCase()}/activity-report.pdf`,
    },
  };
}

export function getDesigns(project_id: string) {
  const db = getDb();
  const documents = db.prepare("SELECT id, title, status, description, file_type as fileType, version, file_url as fileUrl FROM design_documents WHERE project_id = ? ORDER BY sort_order").all(project_id);
  const revisionCount = db.prepare("SELECT COUNT(*) as count FROM design_revisions WHERE project_id = ?").get(project_id) as { count: number };

  return {
    documents,
    revisions: {
      freeLimit: 3,
      used: revisionCount.count,
      remaining: Math.max(0, 3 - revisionCount.count),
    },
  };
}

export function createDesignRevision(project_id: string, input: { drawingType: string; details: string }) {
  const revisionState = getDesigns(project_id).revisions;
  if (revisionState.remaining <= 0) throw new Error("Free revision limit reached");
  const id = `rev-${randomUUID()}`;
  getDb()
    .prepare("INSERT INTO design_revisions (id, project_id, drawing_type, details, status, created_at) VALUES (?, ?, ?, ?, ?, ?)")
    .run(id, project_id, input.drawingType, input.details, "Submitted", nowIso());

  return { id, ...getDesigns(project_id).revisions };
}

export function getPayments(project_id: string) {
  const rows = getDb()
    .prepare("SELECT id, label, date_label as date, amount_inr as amountInr, status, certification_note as certificationNote FROM payment_milestones WHERE project_id = ? ORDER BY sort_order")
    .all(project_id) as Array<{ id: string; amountInr: number; status: string }>;
  const paidTotal = rows.filter((row) => row.status === "Paid").reduce((sum, row) => sum + row.amountInr, 0);
  const due = rows.find((row) => row.status === "Due") ?? null;
  const total = rows.reduce((sum, row) => sum + row.amountInr, 0);

  return {
    milestones: rows.map((row) => ({ ...row, amount: formatInrShort(row.amountInr) })),
    summary: {
      paidTotal,
      paidTotalLabel: formatInrShort(paidTotal),
      scheduleTotal: total,
      scheduleTotalLabel: formatInrShort(total),
      due,
    },
  };
}

export function createPaymentIntent(project_id: string, input: { paymentMilestoneId?: string; method: string }) {
  const payments = getPayments(project_id);
  const due = input.paymentMilestoneId
    ? payments.milestones.find((milestone) => milestone.id === input.paymentMilestoneId)
    : payments.summary.due;
  if (!due) throw new Error("No payable milestone found");
  if (due.status === "Locked") throw new Error("This milestone is locked");

  const id = `pi_${randomUUID()}`;
  getDb()
    .prepare("INSERT INTO payment_intents (id, project_id, payment_milestone_id, amount_inr, method, status, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(id, project_id, due.id, due.amountInr, input.method, "Pending", nowIso());

  return { id, paymentMilestoneId: due.id, amountInr: due.amountInr, method: input.method, status: "Pending" };
}

export function confirmMockPayment(project_id: string, input: { paymentIntentId: string }) {
  const db = getDb();
  const intent = db.prepare("SELECT * FROM payment_intents WHERE id = ? AND project_id = ?").get(input.paymentIntentId, project_id) as
    | { id: string; payment_milestone_id: string; amount_inr: number; status: string; method: string }
    | undefined;
  if (!intent) throw new Error("Payment intent not found");
  if (intent.status === "Paid") {
    const receipt = db.prepare("SELECT * FROM receipts WHERE payment_intent_id = ?").get(intent.id);
    return { intent: { id: intent.id, status: "Paid" }, receipt };
  }

  const receiptId = `rcpt_${randomUUID()}`;
  const receiptNumber = `GRB-${new Date().getFullYear()}-${Math.floor(Math.random() * 90000 + 10000)}`;
  const html = `<strong>${receiptNumber}</strong><br/>Received ${formatInrShort(intent.amount_inr)} for project ${project_id}.`;

  db.transaction(() => {
    db.prepare("UPDATE payment_intents SET status = 'Paid', confirmed_at = ? WHERE id = ?").run(nowIso(), intent.id);
    db.prepare("UPDATE payment_milestones SET status = 'Paid' WHERE id = ?").run(intent.payment_milestone_id);
    db.prepare("INSERT INTO receipts (id, project_id, payment_intent_id, receipt_number, amount_inr, html, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)")
      .run(receiptId, project_id, intent.id, receiptNumber, intent.amount_inr, html, nowIso());
  })();

  return {
    intent: { id: intent.id, status: "Paid" },
    receipt: { id: receiptId, receiptNumber, amountInr: intent.amount_inr, html },
  };
}

export function savePlannerSession(project_id: string, preferences: unknown, result: unknown) {
  const id = `planner_${randomUUID()}`;
  getDb()
    .prepare("INSERT INTO planner_sessions (id, project_id, preferences_json, result_json, created_at) VALUES (?, ?, ?, ?, ?)")
    .run(id, project_id, JSON.stringify(preferences), JSON.stringify(result), nowIso());
  return id;
}

export function savePlannerMessage(project_id: string, sessionId: string, sender: "user" | "bot", message: string) {
  const id = `msg_${randomUUID()}`;
  getDb().prepare("INSERT INTO planner_messages (id, session_id, sender, message, created_at) VALUES (?, ?, ?, ?, ?)").run(id, sessionId, sender, message, nowIso());
  return id;
}

export function getPlannerMessages(project_id: string, sessionId: string) {
  return (
    getDb().prepare("SELECT sender, message FROM planner_messages WHERE session_id = ? ORDER BY created_at DESC LIMIT 8").all(sessionId) as Array<{
      sender: "user" | "bot";
      message: string;
    }>
  ).reverse();
}

export function saveContactMessage(project_id: string, input: { name: string; phone: string; email?: string; city?: string; helpType: string; message?: string }) {
  const id = `contact_${randomUUID()}`;
  getDb()
    .prepare("INSERT INTO contact_messages (id, name, phone, email, city, help_type, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run(id, input.name, input.phone, input.email ?? "", input.city ?? "", input.helpType, input.message ?? "", nowIso());
  return { id };
}

export function saveFranchiseApplication(project_id: string, input: { name: string; phone: string; city?: string }) {
  const id = `franchise_${randomUUID()}`;
  getDb().prepare("INSERT INTO franchise_applications (id, name, phone, city, created_at) VALUES (?, ?, ?, ?, ?)").run(id, input.name, input.phone, input.city ?? "", nowIso());
  return { id };
}

export function cloneDemoProject(newProjectId: string, newCustomerName: string) {
  const db = getDb();
  db.transaction(() => {
    // Insert project
    db.prepare(`
      INSERT INTO projects (id, customer_name, project_name, location, progress_percent, days_on_site, days_remaining, amount_paid_inr, total_budget_inr, last_updated_at, alert_text)
      SELECT ?, ?, 'Villa ' || ?, location, progress_percent, days_on_site, days_remaining, amount_paid_inr, total_budget_inr, last_updated_at, alert_text
      FROM projects WHERE id = 'GRB-2026-0412'
    `).run(newProjectId, newCustomerName, newCustomerName.split(" ")[0]);

    // Clone team members
    db.prepare(`
      INSERT INTO project_team (id, project_id, initials, name, role, phone)
      SELECT 'team-' || lower(hex(randomblob(4))), ?, initials, name, role, phone
      FROM project_team WHERE project_id = 'GRB-2026-0412'
    `).run(newProjectId);

    // Clone milestones
    db.prepare(`
      INSERT INTO milestones (id, project_id, title, date_label, status, sort_order)
      SELECT 'ms-' || lower(hex(randomblob(4))), ?, title, date_label, status, sort_order
      FROM milestones WHERE project_id = 'GRB-2026-0412'
    `).run(newProjectId);

    // Clone boq lines
    db.prepare(`
      INSERT INTO boq_lines (id, project_id, material_id, label, category, quantity, unit_rate_inr, unit)
      SELECT 'boq-' || lower(hex(randomblob(4))), ?, material_id, label, category, quantity, unit_rate_inr, unit
      FROM boq_lines WHERE project_id = 'GRB-2026-0412'
    `).run(newProjectId);

    // Clone site cameras
    db.prepare(`
      INSERT INTO site_cameras (id, project_id, name, location, status, active_viewers, stream_url, archive_url, sort_order)
      SELECT 'cam-' || lower(hex(randomblob(4))), ?, name, location, status, active_viewers, stream_url, archive_url, sort_order
      FROM site_cameras WHERE project_id = 'GRB-2026-0412'
    `).run(newProjectId);

    // Clone site activity logs
    db.prepare(`
      INSERT INTO site_activity_logs (id, project_id, time_label, description, badge, color_key, sort_order)
      SELECT 'log-' || lower(hex(randomblob(4))), ?, time_label, description, badge, color_key, sort_order
      FROM site_activity_logs WHERE project_id = 'GRB-2026-0412'
    `).run(newProjectId);

    // Clone design documents
    db.prepare(`
      INSERT INTO design_documents (id, project_id, title, status, description, file_type, version, file_url, sort_order)
      SELECT 'design-' || lower(hex(randomblob(4))), ?, title, status, description, file_type, version, file_url, sort_order
      FROM design_documents WHERE project_id = 'GRB-2026-0412'
    `).run(newProjectId);

    // Clone payment milestones
    db.prepare(`
      INSERT INTO payment_milestones (id, project_id, label, date_label, amount_inr, status, certification_note, sort_order)
      SELECT 'pay-' || lower(hex(randomblob(4))), ?, label, date_label, amount_inr, status, certification_note, sort_order
      FROM payment_milestones WHERE project_id = 'GRB-2026-0412'
    `).run(newProjectId);
  })();
}

