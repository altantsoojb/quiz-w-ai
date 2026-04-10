import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ message: "Hello from the App Router!" });
}

export async function POST() {
  return NextResponse.json({ message: "Hello from the App Router!" });
}


// front article-> route gemini- quiz save db