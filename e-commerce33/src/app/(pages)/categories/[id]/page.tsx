import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getCategory, getProducts } from "@/lib/api";
export default function CategoryDetailPage({ params }: { params: Promise<{ id: string }> }) { return <Suspense fallback={<main className="wrap section">Loading category…</main>}><CategoryContent params={params}/></Suspense>; }
async function CategoryContent({ params }: { params: Promise<{ id: string }> }) { const { id } = await params; const [category, products] = await Promise.all([getCategory(id), getProducts({ categoryId: id, limit: 20 })]); if (!category) notFound(); return <main className="wrap section"><div className="page-heading"><p className="eyebrow">SHOP THE COLLECTION</p><h1>{category.name}.</h1><p>Explore pieces from our {category.name} selection.</p></div>{products.data.length ? <div className="product-grid">{products.data.map((product) => <ProductCard key={product._id} product={product}/>)}</div> : <div className="empty-state"><p>No pieces found in this category.</p><Link className="text-link" href="/categories">All categories ↗</Link></div>}</main>; }
