import { NextResponse } from "next/server";
export async function POST() { return NextResponse.json({ error: "Payments are not configured. Add a payment provider before enabling checkout." }, { status: 501 }); }
