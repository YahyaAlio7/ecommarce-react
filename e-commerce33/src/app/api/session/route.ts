import { cookies } from "next/headers";
import { NextResponse } from "next/server";
export async function GET() {
  const token = (await cookies()).get("forma_session")?.value;
  if (!token) return NextResponse.json({ authenticated: false }, { status: 401 });
  const base = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://ecommerce.routemisr.com").replace(/\/$/, "");
  try {
    const response = await fetch(`${base}/api/v1/auth/verifyToken`, { headers: { token }, cache: "no-store" });
    const data = await response.json();
    return NextResponse.json(data, { status: response.status });
  } catch { return NextResponse.json({ message: "تعذر التحقق من الجلسة" }, { status: 502 }); }
}
