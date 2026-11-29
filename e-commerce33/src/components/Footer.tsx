import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-benefits">
          <div className="footer-benefit"><span aria-hidden="true">✓</span><div><strong>Secure checkout</strong><small>Choose cash or online payment</small></div></div>
          <div className="footer-benefit"><span aria-hidden="true">♡</span><div><strong>Save your favorites</strong><small>Build your personal wishlist</small></div></div>
          <div className="footer-benefit"><span aria-hidden="true">▤</span><div><strong>Order history</strong><small>Keep track of your purchases</small></div></div>
          <div className="footer-benefit"><span aria-hidden="true">⌕</span><div><strong>Easy discovery</strong><small>Browse by category or brand</small></div></div>
        </div>
        <div className="footer-main">
          <div><Link href="/" className="brand">Fressh Cart</Link><p>Thoughtful finds across fashion, home, beauty, and more. Find something you’ll love for every day.</p></div>
          <div><h3>Explore</h3><nav><Link href="/shop">All products</Link><Link href="/categories">Categories</Link><Link href="/brands">Brands</Link></nav></div>
          <div><h3>Your account</h3><nav><Link href="/account">My account</Link><Link href="/account/orders">Order history</Link><Link href="/wishlist">Wishlist</Link><Link href="/cart">Shopping cart</Link></nav></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Fressh Cart. All rights reserved.</span><span>Thoughtful shopping, made simple.</span></div>
      </div>
    </footer>
  );
}
