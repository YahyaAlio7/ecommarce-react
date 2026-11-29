import Link from "next/link";
import { getBrands } from "@/lib/api";
export default async function BrandsPage() {
  const brands = await getBrands();
  return <main className="wrap section"><div className="page-heading"><p className="eyebrow">OUR BRAND DIRECTORY</p><h1>Meet the <em>brands.</em></h1><p>Discover the makers and names behind the pieces in our collection.</p></div><div className="brand-grid">{brands.map((brand) => <Link key={brand._id} className="brand-card" href={`/brands/${brand._id}`}><div className="brand-image" role="img" aria-label={brand.name} style={brand.image ? { backgroundImage: `url("${brand.image}")` } : undefined}/><span>{brand.name} <span aria-hidden="true">↗</span></span></Link>)}</div></main>;
}
