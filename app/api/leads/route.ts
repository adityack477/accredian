import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "leads.json");

function readLeads() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function writeLeads(leads: unknown[]) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(leads, null, 2));
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const { name, email, company, phone, teamSize, domain, message, submittedAt } = body;

    if (!name || !email || !company || !teamSize || !domain) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 });
    }

    const lead = {
      id: `lead_${Date.now()}`,
      name,
      email,
      company,
      phone: phone || "",
      teamSize,
      domain,
      message: message || "",
      submittedAt: submittedAt || new Date().toISOString(),
    };

    const leads = readLeads();
    leads.push(lead);
    writeLeads(leads);

    console.log("New lead captured:", lead);

    return NextResponse.json(
      { success: true, message: "Enquiry submitted successfully", id: lead.id },
      { status: 201 }
    );
  } catch (err) {
    console.error("Lead capture error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const leads = readLeads();
    return NextResponse.json({ success: true, count: leads.length, leads });
  } catch {
    return NextResponse.json({ error: "Could not fetch leads" }, { status: 500 });
  }
}
