import type { Product } from "@/types/product";
export type CartLine = { product: Product; quantity: number };
const KEY = "forma-cart";
export function readCart(): CartLine[] { if (typeof window === "undefined") return []; try { return JSON.parse(window.localStorage.getItem(KEY) ?? "[]") as CartLine[]; } catch { return []; } }
export function writeCart(lines: CartLine[]) { window.localStorage.setItem(KEY, JSON.stringify(lines)); window.dispatchEvent(new Event("cart-change")); }
export function addToCart(product: Product) { const lines = readCart(); const current = lines.find((line) => line.product.id === product.id); if (current) current.quantity += 1; else lines.push({ product, quantity: 1 }); writeCart(lines); }
