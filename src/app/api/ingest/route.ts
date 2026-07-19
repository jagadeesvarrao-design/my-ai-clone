import { NextResponse } from 'next/server';
import { ingestKnowledge } from '@/lib/rag';

export async function POST() {
  try {
    const result = await ingestKnowledge();
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Ingestion failed:", error);
    return NextResponse.json(
      { error: "Failed to ingest knowledge base", details: error.message },
      { status: 500 }
    );
  }
}

// Support GET for easy triggering in the browser or via curl
export async function GET() {
  try {
    const result = await ingestKnowledge();
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Ingestion failed:", error);
    return NextResponse.json(
      { error: "Failed to ingest knowledge base", details: error.message },
      { status: 500 }
    );
  }
}
