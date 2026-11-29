import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import AddToCart from "@/components/AddToCart";
import AddToWishlist from "@/components/AddToWishlist";
import { getProduct } from "@/lib/api";
import { formatPrice } from "@/lib/utils";

export default function ProductDetailsPage({ params }: PageProps<"/products/[id]">) {
  return <Suspense fallback={<main className="wrap section"><p>Loading product…</p></main>}><ProductDetails params={params}/></Suspense>;
}

async function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  return <main className="wrap product-detail"><div className="detail-art" style={{ backgroundImage: `url("${product.imageCover}")` }} role="img" aria-label={product.title}/><div className="detail-copy"><p className="eyebrow">{product.category?.name} · {product.brand?.name}</p><h1>{product.title}</h1><p className="detail-price">{formatPrice(product.priceAfterDiscount || product.price)}</p><p>{product.description}</p><p className="muted">{product.ratingsAverage} / 5 · {product.ratingsQuantity} reviews</p><AddToCart product={product}/><AddToWishlist productId={product._id}/><Link href="/shop" className="text-link">← Back to shop</Link></div></main>;
}
