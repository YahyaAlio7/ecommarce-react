"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { backend } from "@/lib/backend-client";
import type { Product } from "@/types/product";
import ProductCard from "@/components/ProductCard";
type WishlistEntry = Partial<Product> & { product?: Product; productId?: Product | string };
export default function WishlistView() { const [products, setProducts] = useState<Product[]>([]); const [error, setError] = useState(""); const [loading, setLoading] = useState(true);
  async function load() { try { const result = await backend<{ data?: WishlistEntry[] }>("v1/wishlist"); const normalized = (result.data ?? []).map((entry) => { const candidate = entry.product ?? (typeof entry.productId === "object" ? entry.productId : entry); return candidate?._id ? candidate as Product : null; }).filter((entry): entry is Product => entry !== null); setProducts(normalized); } catch (e) { setError(e instanceof Error ? e.message : "تعذر تحميل المفضلة"); } }
  useEffect(() => { void (async () => { await load(); setLoading(false); })(); }, []);
  async function remove(productId: string) { try { await backend(`v1/wishlist/${productId}`, { method: "DELETE" }); setProducts((current) => current.filter((product) => product._id !== productId)); } catch (e) { setError(e instanceof Error ? e.message : "تعذر حذف المنتج"); } }
  return <main className="wrap section"><div className="page-heading"><p className="eyebrow">YOUR SAVED PIECES</p><h1>Wishlist.</h1><p>Keep the pieces you love close at hand.</p></div>{error && <p role="alert" className="notice">{error} <Link href="/sign-in">Sign in ↗</Link></p>}{loading ? <p>Loading your wishlist…</p> : products.length ? <div className="product-grid">{products.map((product) => <div key={product._id}><ProductCard product={product}/><button className="remove" onClick={() => void remove(product._id)}>Remove from wishlist</button></div>)}</div> : <div className="empty-state"><p>Your wishlist is empty.</p><Link className="button" href="/shop">Explore the collection ↗</Link></div>}</main>;
}
