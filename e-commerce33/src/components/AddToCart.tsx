"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { backend } from "@/lib/backend-client";
import type { Product } from "@/types/product";
export default function AddToCart({ product }: { product: Product }) { const router = useRouter(); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(false);
  async function add() { setMessage(""); setBusy(true); try { await backend("v1/cart", { method: "POST", body: JSON.stringify({ productId: product._id ?? product.id }) }); setMessage("Added to your bag."); } catch (e) { const text = e instanceof Error ? e.message : "تعذر إضافة المنتج"; if (/token|login|auth/i.test(text)) router.push("/sign-in"); else setMessage(text); } finally { setBusy(false); } }
  return <><button className="button" onClick={() => void add()} disabled={busy}>{busy ? "Adding…" : "Add to bag"}<span aria-hidden="true">＋</span></button>{message && <p role="status" className="muted">{message}</p>}</>;
}
