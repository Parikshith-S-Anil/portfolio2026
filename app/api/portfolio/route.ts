import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const getDbPath = () => {
  return path.join(process.cwd(), "data", "portfolio.json");
};

export async function GET() {
  try {
    const dbPath = getDbPath();
    if (!fs.existsSync(dbPath)) {
      return NextResponse.json({ error: "Portfolio data file not found." }, { status: 404 });
    }
    const data = fs.readFileSync(dbPath, "utf8");
    return NextResponse.json(JSON.parse(data));
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    // Validate passcode
    const clientPasscode = req.headers.get("x-admin-passcode");
    const serverPasscode = process.env.ADMIN_PASSCODE || "admin123";

    if (clientPasscode !== serverPasscode) {
      return NextResponse.json({ error: "Unauthorized: Invalid passcode" }, { status: 401 });
    }

    const payload = await req.json();

    // Basic structure verification
    if (!payload.personal || !payload.skills || !payload.experience || !payload.projects) {
      return NextResponse.json({ error: "Invalid payload: Missing required sections" }, { status: 400 });
    }

    const dbPath = getDbPath();
    const dataDir = path.dirname(dbPath);

    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    fs.writeFileSync(dbPath, JSON.stringify(payload, null, 2), "utf8");

    return NextResponse.json({ message: "Portfolio saved successfully!" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
