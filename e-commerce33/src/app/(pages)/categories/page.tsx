import Link from "next/link";
import { getCategories } from "@/lib/api";
export default async function CategoriesPage() {
  const categories = await getCategories();
  return <main className="wrap section"><div className="page-heading"><p className="eyebrow">FIND YOUR CATEGORY</p><h1>Shop by <em>category.</em></h1><p>Explore the full collection by the things you need.</p></div><div className="category-grid">{categories.map((category) => <Link key={category._id} className="category-card" href={`/categories/${category._id}`}><div className="category-art" style={category.image ? { backgroundImage: `url("${category.image}")` } : undefined}/><span>{category.name} <span aria-hidden="true">↗</span></span></Link>)}</div></main>;
}
