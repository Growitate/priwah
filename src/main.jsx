import React, { useEffect, useId, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const products = [
  {
    id: 1,
    name: 'The Quiet Shirt',
    category: "Women's Shirts / Tops",
    shortCategory: 'Shirts / Tops',
    price: 6800,
    note: 'Pure European linen · oatmeal',
    image: '/images/product-shirt.jpg',
    color: 'ochre',
  },
  {
    id: 2,
    name: 'Field Trouser',
    category: "Women's Pants",
    shortCategory: 'Pants',
    price: 8200,
    note: 'Organic hemp · espresso',
    image: '/images/product-trouser.jpg',
    color: 'cocoa',
  },
  {
    id: 3,
    name: 'The Day Dress',
    category: "Women's Dresses",
    shortCategory: 'Dresses',
    price: 12400,
    note: 'Pure European linen · ivory',
    image: '/images/product-dress.jpg',
    color: 'linen',
  },
  {
    id: 4,
    name: 'Tide Co-Ord',
    category: "Women's Co Ords",
    shortCategory: 'Co Ords',
    price: 14800,
    note: 'Linen hemp blend · terracotta',
    image: '/images/product-coord.jpg',
    color: 'clay',
  },
];

const categories = ['All', "Women's Shirts / Tops", "Women's Pants", "Women's Dresses", "Women's Co Ords"];

function ArrowIcon({ className = '' }) {
  return (
    <svg className={className} width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function UpArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M10 15.5V4.5M10 4.5L5.5 9M10 4.5L14.5 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BrandEmblem({ size = 20, inverted = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill={inverted ? '#ffffde' : '#49301f'} />
      <path
        d="M9.5 16.5V7.5H13.1C14.8 7.5 15.9 8.5 15.9 10.1C15.9 11.7 14.8 12.7 13.1 12.7H9.5"
        stroke={inverted ? '#cf4a00' : '#ffffde'}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CircularStamp({
  text = 'A PIECE OF HEART · PURE LINEN & HEMP · ',
  variant = 'dark',
  center = 'emblem',
  className = '',
}) {
  const pathId = useId();
  return (
    <span className={`circular-stamp stamp-${variant} ${className}`} aria-hidden="true">
      <svg className="stamp-ring" viewBox="0 0 120 120">
        <defs>
          <path id={pathId} d="M 60, 60 m -41, 0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0" />
        </defs>
        <text className="stamp-text">
          <textPath href={`#${pathId}`} startOffset="0%" textLength="250">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="stamp-center">
        {center === 'up' ? (
          <UpArrowIcon />
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M9.5 16.5V7.5H13.2C14.9 7.5 16 8.5 16 10.1C16 11.7 14.9 12.7 13.2 12.7H9.5"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </span>
  );
}

function Header({ cartCount, onCart, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (to) => {
    setMenuOpen(false);
    onNavigate(to);
  };

  return (
    <>
      <div className="notice-bar">
        <span>Free shipping over ₹10,000 · Pure European linen &amp; organic hemp</span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <div className="header-left">
            <button
              className={`menu-button ${menuOpen ? 'is-active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

          <button className="brand-lockup" onClick={() => go('/')} aria-label="PRIWAH home">
            <BrandEmblem size={20} />
            <span className="brand-name">PRIWAH</span>
          </button>

          <div className="header-actions">
            <button className="icon-btn" onClick={() => go('/shop')} aria-label="Search products">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" />
                <path d="M13.2 13.2L16.8 16.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            <button className="icon-btn bag-btn" onClick={onCart} aria-label="Open shopping bag">
              <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M5.5 7H14.5L15.5 16.5H4.5L5.5 7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                <path d="M7.5 7V5.5C7.5 4.1 8.6 3 10 3C11.4 3 12.5 4.1 12.5 5.5V7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              {cartCount > 0 && <span className="bag-count">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="nav-drawer-overlay" role="dialog" aria-label="Site navigation">
          <div className="nav-drawer-backdrop" onClick={() => setMenuOpen(false)} />
          <nav className="nav-drawer">
            <div className="nav-drawer-links">
              <button onClick={() => go('/shop')}>
                <span>View Products</span>
                <ArrowIcon />
              </button>
              <button onClick={() => go('/#collection')}>
                <span>Collection</span>
                <ArrowIcon />
              </button>
              <button onClick={() => go('/#story')}>
                <span>Mission &amp; Story</span>
                <ArrowIcon />
              </button>
              <button onClick={() => go('/#materials')}>
                <span>Linen &amp; Hemp</span>
                <ArrowIcon />
              </button>
            </div>
            <div className="nav-drawer-meta">
              <div>
                <span className="drawer-label">Good to know</span>
                <div className="drawer-sublinks">
                  <button onClick={() => go('/privacy')}>Privacy</button>
                  <button onClick={() => go('/terms')}>Terms</button>
                  <button onClick={() => go('/refund')}>Refunds</button>
                  <button onClick={() => go('/disclaimer')}>Disclaimer</button>
                </div>
              </div>
              <div className="drawer-contact">
                <span className="drawer-label">Studio</span>
                <a href="mailto:INFO@PRIWAH.COM">INFO@PRIWAH.COM</a>
                <a href="https://instagram.com/priwah" target="_blank" rel="noreferrer">@priwah</a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

function HeroSection({ onNavigate }) {
  return (
    <section className="hero-wrap">
      <div className="hero-card">
        <img
          className="hero-photo"
          src="/images/hero.jpg"
          alt="Three women wearing PRIWAH pure European linen and organic hemp ensembles"
        />
        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-top-row">
          <div className="hero-note">
            <div className="hero-note-tag">
              <span className="hero-dot" aria-hidden="true" />
              <span>A PIECE OF HEART</span>
            </div>
            <p>
              Discover perennial womenswear in pure European linen and organic hemp, crafted to carry care and character.
            </p>
          </div>

          <button className="pill-cta" onClick={() => onNavigate('/shop')}>
            SHOP NOW
          </button>
        </div>

        <div className="hero-display-wrap" aria-hidden="true">
          <div className="hero-display-text">
            <span className="hero-p-anchor">
              p
              <CircularStamp
                text="A PIECE OF HEART · PURE LINEN & HEMP · "
                variant="hero"
                className="hero-stamp-badge"
              />
            </span>
            <span>riwah</span>
          </div>
        </div>
      </div>

      <div className="hero-meta-bar">
        <span>2026</span>
        <span>WOMENSWEAR</span>
      </div>
    </section>
  );
}

function StaggerCollectionSection({ onAdd, onNavigate }) {
  return (
    <section className="stagger-section" id="collection">
      <div className="stagger-header">
        <h1 className="display-headline">
          Wear Softer,
          <br />
          Live Better
        </h1>

        <div className="stagger-subrow">
          <p className="stagger-copy">
            Pure European linen and organic hemp, shaped into perennial womenswear. Small editions with quiet strength and a longer life.
          </p>

          <svg className="stagger-arrow" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path
              d="M14 14L49 49M49 49V23M49 49H23"
              stroke="currentColor"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="stagger-grid">
        {products.map((product, index) => (
          <article key={product.id} className={`stagger-card stagger-col-${index + 1}`}>
            <div className="stagger-card-frame" onClick={() => onAdd(product)}>
              <img src={product.image} alt={`${product.name} — ${product.note}`} />
              <div className="card-bottom-scrim" aria-hidden="true" />
              <div className="stagger-card-overlay">
                <span className="card-pill">
                  {product.shortCategory} · ₹{product.price.toLocaleString('en-IN')}
                </span>
                <h3>{product.name}</h3>
              </div>
            </div>
            <button
              className={`notched-arrow-btn ${index === 1 ? 'is-accent' : ''}`}
              onClick={() => onAdd(product)}
              aria-label={`Add ${product.name} to bag`}
            >
              <ArrowIcon />
            </button>
          </article>
        ))}
      </div>

      <div className="stagger-cta-row">
        <button className="outline-pill-btn" onClick={() => onNavigate('/shop')}>
          <span>View Products</span>
          <ArrowIcon />
        </button>
      </div>
    </section>
  );
}

function BentoFeatureSection({ onNavigate }) {
  return (
    <section className="bento-section" id="story">
      <div className="bento-grid">
        <article className="bento-card bento-large" onClick={() => onNavigate('/shop')}>
          <div className="bento-media">
            <img
              src="/images/bento-story.jpg"
              alt="Three women wearing PRIWAH linen and organic hemp silhouettes"
            />
            <div className="card-bottom-scrim" aria-hidden="true" />
            <p className="bento-caption">
              To craft perennial, sustainable apparel that honors the strength of the human spirit.
            </p>
          </div>
          <button
            className="notched-arrow-btn"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate('/shop');
            }}
            aria-label="Explore PRIWAH collection"
          >
            <ArrowIcon />
          </button>
        </article>

        <div className="bento-stack">
          <div
            className="bento-accent-card"
            role="button"
            tabIndex={0}
            onClick={() => onNavigate('/shop')}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate('/shop')}
          >
            <div className="bento-accent-top">
              <BrandEmblem size={22} inverted />
            </div>
            <div>
              <span className="bento-pill">PRIWAH.COM</span>
              <h2>
                Experience Linen
                <br />
                Crafted Softly Today!
              </h2>
            </div>
          </div>

          <article className="bento-card bento-detail" id="materials" onClick={() => onNavigate('/shop')}>
            <div className="bento-media">
              <img
                src="/images/bento-detail.jpg"
                alt="Close-up of espresso organic hemp tailored jacket"
              />
              <div className="card-bottom-scrim" aria-hidden="true" />
              <p className="bento-caption">
                Pure European linen and organic hemp, made to live in.
              </p>
            </div>
            <button
              className="notched-arrow-btn"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('/shop');
              }}
              aria-label="View linen and hemp pieces"
            >
              <ArrowIcon />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

function TrustLogosStrip() {
  return (
    <section className="trust-band" aria-label="Material and craft pillars">
      <div className="trust-band-inner">
        <span className="trust-mark trust-mark-condensed">EUROPEAN LINEN</span>

        <span className="trust-mark trust-mark-stack">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.7" />
            <path d="M12 6.5L15.5 16H8.5L12 6.5Z" fill="currentColor" />
          </svg>
          <span>ORGANIC HEMP</span>
        </span>

        <span className="trust-mark trust-mark-seal" aria-label="PRIWAH Est. 2026">
          <svg width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
            <circle cx="26" cy="26" r="22" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="26" cy="26" r="15" stroke="currentColor" strokeWidth="1.5" />
            <path d="M26 11V41M11 26H41" stroke="currentColor" strokeWidth="1.3" />
            <circle cx="26" cy="26" r="4" fill="currentColor" />
          </svg>
        </span>

        <span className="trust-mark trust-mark-box">
          <strong>SB</strong>
          <small>SMALL BATCH</small>
        </span>

        <span className="trust-mark trust-mark-serif">Priya Shah</span>
      </div>
    </section>
  );
}

function FounderQuoteSection() {
  return (
    <section className="quote-section">
      <div className="quote-grid">
        <div className="quote-portrait-card">
          <img
            src="/images/founder-portrait.jpg"
            alt="Priya Shah founder-inspired studio portrait in natural cream European linen"
          />
        </div>

        <div className="quote-dark-card">
          <div className="quote-glyph" aria-hidden="true">
            <svg width="46" height="36" viewBox="0 0 46 36" fill="none">
              <path
                d="M11.5 34C5.1 34 1 29.4 1 22.1C1 12.8 7.9 4.7 17.8 1L20.4 5.4C14.1 8.4 10.7 13.1 10.1 17.7C11.1 17.3 12.2 17.1 13.4 17.1C17.9 17.1 21.1 20.4 21.1 25.1C21.1 30.3 17 34 11.5 34ZM35.5 34C29.1 34 25 29.4 25 22.1C25 12.8 31.9 4.7 41.8 1L44.4 5.4C38.1 8.4 34.7 13.1 34.1 17.7C35.1 17.3 36.2 17.1 37.4 17.1C41.9 17.1 45.1 20.4 45.1 25.1C45.1 30.3 41 34 35.5 34Z"
                fill="#cf4a00"
              />
            </svg>
          </div>

          <blockquote>
            &ldquo;Fashion is about dressing according to what&apos;s fashionable. Style is more about feeling at home in your own skin.&rdquo;
          </blockquote>

          <div className="quote-author">
            <strong>Priya Shah</strong>
            <span>Founder of PRIWAH</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function MarqueeBanner() {
  const items = Array.from({ length: 8 });
  return (
    <div className="marquee-strip" aria-label="Seasonal offer">
      <div className="marquee-track">
        {items.map((_, idx) => (
          <div className="marquee-item" key={idx}>
            <span>New Season 10% Off</span>
            <span className="marquee-badge" aria-hidden="true">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" fill="#cf4a00" />
                <circle cx="16" cy="16" r="11" stroke="#ffffde" strokeWidth="1" strokeDasharray="2 2" />
                <path d="M13 20V12H16.2C17.6 12 18.5 12.8 18.5 14.1C18.5 15.4 17.6 16.2 16.2 16.2H13" stroke="#ffffde" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BottomShopBanner({ onNavigate }) {
  return (
    <section className="bottom-banner-wrap">
      <div className="bottom-banner-card">
        <img
          className="bottom-banner-photo"
          src="/images/banner-shop.jpg"
          alt="Moody editorial silhouette in dark organic hemp linen"
        />
        <div className="bottom-banner-scrim" aria-hidden="true" />

        <div className="bottom-banner-top">
          <button className="pill-cta" onClick={() => onNavigate('/shop')}>
            VIEW PRODUCTS
          </button>

          <p>
            To weave a world where what we wear carries care, character, and a longer life. Explore our small-edition collection.
          </p>
        </div>

        <div className="bottom-display-wrap" aria-hidden="true">
          <div className="bottom-display-text">
            <span>shop&nbsp;n</span>
            <span className="banner-o-anchor">
              o
              <CircularStamp
                text="A PIECE OF HEART · SHOP PRIWAH · "
                variant="hero"
                className="banner-stamp-badge"
              />
            </span>
            <span>w</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ onNavigate, onSelectCategory }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-columns">
          <div>
            <span className="footer-heading">PRODUCT</span>
            <button onClick={() => onSelectCategory("Women's Shirts / Tops")}>Shirts / Tops</button>
            <button onClick={() => onSelectCategory("Women's Pants")}>Pants</button>
            <button onClick={() => onSelectCategory("Women's Dresses")}>Dresses</button>
            <button onClick={() => onSelectCategory("Women's Co Ords")}>Co Ords</button>
          </div>

          <div>
            <span className="footer-heading">COMPANY</span>
            <button onClick={() => onNavigate('/#story')}>Our Story</button>
            <button onClick={() => onNavigate('/#materials')}>Materials</button>
            <button onClick={() => onNavigate('/shop')}>Shop All</button>
          </div>

          <div>
            <span className="footer-heading">CONTACT</span>
            <a href="tel:+919699239761">9699239761</a>
            <a href="mailto:INFO@PRIWAH.COM">INFO@PRIWAH.COM</a>
            <a href="https://wa.me/919699239761" target="_blank" rel="noreferrer">
              WhatsApp Studio
            </a>
          </div>

          <div>
            <span className="footer-heading">SOCIAL MEDIA</span>
            <a href="https://instagram.com/priwah" target="_blank" rel="noreferrer">
              INSTAGRAM @priwah
            </a>
            <a href="https://wa.me/919699239761" target="_blank" rel="noreferrer">
              WHATSAPP
            </a>
          </div>

          <div className="footer-stamp-col">
            <button
              className="footer-top-stamp"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
            >
              <CircularStamp
                text="BACK TO TOP · A PIECE OF HEART · "
                variant="orange"
                center="up"
                className="footer-stamp-badge"
              />
            </button>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <button className="footer-brand" onClick={() => onNavigate('/')}>
            <BrandEmblem size={18} />
            <span>PRIWAH</span>
          </button>

          <span className="footer-copy">© 2026 PRIWAH. ALL RIGHTS RESERVED</span>

          <div className="footer-legal-links">
            <button onClick={() => onNavigate('/terms')}>TERMS &amp; CONDITIONS</button>
            <button onClick={() => onNavigate('/privacy')}>PRIVACY POLICY</button>
            <button onClick={() => onNavigate('/refund')}>REFUND POLICY</button>
            <button onClick={() => onNavigate('/disclaimer')}>DISCLAIMER</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function CartDrawer({ cart, open, onClose, onUpdate, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return (
    <div className={`cart-overlay ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="cart-backdrop" onClick={onClose} />
      <aside className="cart-drawer" aria-label="Shopping bag">
        <div className="cart-head">
          <div>
            <span className="eyebrow-mono">Your edit</span>
            <h2>
              Shopping bag <sup>{cart.reduce((sum, item) => sum + item.quantity, 0)}</sup>
            </h2>
          </div>
          <button className="close-button" onClick={onClose} aria-label="Close shopping bag">
            ×
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <p>Your bag is quiet for now.</p>
            <button onClick={onClose}>
              Continue browsing <ArrowIcon />
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h3>{item.name}</h3>
                    <p>₹{item.price.toLocaleString('en-IN')}</p>
                    <div className="quantity">
                      <button onClick={() => onUpdate(item.id, -1)} aria-label="Decrease quantity">
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => onUpdate(item.id, 1)} aria-label="Increase quantity">
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="remove-item"
                    onClick={() => onUpdate(item.id, -item.quantity)}
                    aria-label={`Remove ${item.name}`}
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-bottom">
              <div>
                <span>Subtotal</span>
                <strong>₹{total.toLocaleString('en-IN')}</strong>
              </div>
              <small>Free shipping over ₹10,000. Taxes calculated at checkout.</small>
              <button className="checkout-button" onClick={onCheckout}>
                <span>Order via WhatsApp</span>
                <ArrowIcon />
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function ShopPage({ onAdd, activeCategory, setActiveCategory }) {
  const [query, setQuery] = useState('');

  const filtered = products.filter((product) => {
    const matchesCat = activeCategory === 'All' || product.category === activeCategory;
    const matchesQuery =
      !query.trim() ||
      product.name.toLowerCase().includes(query.trim().toLowerCase()) ||
      product.note.toLowerCase().includes(query.trim().toLowerCase()) ||
      product.category.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <main className="shop-page">
      <div className="shop-hero">
        <div>
          <span className="eyebrow-mono">A PIECE OF HEART / THE EDIT</span>
          <h1>Perennial Linen &amp; Hemp</h1>
        </div>
        <p>Four considered womenswear silhouettes made in small batches from pure European linen and organic hemp.</p>
      </div>

      <div className="shop-toolbar">
        <div className="shop-filters" role="tablist" aria-label="Filter products by category">
          {categories.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              className={activeCategory === category ? 'active' : ''}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <label className="shop-search">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            placeholder="Search shirts, pants, dresses..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
      </div>

      <div className="shop-grid">
        {filtered.map((product) => (
          <article key={product.id} className="shop-card">
            <div className="shop-card-frame" onClick={() => onAdd(product)}>
              <img src={product.image} alt={`${product.name} — ${product.note}`} />
              <div className="card-bottom-scrim" aria-hidden="true" />
              <div className="stagger-card-overlay">
                <span className="card-pill">{product.category}</span>
                <h3>{product.name}</h3>
              </div>
            </div>
            <button
              className="notched-arrow-btn"
              onClick={() => onAdd(product)}
              aria-label={`Add ${product.name} to bag`}
            >
              <ArrowIcon />
            </button>
            <div className="shop-card-meta">
              <span>{product.note}</span>
              <strong>₹{product.price.toLocaleString('en-IN')}</strong>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="shop-empty">
          <p>No pieces match &ldquo;{query}&rdquo;.</p>
          <button
            className="outline-pill-btn"
            onClick={() => {
              setQuery('');
              setActiveCategory('All');
            }}
          >
            Reset filters
          </button>
        </div>
      )}
    </main>
  );
}

const legalCopy = {
  '/privacy': [
    'Privacy Policy',
    'We keep it simple.',
    'PRIWAH only collects the information needed to process your order, answer your questions, and make your experience better. We never sell your personal information. You can write to INFO@PRIWAH.COM at any time to understand, update, or remove the information we hold about you.',
  ],
  '/terms': [
    'Terms & Conditions',
    'The considered details.',
    'By using this website, you agree to use it for personal, non-commercial purposes and to provide accurate information when placing an order. All product details, availability, and pricing are subject to change as we continue to make in small editions.',
  ],
  '/refund': [
    'Refund Policy',
    'Made to feel easy.',
    'If your piece is unworn, unwashed, and returned with its original tags within 7 days of delivery, write to INFO@PRIWAH.COM to begin a return. Sale items and made-to-order pieces are final sale. We will guide you through the next steps personally.',
  ],
  '/disclaimer': [
    'Disclaimer',
    'A note from the studio.',
    'Natural fabrics have a point of view: subtle slubs, soft variations, and gentle evolution over time are part of pure European linen and organic hemp. Colors may vary slightly across screens.',
  ],
};

function LegalPage({ path, onNavigate }) {
  const [title, lead, body] = legalCopy[path];
  return (
    <main className="legal-page">
      <div className="legal-kicker">
        <span className="eyebrow-mono">PRIWAH / GOOD TO KNOW</span>
        <button className="outline-pill-btn" onClick={() => onNavigate('/')}>
          <span>Back home</span>
          <ArrowIcon />
        </button>
      </div>
      <div className="legal-content">
        <div>
          <h1>{title}</h1>
          <p className="legal-lead">{lead}</p>
        </div>
        <div className="legal-body">
          <p>{body}</p>
          <p>
            For any question, write to <a href="mailto:INFO@PRIWAH.COM">INFO@PRIWAH.COM</a> or reach us on{' '}
            <a href="https://wa.me/919699239761" target="_blank" rel="noreferrer">
              WhatsApp (+91 96992 39761)
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}

function HomePage({ onAdd, onNavigate }) {
  return (
    <main>
      <HeroSection onNavigate={onNavigate} />
      <StaggerCollectionSection onAdd={onAdd} onNavigate={onNavigate} />
      <BentoFeatureSection onNavigate={onNavigate} />
      <TrustLogosStrip />
      <FounderQuoteSection />
      <MarqueeBanner />
      <BottomShopBanner onNavigate={onNavigate} />
    </main>
  );
}

function App() {
  const [path, setPath] = useState(window.location.pathname || '/');
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const handlePop = () => setPath(window.location.pathname || '/');
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      setTimeout(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' }), 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [path]);

  const navigate = (to) => {
    const [pathname, hash] = to.split('#');
    const nextPath = pathname || '/';
    window.history.pushState({}, '', nextPath + (hash ? `#${hash}` : ''));
    setPath(nextPath);
    if (hash) {
      setTimeout(() => document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' }), 90);
    }
  };

  const handleSelectCategory = (category) => {
    setActiveCategory(category);
    navigate('/shop');
  };

  const addToCart = (product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => (item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateCart = (id, delta) => {
    setCart((current) =>
      current.map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item)).filter((item) => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const order = cart.map((item) => `${item.quantity} × ${item.name}`).join(', ');
    const message = `Hello PRIWAH, I would like to place an order: ${order}. Please share the next steps.`;
    window.open(`https://wa.me/919699239761?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  };

  const content =
    path === '/shop' ? (
      <ShopPage onAdd={addToCart} activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
    ) : legalCopy[path] ? (
      <LegalPage path={path} onNavigate={navigate} />
    ) : (
      <HomePage onAdd={addToCart} onNavigate={navigate} />
    );

  return (
    <>
      <Header cartCount={cartCount} onCart={() => setCartOpen(true)} onNavigate={navigate} />
      {content}
      <Footer onNavigate={navigate} onSelectCategory={handleSelectCategory} />
      <CartDrawer
        cart={cart}
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onUpdate={updateCart}
        onCheckout={handleCheckout}
      />
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
