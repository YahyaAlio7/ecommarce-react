"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { backend } from "@/lib/backend-client";

export default function SignUpPage() {
  const router = useRouter(); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setError(""); setBusy(true); const form = new FormData(event.currentTarget); const password = String(form.get("password")); const rePassword = String(form.get("rePassword"));
    if (password !== rePassword) { setError("كلمتا المرور غير متطابقتين."); setBusy(false); return; }
    try { await backend("v1/auth/signup", { method: "POST", body: JSON.stringify({ name: form.get("name"), email: form.get("email"), password, rePassword, phone: form.get("phone") }) }); router.push("/account"); router.refresh(); }
    catch (e) { setError(e instanceof Error ? e.message : "تعذر إنشاء الحساب"); } finally { setBusy(false); }
  }
  return <main className="wrap section narrow"><p className="eyebrow">JOIN THE STUDIO</p><h1>Create account</h1><form className="form" onSubmit={submit}><label>Your name<input className="input" name="name" placeholder="Full name" required autoComplete="name"/></label><label>Email address<input className="input" name="email" type="email" placeholder="you@example.com" required autoComplete="email"/></label><label>Phone<input className="input" name="phone" type="tel" placeholder="01xxxxxxxxx" required autoComplete="tel"/></label><label>Password<input className="input" name="password" type="password" minLength={6} placeholder="At least 6 characters" required autoComplete="new-password"/></label><label>Confirm password<input className="input" name="rePassword" type="password" minLength={6} required autoComplete="new-password"/></label>{error && <p role="alert" className="form-error">{error}</p>}<button className="button" disabled={busy}>{busy ? "Please wait…" : "Create account"}</button></form><p>Already have an account? <Link href="/sign-in">Sign in</Link></p></main>;
}
