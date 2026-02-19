// /api/utils/decipher

import { NextRequest, NextResponse } from "next/server";
import { decipher } from "@/lib/crypto";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id } = body;
    console.log(id)
    const result = decipher(id);
    return NextResponse.json({ result });
  } catch (error) {
    console.error("Decipher error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// (선택적) 프리플라이트 CORS 처리 필요 시 아래 추가
export function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
