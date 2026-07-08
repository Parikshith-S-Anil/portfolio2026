import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const clientPasscode = req.headers.get("x-admin-passcode");
    const serverPasscode = process.env.ADMIN_PASSCODE || "admin123";

    if (clientPasscode !== serverPasscode) {
      return NextResponse.json({ error: "Unauthorized: Invalid passcode" }, { status: 401 });
    }

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename and create folder
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    const fileExtension = path.extname(file.name);
    const baseName = path.basename(file.name, fileExtension).replace(/[^a-zA-Z0-9]/g, "_");
    const sanitizedFilename = `${baseName}-${uniqueSuffix}${fileExtension}`;

    const uploadDir = path.join(process.cwd(), "public", "projects");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, sanitizedFilename);
    fs.writeFileSync(filePath, buffer);

    return NextResponse.json({ url: `/projects/${sanitizedFilename}` });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
