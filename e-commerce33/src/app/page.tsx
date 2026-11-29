import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { getCategories, getProducts } from "@/lib/api";

export default async function Home() {
  const [response, categories, latestResponse] = await Promise.all([getProducts({ limit: 8, sort: "-sold" }), getCategories(), getProducts({ limit: 1, sort: "-createdAt" })]);
  const products = response.data;
  const heroProduct = products.find((product) => product.imageCover) ?? products[0];
  const heroImage = heroProduct?.imageCover || heroProduct?.images?.[0];
  const dealProduct = products.find((product) => product.priceAfterDiscount && product.priceAfterDiscount < product.price);
  const latestProduct = latestResponse.data[0] ?? products.at(-1);
  const dealPercent = dealProduct?.priceAfterDiscount ? Math.round((1 - dealProduct.priceAfterDiscount / dealProduct.price) * 100) : 0;
  return (
    <main>
      <section className="home-hero" style={heroImage ? { backgroundImage: `linear-gradient(90deg,rgba(19,132,72,.94) 0%,rgba(19,132,72,.81) 46%,rgba(19,132,72,.24) 100%),url("${heroImage}")` } : undefined}>
        <div className="wrap home-hero-inner">
          <div className="hero-copy">
            <span className="hero-kicker"><span className="hero-dot"/> The Fressh Cart collection</span>
            <h1>Find your new<br/><em>everyday favorite.</em></h1>
            <p className="hero-text">Thoughtful finds across fashion, home, beauty, and more — all in one place.</p>
            <div className="hero-cta-row"><Link className="button button-light" href="/shop">Shop now <span aria-hidden="true">→</span></Link><Link className="button button-outline" href="/categories">Browse categories</Link></div>
          </div>
        </div>
      </section>

      <section className="wrap service-highlights" aria-label="Shopping benefits">
        <div className="service-highlight"><span className="service-icon">✦</span><div><strong>Thoughtful selection</strong><small>Explore products for every day</small></div></div>
        <div className="service-highlight"><span className="service-icon">✓</span><div><strong>Secure checkout</strong><small>Choose online or cash payment</small></div></div>
        <div className="service-highlight"><span className="service-icon">♡</span><div><strong>Your wishlist</strong><small>Save the products you love</small></div></div>
        <div className="service-highlight"><span className="service-icon">↗</span><div><strong>Order tracking</strong><small>Review your order history</small></div></div>
      </section>

      <section className="wrap home-categories">
        <div className="section-heading"><div><p className="eyebrow">A PLACE TO START</p><h2>Shop by <em>category.</em></h2></div><Link className="text-link" href="/categories">All categories <span aria-hidden="true">→</span></Link></div>
        <div className="home-category-grid">{categories.slice(0, 10).map((category, index) => <Link className="home-category-card" href={`/categories/${category._id}`} key={category._id}><div className="home-category-image" style={category.image ? { backgroundImage: `url("${category.image}")` } : undefined}><span>{String(index + 1).padStart(2, "0")}</span></div><div><strong>{category.name}</strong><span aria-hidden="true">↗</span></div></Link>)}</div>
      </section>

      {(dealProduct || latestProduct) && <section className="wrap deal-section"><div className="section-heading"><div><p className="eyebrow">A FEW THINGS TO DISCOVER</p><h2>Fresh picks, <em>just for you.</em></h2></div><Link className="text-link" href="/shop">Explore the shop <span aria-hidden="true">→</span></Link></div><div className="deal-grid">
        {dealProduct && <Link className="deal-card deal-card-sale" href={`/products/${dealProduct.id}`} style={dealProduct.imageCover ? { backgroundImage: `linear-gradient(90deg,#e8f5e9 0%,#e8f5e9ed 48%,#e8f5e900 100%),url("${dealProduct.imageCover}")` } : undefined}><span className="deal-label">PRICE DROP</span><strong>{dealProduct.title}</strong><span>{dealPercent ? `Save ${dealPercent}%` : "A little something special"}</span><span className="deal-link">Shop this find ↗</span></Link>}
        {latestProduct && <Link className="deal-card deal-card-new" href={`/products/${latestProduct.id}`} style={latestProduct.imageCover ? { backgroundImage: `linear-gradient(90deg,#f3f0e9 0%,#f3f0e9ed 48%,#f3f0e900 100%),url("${latestProduct.imageCover}")` } : undefined}><span className="deal-label">NEW IN</span><strong>{latestProduct.title}</strong><span>{latestProduct.category?.name ?? "New addition to the collection"}</span><span className="deal-link">Take a look ↗</span></Link>}
      </div></section>}

      <section className="featured-section">
        <div className="wrap section featured-inner">
          <div className="section-heading"><div><p className="eyebrow">POPULAR RIGHT NOW</p><h2>Featured <em>products.</em></h2></div><Link className="text-link" href="/shop">Shop all products <span aria-hidden="true">→</span></Link></div>
          <div className="product-grid">{products.map((product) => <ProductCard key={product.id} product={product}/>)}</div>
        </div>
      </section>

      <section className="wrap brand-promo"><div><p className="eyebrow">GOOD PEOPLE, GOOD THINGS</p><h2>Meet the makers<br/>behind the <em>details.</em></h2><p>Explore brands bringing a little more thought to the things we use every day.</p><Link className="button button-light" href="/brands">Explore our brands <span aria-hidden="true">→</span></Link></div><div className="brand-promo-mark" aria-hidden="true">F<span>·</span>C</div></section>
    </main>
  );
}
