// /api/s3/upload

import { S3Client, GetObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { NextRequest, NextResponse } from "next/server";

const s3 = new S3Client({
  region: process.env.S3_UPLOAD_REGION!,
  credentials: {
    accessKeyId: process.env.S3_UPLOAD_KEY!,
    secretAccessKey: process.env.S3_UPLOAD_SECRET!,
  },
});

const allowedOrigin = "https://inail.kr"; // 실제 프론트 도메인

function withCors(response: NextResponse) {
  response.headers.set("Access-Control-Allow-Origin", allowedOrigin);
  response.headers.set("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  response.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return response;
}

export async function OPTIONS() {
  return withCors(new NextResponse(null, { status: 204 }));
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const fileKey = searchParams.get("fileKey");

    if (!fileKey) {
      return withCors(
        NextResponse.json({ message: "Missing fileKey parameter" }, { status: 400 })
      );
    }

    const command = new GetObjectCommand({
      Bucket: process.env.S3_UPLOAD_BUCKET!,
      Key: fileKey,
    });

    const url = await getSignedUrl(s3, command, { expiresIn: 600 });
    return withCors(NextResponse.json({ url }));
  } catch (err) {
    console.error("Error generating download URL:", err);
    return withCors(
      NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
    );
  }
}

export async function POST(req: Request) {
  try {
    const { name, type } = await req.json();

    if (!name || !type) {
      return withCors(
        NextResponse.json({ message: "Missing name or type in request body" }, { status: 400 })
      );
    }

    const command = new PutObjectCommand({
      Bucket: process.env.S3_UPLOAD_BUCKET!,
      Key: name,
      ContentType: type,
      ACL: "public-read",
    });

    const url = await getSignedUrl(s3, command, { expiresIn: 600 });
    return withCors(NextResponse.json({ url }));
  } catch (err) {
    console.error("Error generating upload URL:", err);
    return withCors(
      NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
    );
  }
}
