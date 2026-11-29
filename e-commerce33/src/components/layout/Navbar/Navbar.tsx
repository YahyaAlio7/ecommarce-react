"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { ChevronDown, Heart, Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
];

function NavigationLinks({
  pathname,
  onNavigate,
}: {
  pathname: string | null;
  onNavigate: () => void;
}) {
  return (
    <>
      {navigationLinks.map(({ label, href }) => {
        const active = pathname
          ? href === "/"
            ? pathname === "/"
            : pathname.startsWith(href)
          : false;

        return (
          <Link
            key={href}
            href={href}
            className={active ? "nav-link is-active" : "nav-link"}
            aria-current={active ? "page" : undefined}
            onClick={onNavigate}
          >
            {label}
          </Link>
        );
      })}
    </>
  );
}

function CurrentNavigationLinks({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return <NavigationLinks pathname={pathname} onNavigate={onNavigate} />;
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="announcement"><span>Fressh Cart</span> · thoughtful finds for everyday living</div>
      <div className="wrap header-main">
        <Link href="/" className="brand site-logo" aria-label="Fressh Cart home" onClick={() => setMenuOpen(false)}>
          Fressh <span className="logo-cart">Cart</span>
        </Link>
        <form className="header-search" action="/shop" role="search">
          <Search size={18} aria-hidden="true" />
          <input name="keyword" placeholder="Search for products" aria-label="Search products" />
          <button type="submit">Search</button>
        </form>
        <div className="header-actions">
          <Link href="/account" aria-label="My account"><UserRound size={19} /><span>Account</span></Link>
          <Link href="/wishlist" aria-label="Wishlist"><Heart size={19} /><span>Wishlist</span></Link>
          <Link href="/cart" aria-label="Shopping bag"><ShoppingBag size={19} /><span>Cart</span></Link>
        </div>
        <button className="nav-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <div className={`nav-bottom${menuOpen ? " is-open" : ""}`}>
        <div className="wrap nav-bottom-inner">
          <Link className="browse-categories" href="/categories" onClick={() => setMenuOpen(false)}>Browse categories <ChevronDown size={16} strokeWidth={2.5} aria-hidden="true" /></Link>
          <nav id="primary-navigation" className="nav-menu" aria-label="Main navigation">
            <Suspense fallback={<NavigationLinks pathname={null} onNavigate={() => setMenuOpen(false)} />}>
              <CurrentNavigationLinks onNavigate={() => setMenuOpen(false)} />
            </Suspense>
          </nav>
          <form className="mobile-nav-search" action="/shop" role="search"><Search size={17} aria-hidden="true"/><input name="keyword" placeholder="Search for products" aria-label="Search products"/><button type="submit">Search</button></form>
          <span className="nav-note">Good things, chosen well.</span>
        </div>
      </div>
    </header>
  );
}
