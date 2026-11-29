import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getBrand, getProducts } from "@/lib/api";
export default function BrandDetailPage({ params }: { params: Promise<{ id: string }> }) { return <Suspense fallback={<main className="wrap section">Loading brand…</main>}><BrandContent params={params}/></Suspense>; }
async function BrandContent({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; const [brand, products] = await Promise.all([getBrand(id), getProducts({ brandId: id, limit: 20 })]); if (!brand) notFound(); return <main className="wrap section"><div className="page-heading"><p className="eyebrow">THE MAKERS</p><h1>{brand.name}.</h1><p>Pieces selected from the {brand.name} collection.</p></div>{products.data.length ? <div className="product-grid">{products.data.map((product) => <ProductCard key={product._id} product={product}/>)}</div> : <div className="empty-state"><p>No pieces found for this brand.</p><Link className="text-link" href="/brands">All brands ↗</Link></div>}</main>; }
