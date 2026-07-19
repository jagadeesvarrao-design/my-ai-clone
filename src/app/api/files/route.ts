import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const name = searchParams.get('name');

    if (!name || typeof name !== 'string') {
      return NextResponse.json({ error: "Missing or invalid name parameter" }, { status: 400 });
    }

    // Safety check to prevent directory traversal
    const safeName = path.basename(name);
    if (safeName !== name || !name.endsWith('.md')) {
      return NextResponse.json({ error: "Forbidden file access" }, { status: 403 });
    }

    const filePath = path.join(process.cwd(), 'src/data/knowledge', safeName);

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    const content = fs.readFileSync(filePath, 'utf-8');
    return NextResponse.json({ content });

  } catch (error: any) {
    console.error("Failed to read file:", error);
    return NextResponse.json(
      { error: "Failed to read file", details: error.message },
      { status: 500 }
    );
  }
}
