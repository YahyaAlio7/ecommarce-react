"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { backend } from "@/lib/backend-client";
export default function VerifyResetCodePage() { const router = useRouter(); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setBusy(true); setError(""); const resetCode = String(new FormData(event.currentTarget).get("resetCode")); try { await backend("v1/auth/verifyResetCode", { method: "POST", body: JSON.stringify({ resetCode }) }); sessionStorage.setItem("forma-reset-code", resetCode); router.push("/reset-password"); } catch (e) { setError(e instanceof Error ? e.message : "الكود غير صحيح"); } finally { setBusy(false); } }
  return <main className="wrap section narrow"><p className="eyebrow">ACCOUNT RECOVERY</p><h1>Verify reset <em>code.</em></h1><form className="form" onSubmit={submit}><label>Reset code<input className="input" name="resetCode" inputMode="numeric" autoComplete="one-time-code" required/></label>{error && <p role="alert" className="form-error">{error}</p>}<button className="button" disabled={busy}>{busy ? "Checking…" : "Verify code"}</button></form><Link href="/forgot-password" className="text-link">Request a new code</Link></main>;
}
