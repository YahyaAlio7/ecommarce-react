"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { backend } from "@/lib/backend-client";
import { Heart } from "lucide-react";
export default function AddToWishlist({ productId, iconOnly = false }: { productId: string; iconOnly?: boolean }) { const router = useRouter(); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(false);
  async function add() { setBusy(true); setMessage(""); try { await backend("v1/wishlist", { method: "POST", body: JSON.stringify({ productId }) }); setMessage("Saved to your wishlist."); } catch (e) { const text = e instanceof Error ? e.message : "تعذر حفظ المنتج"; if (/token|login|auth/i.test(text)) router.push("/sign-in"); else setMessage(text); } finally { setBusy(false); } }
  return <><button type="button" aria-label="Add to wishlist" title="Add to wishlist" className={iconOnly ? "wishlist-action wishlist-icon" : "text-link wishlist-action"} onClick={() => void add()} disabled={busy}>{iconOnly ? <Heart size={17} aria-hidden="true"/> : busy ? "Saving…" : "Save to wishlist ♡"}</button>{message && <p role="status" className="muted">{message}</p>}</>;
}
