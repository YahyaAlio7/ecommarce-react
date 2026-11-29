"use client";
import Link from "next/link";
import { useState } from "react";
import { backend } from "@/lib/backend-client";
export default function ForgotPasswordPage() { const [message, setMessage] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); setError(""); setMessage(""); const email = String(new FormData(event.currentTarget).get("email")); try { await backend("v1/auth/forgotPasswords", { method: "POST", body: JSON.stringify({ email }) }); sessionStorage.setItem("forma-reset-email", email); setMessage("لو البريد مسجل، هيوصلك كود إعادة التعيين. أدخله في صفحة التحقق."); } catch (e) { setError(e instanceof Error ? e.message : "تعذر إرسال كود التحقق"); } finally { setBusy(false); } }
  return <main className="wrap section narrow"><p className="eyebrow">ACCOUNT RECOVERY</p><h1>Forgot your <em>password?</em></h1><p>اكتب البريد الإلكتروني المرتبط بحسابك لإرسال كود إعادة التعيين.</p><form className="form" onSubmit={submit}><label>Email address<input className="input" name="email" type="email" required autoComplete="email"/></label>{error && <p role="alert" className="form-error">{error}</p>}{message && <p role="status">{message} <Link href="/verify-reset-code">تحقق من الكود ↗</Link></p>}<button className="button" disabled={busy}>{busy ? "Sending…" : "Send reset code"}</button></form><Link href="/sign-in" className="text-link">Back to sign in</Link></main>;
}
