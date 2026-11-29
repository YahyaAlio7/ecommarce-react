import { Suspense } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getBrands, getCategories, getProducts } from "@/lib/api";

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return <Suspense fallback={<main className="wrap section"><p>Loading products…</p></main>}><ShopResults searchParams={searchParams}/></Suspense>;
}

async function ShopResults({ searchParams }: { searchParams: Promise<{ page?: string; category?: string; brand?: string; keyword?: string; sort?: string }> }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const [response, categories, brands] = await Promise.all([getProducts({ page, limit: 20, categoryId: params.category, brandId: params.brand, keyword: params.keyword, sort: params.sort }), getCategories(), getBrands()]);
  const pageHref = (pageNumber: number) => {
    const query = new URLSearchParams();
    if (params.category) query.set("category", params.category);
    if (params.brand) query.set("brand", params.brand);
    if (params.keyword) query.set("keyword", params.keyword);
    if (params.sort) query.set("sort", params.sort);
    query.set("page", String(pageNumber));
    return `/shop?${query.toString()}`;
  };
  return <main className="wrap section"><div className="page-heading"><p className="eyebrow">THE FORMA COLLECTION</p><h1>Shop <em>all.</em></h1><p>Thoughtful pieces for the spaces you live in and the moments you make.</p></div><form className="catalog-filters" action="/shop"><input aria-label="Search products" className="input" name="keyword" placeholder="Search products" defaultValue={params.keyword}/><select className="input" aria-label="Filter by category" name="category" defaultValue={params.category ?? ""}><option value="">All categories</option>{categories.map((category) => <option value={category._id} key={category._id}>{category.name}</option>)}</select><select className="input" aria-label="Filter by brand" name="brand" defaultValue={params.brand ?? ""}><option value="">All brands</option>{brands.map((brand) => <option value={brand._id} key={brand._id}>{brand.name}</option>)}</select><select className="input" aria-label="Sort products" name="sort" defaultValue={params.sort ?? ""}><option value="">Featured</option><option value="price">Price: low to high</option><option value="-price">Price: high to low</option><option value="-ratingsAverage">Top rated</option></select><button className="button">Apply filters</button></form><div className="filter-row"><span>{response.results} pieces</span>{(params.category || params.brand || params.keyword || params.sort) && <Link href="/shop">Clear filters ×</Link>}</div>{response.data.length ? <div className="product-grid">{response.data.map((product) => <ProductCard key={product.id} product={product}/>)}</div> : <p className="notice">No products matched those filters.</p>}<div className="pagination">{page > 1 && <Link className="text-link" href={pageHref(page - 1)}>← Previous</Link>}<span>Page {response.metadata.currentPage} of {response.metadata.numberOfPages}</span>{response.metadata.nextPage && <Link className="text-link" href={pageHref(response.metadata.nextPage)}>Next →</Link>}</div></main>;
}
