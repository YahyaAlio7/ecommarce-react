"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { backend } from "@/lib/backend-client";

export default function SignInPage() {
  const router = useRouter(); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setError(""); setBusy(true); const form = new FormData(event.currentTarget);
    try { await backend("v1/auth/signin", { method: "POST", body: JSON.stringify({ email: form.get("email"), password: form.get("password") }) }); router.push("/account"); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "تعذر تسجيل الدخول"); } finally { setBusy(false); }
  }
  return <main className="wrap section narrow"><p className="eyebrow">WELCOME BACK</p><h1>Sign in</h1><form className="form" onSubmit={submit}><label>Email address<input className="input" name="email" type="email" placeholder="you@example.com" required autoComplete="email"/></label><label>Password<input className="input" name="password" type="password" placeholder="••••••••" required autoComplete="current-password"/></label>{error && <p role="alert" className="form-error">{error}</p>}<button className="button" disabled={busy}>{busy ? "Please wait…" : "Continue"}</button><Link href="/forgot-password" className="text-link">Forgot password?</Link></form><p>New here? <Link href="/sign-up">Create an account</Link></p></main>;
}
