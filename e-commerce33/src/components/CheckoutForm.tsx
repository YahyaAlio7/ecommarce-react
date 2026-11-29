"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { backend } from "@/lib/backend-client";
export default function CheckoutForm() { const router = useRouter(); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(event: React.FormEvent<HTMLFormElement>) { event.preventDefault(); setError(""); setBusy(true); const form = new FormData(event.currentTarget); const address = { details: form.get("details"), phone: form.get("phone"), city: form.get("city"), postalCode: form.get("postalCode") }; const method = form.get("payment");
    try { const cart = await backend<{ data?: { _id?: string } }>("v1/cart"); const cartId = cart.data?._id; if (!cartId) throw new Error("سلتك فارغة."); const path = method === "online" ? `v1/orders/checkout-session/${cartId}?url=${encodeURIComponent(window.location.origin)}` : `v2/orders/${cartId}`; const result = await backend<CheckoutResult>(path, { method: "POST", body: JSON.stringify({ shippingAddress: address }) });
      const url = result.session?.url ?? result.data?.session?.url ?? result.url ?? result.sessionUrl; if (method === "online" && url) { window.location.assign(url); return; } if (method === "online") throw new Error(result.message ?? "لم يرجع مزود الدفع رابط الدفع. جرب الدفع عند الاستلام."); router.push("/account/orders?placed=1");
    } catch (e) { setError(e instanceof Error ? e.message : "تعذر إتمام الطلب"); } finally { setBusy(false); }
  }
  return <form className="form" onSubmit={submit}><label>Delivery address<input className="input" name="details" placeholder="Street, building, apartment" required/></label><label>Phone<input className="input" name="phone" type="tel" required/></label><label>City<input className="input" name="city" required/></label><label>Postal code<input className="input" name="postalCode" required/></label><fieldset className="payment-options"><legend>Payment method</legend><label><input type="radio" name="payment" value="cash" defaultChecked/> Cash on delivery</label><label><input type="radio" name="payment" value="online"/> Online payment</label></fieldset>{error && <p role="alert" className="form-error">{error}</p>}<button className="button" disabled={busy}>{busy ? "Processing…" : "Place order"}</button></form>;
}
type CheckoutResult = { session?: { url?: string }; data?: { session?: { url?: string } }; url?: string; sessionUrl?: string; message?: string };
