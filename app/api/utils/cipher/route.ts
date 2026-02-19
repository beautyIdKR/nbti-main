// /api/utils/cipher
import { cipher } from "@/lib/crypto";
import { NextRequest, NextResponse } from "next/server";

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

export async function POST(req: NextRequest) {
  const headers = new Headers({ "Access-Control-Allow-Origin": "*" });
  try {
    const data = await req.json();
    const encodedId = encodeURIComponent(cipher(data.id));
    return NextResponse.json({ result: encodedId }, { headers });
  } catch (error) {
    console.error("Encryption Error:", error);
    return new NextResponse("Internal Server Error", { status: 500, headers });
  }
}
