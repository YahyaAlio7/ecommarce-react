import Link from "next/link";
import type { Product } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import AddToCart from "@/components/AddToCart";
import AddToWishlist from "@/components/AddToWishlist";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.imageCover || product.images?.[0];
  const discounted = Boolean(product.priceAfterDiscount && product.priceAfterDiscount < product.price);
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Link className="product-image-link" href={`/products/${product.id}`} aria-label={`View ${product.title}`}>
          <div className="product-art" role="img" aria-label={product.title} style={image ? { backgroundImage: `url("${image}")` } : undefined}>
            {!image && <span className="product-shape" />}
            {discounted && <span className="product-badge">Sale</span>}
            <span className="quick-view">View details <span aria-hidden="true">↗</span></span>
          </div>
        </Link>
        <AddToWishlist productId={product._id} iconOnly/>
      </div>
      <div className="product-meta">
        <div className="product-info">
          <p className="product-category">{product.category?.name}</p>
          <Link className="product-title" href={`/products/${product.id}`}><h3>{product.title}</h3></Link>
          <p className="product-rating"><span aria-hidden="true">★</span> {Number(product.ratingsAverage || 0).toFixed(1)} <small>({product.ratingsQuantity || 0})</small></p>
        </div>
        <div className="product-purchase">
          <span className="product-price">{formatPrice(discounted ? product.priceAfterDiscount! : product.price)}</span>
          {discounted && <del>{formatPrice(product.price)}</del>}
          <AddToCart product={product}/>
        </div>
      </div>
    </article>
  );
}
