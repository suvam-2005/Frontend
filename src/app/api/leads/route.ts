import { NextRequest, NextResponse } from "next/server";
import getDb from "../../../lib/db";
import { verifySession } from "../../../lib/auth";

export async function GET() {
  const session = await verifySession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const db = getDb();
  const leads = db
    .prepare("SELECT * FROM leads ORDER BY created_at DESC")
    .all();

  return NextResponse.json({ leads });
}

export async function PATCH(req: NextRequest) {
  const session = await verifySession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, status } = await req.json();
  const validStatuses = ["new", "contacted", "qualified", "closed"];

  if (!id || !status || !validStatuses.includes(status)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const db = getDb();
  db.prepare("UPDATE leads SET status = ? WHERE id = ?").run(status, id);

  return NextResponse.json({ success: true });
}
