import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://ecommerce.routemisr.com").replace(/\/$/, "");
const TOKEN_COOKIE = "forma_session";

async function forward(request: NextRequest, context: { params: Promise<{ path: string[] }> }) {
  const { path } = await context.params;
  const cookieStore = await cookies();
  const token = cookieStore.get(TOKEN_COOKIE)?.value;
  const url = `${API_BASE}/api/${path.map(encodeURIComponent).join("/")}${request.nextUrl.search}`;
  const headers = new Headers({ Accept: "application/json" });
  if (token) headers.set("token", token);
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const body = ["GET", "HEAD"].includes(request.method) ? undefined : await request.text();
  try {
    const upstream = await fetch(url, { method: request.method, headers, body, cache: "no-store" });
    const text = await upstream.text();
    const response = new NextResponse(text, { status: upstream.status, headers: { "content-type": upstream.headers.get("content-type") ?? "application/json" } });
    if (path.join("/") === "v1/auth/signin" || path.join("/") === "v1/auth/signup") {
      try {
        const payload = JSON.parse(text) as { token?: string; data?: { token?: string } };
        const authToken = payload.token ?? payload.data?.token;
        if (upstream.ok && authToken) response.cookies.set(TOKEN_COOKIE, authToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
      } catch { /* Keep the API response intact if it is not JSON. */ }
    }
    return response;
  } catch {
    return NextResponse.json({ message: "تعذر الاتصال بخدمة المتجر. حاول مرة أخرى." }, { status: 502 });
  }
}

export const GET = forward;
export const POST = forward;
export const PUT = forward;
export const PATCH = forward;
export const DELETE = forward;
