import { NextRequest, NextResponse } from "next/server";
import { runNeoWebAgent } from "@/core/neo-web-agent";

export async function POST(req: NextRequest) {
  try {
    const { prompt, style, framework } = await req.json();
    if (!prompt) return NextResponse.json({ success: false, error: "Prompt requerido" }, { status: 400 });
    const result = await runNeoWebAgent({ description: prompt, style, framework });
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ success: false, error: String(error) }, { status: 500 });
  }
}
