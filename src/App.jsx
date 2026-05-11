import React, { useState } from 'react';
import './index.css';

const GUPPIES = [
  { name: "Female Guppies", price: 29, old: 50 }, { name: "Mixed Colour Male Guppy", price: 39, old: 50 },
  { name: "Half Black Guppy", price: 99, old: 199 }, { name: "Cobra Tail Guppy", price: 105, old: 149 },
  { name: "Platinum Red Guppy", price: 119, old: 199 }, { name: "Fancy Tail Guppy", price: 129, old: 200 },
  { name: "Yellow Gold Tuxedo Guppy", price: 129, old: 150 }, { name: "Big Ear Mosaic Thailand Guppies", price: null },
  { name: "Tuxedo White Guppy", price: 199, old: 249 }, { name: "Golden Red Guppy", price: 199, old: 300 },
  { name: "Full Black Guppy", price: 199, old: 300 }, { name: "Koi Guppies", price: 249, old: 300 },
  { name: "Full Red Albino Guppy", price: 249, old: 400 },
];
const CATS = [
  { n: "Flowerhorn Fish", c: "12 varieties" }, { n: "Cichlids", c: "25 species" }, { n: "Guppy Collection", c: "14 varieties" },
  { n: "Betta Collection", c: "10 varieties" }, { n: "Tetras & Rasboras", c: "14 species" },
  { n: "Mollys & Platies", c: "10 varieties" }, { n: "Goldfish & Koi", c: "8 species" },
  { n: "Aquarium Tanks", c: "20 products" }, { n: "Accessories & Decor", c: "56 products" }, { n: "Plants & Food", c: "31 products" },
];
const BEST = [
  { name: "Full Red Albino Guppy", price: 249, old: 400, badge: "Sale" },
  { name: "Elephant Ear Betta Adult", price: 210, old: 300, badge: "Sale" },
  { name: "Convict Cichlid", price: 199, old: 249, badge: "Sale" },
  { name: "Koi Guppies", price: 249, old: 300, badge: "Bestseller" },
];

function Img({ h = 120, label = "Image", style = {} }) {
  return <div style={{ height: h, background: 'var(--color-gold-light)', display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, color: "var(--color-text-muted)", textAlign: "center", padding: 8, flexShrink: 0, ...style }}>{label}</div>;
}

function ProductCard({ name, price, old, badge, sold }) {
  return (
    <div className="card-hover" style={{ background: "var(--color-white)", border: `1px solid var(--color-border)`, borderRadius: 8, overflow: "hidden", display: "flex", flexDirection: "column" }}>
      <div style={{ position: "relative" }}>
        <Img h={160} label="Fish Photo" style={{ borderBottom: "1px solid var(--color-border)" }} />
        {badge && <span style={{ position: "absolute", top: 8, left: 8, background: "var(--color-gold)", color: "var(--color-white)", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700 }}>{badge}</span>}
        {sold && <span style={{ position: "absolute", top: 8, right: 8, background: "var(--color-text-muted)", color: "var(--color-white)", padding: "2px 8px", borderRadius: 4, fontSize: 11, fontWeight: 700 }}>Sold Out</span>}
      </div>
      <div style={{ padding: 16, display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text-main)", marginBottom: 8, lineHeight: 1.3 }}>{name}</div>
        <div style={{ flex: 1 }}></div>
        {sold ? (
          <div style={{ border: "1.5px dashed var(--color-border)", borderRadius: 6, padding: "8px 0", textAlign: "center", fontSize: 12, color: "var(--color-text-muted)", marginTop: 12 }}>Notify me</div>
        ) : (
          <>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: "var(--color-text-main)" }}>₹{price}</span>
              {old && <span style={{ fontSize: 13, color: "var(--color-text-muted)", textDecoration: "line-through" }}>₹{old}</span>}
            </div>
            <button className="btn btn-primary" style={{ width: "100%", padding: "8px 0", fontSize: 13 }}>Add to Cart</button>
          </>
        )}
      </div>
    </div>
  );
}

const Accordion = ({ title, children, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <span style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-text-main)" }}>{title}</span>
        <span style={{ fontSize: 18, color: "var(--color-gold)" }}>{open ? '−' : '+'}</span>
      </div>
      <div className="accordion-content" style={{ maxHeight: open ? '1000px' : '0', opacity: open ? 1 : 0, overflow: open ? 'visible' : 'hidden' }}>
        <div style={{ paddingTop: 16, paddingBottom: 16 }}>{children}</div>
      </div>
    </div>
  );
}

// Pages
const Home = ({ navigate }) => (
  <div>
    <div style={{ background: "var(--color-white)", borderBottom: "1px solid var(--color-border)", padding: "60px 24px" }} className="hero-section">
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", gap: 48 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 56, lineHeight: 1.1, marginBottom: 20, color: "var(--color-text-main)" }}>Exotic Fish.<br/>Thriving Tanks.<br/><span style={{ color: "var(--color-gold)" }}>Delivered Safe.</span></h1>
          <p style={{ fontSize: 18, color: "var(--color-text-muted)", marginBottom: 32, maxWidth: 480 }}>100+ species. Ships across South India. Packed with oxygen.</p>
          <div style={{ display: "flex", gap: 16, flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('grid')}>Shop Live Fish</button>
            <button className="btn btn-outline" onClick={() => navigate('grid')}>Explore Tanks</button>
          </div>
        </div>
        <div style={{ flex: 1 }} className="desktop-only">
          <Img h={400} label="Hero Image (White Background/Clean)" style={{ borderRadius: 12, border: "1px solid var(--color-border)" }} />
        </div>
      </div>
    </div>
    
    <div style={{ padding: "60px 24px", maxWidth: 1200, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <h2 style={{ fontSize: 32, marginBottom: 8 }}>Shop by Category</h2>
        <p style={{ color: "var(--color-text-muted)" }}>10 collections · 100+ species</p>
      </div>
      {/* Updated to use Accordion for Categories layout as requested */}
      <div style={{ border: "1px solid var(--color-border)", borderRadius: 8, padding: "0 24px", background: "var(--color-white)" }}>
        <Accordion title="Top Selling Categories" defaultOpen={true}>
          <div className="grid-cols grid-cols-5">
            {CATS.slice(0, 5).map(cat => (
              <div key={cat.n} className="card-hover" onClick={() => navigate('grid')} style={{ cursor: "pointer", border: `1px solid var(--color-border)`, borderRadius: 8, overflow: "hidden", background: "var(--color-white)" }}>
                <Img h={100} label={cat.n} style={{ borderBottom: "1px solid var(--color-border)" }} />
                <div style={{ padding: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text-main)", marginBottom: 4 }}>{cat.n}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{cat.c}</div>
                </div>
              </div>
            ))}
          </div>
        </Accordion>
        <Accordion title="More Categories" defaultOpen={false}>
          <div className="grid-cols grid-cols-5">
            {CATS.slice(5, 10).map(cat => (
              <div key={cat.n} className="card-hover" onClick={() => navigate('grid')} style={{ cursor: "pointer", border: `1px solid var(--color-border)`, borderRadius: 8, overflow: "hidden", background: "var(--color-white)" }}>
                <Img h={100} label={cat.n} style={{ borderBottom: "1px solid var(--color-border)" }} />
                <div style={{ padding: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "var(--color-text-main)", marginBottom: 4 }}>{cat.n}</div>
                  <div style={{ fontSize: 12, color: "var(--color-text-muted)" }}>{cat.c}</div>
                </div>
              </div>
            ))}
          </div>
        </Accordion>
      </div>
    </div>
  </div>
);

const Grid = ({ navigate }) => (
  <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
    <div style={{ fontSize: 13, color: "var(--color-text-muted)", marginBottom: 16 }}>
      <span style={{cursor:'pointer'}} onClick={()=>navigate('home')}>Home</span> › <span style={{color:"var(--color-text-main)"}}>Guppy Collection</span>
    </div>
    <div style={{ marginBottom: 32 }}>
      <h1 style={{ fontSize: 36, marginBottom: 8 }}>Guppy Collection</h1>
      <p style={{ color: "var(--color-text-muted)" }}>Hardy, colourful, and beginner-friendly freshwater fish.</p>
    </div>
    
    <div className="shop-layout" style={{ display: "grid", gridTemplateColumns: "260px 1fr", gap: 32 }}>
      {/* Sidebar with Accordion Rows */}
      <div>
        <div style={{ border: "1px solid var(--color-border)", borderRadius: 8, padding: "0 20px" }}>
          <Accordion title="Availability">
            {["In stock", "Pre-order", "Out of stock"].map(l => (
              <label key={l} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, cursor: "pointer" }}>
                <input type="checkbox" style={{ accentColor: "var(--color-gold)" }} />
                <span style={{ fontSize: 14, color: "var(--color-text-main)" }}>{l}</span>
              </label>
            ))}
          </Accordion>
          <Accordion title="Price Range">
            <div style={{ padding: "8px 0" }}>
              <input type="range" min="0" max="1000" style={{ width: "100%", accentColor: "var(--color-gold)" }} />
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 12, color: "var(--color-text-muted)" }}>
                <span>₹0</span><span>₹1000+</span>
              </div>
            </div>
          </Accordion>
          <Accordion title="Care Level">
            {["Beginner-friendly", "Intermediate", "Expert"].map(l => (
              <label key={l} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, cursor: "pointer" }}>
                <input type="checkbox" style={{ accentColor: "var(--color-gold)" }} />
                <span style={{ fontSize: 14, color: "var(--color-text-main)" }}>{l}</span>
              </label>
            ))}
          </Accordion>
        </div>
      </div>
      
      {/* Products Grid (2 columns on e-com pages) */}
      <div>
        <div className="grid-cols grid-cols-2">
          {GUPPIES.slice(0, 10).map(p => (
            <div key={p.name} onClick={() => navigate('pdp')} style={{ cursor: "pointer" }}>
              <ProductCard {...p} />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const PDP = ({ navigate }) => {
  const p = { name: "Full Red Albino Guppy", price: 249, old: 400, sci: "Poecilia reticulata" };
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}>
      <div style={{ fontSize: 13, color: "var(--color-text-muted)", marginBottom: 24 }}>
        <span style={{cursor:'pointer'}} onClick={()=>navigate('home')}>Home</span> › <span style={{cursor:'pointer'}} onClick={()=>navigate('grid')}>Guppy Collection</span> › <span style={{color:"var(--color-text-main)"}}>{p.name}</span>
      </div>
      <div className="pdp-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 60 }}>
        <div>
          <Img h={480} label="Product Image" style={{ borderRadius: 8, border: "1px solid var(--color-border)" }} />
        </div>
        <div>
          <span style={{ background: "var(--color-gold-light)", color: "var(--color-gold)", padding: "4px 10px", borderRadius: 4, fontSize: 12, fontWeight: 700 }}>Sale — 38% off</span>
          <h1 style={{ fontSize: 36, marginTop: 12, marginBottom: 4 }}>{p.name}</h1>
          <div style={{ fontStyle: "italic", color: "var(--color-text-muted)", marginBottom: 24 }}>{p.sci}</div>
          
          <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 24 }}>
            <span style={{ fontSize: 32, fontWeight: 700, color: "var(--color-text-main)" }}>₹{p.price}</span>
            <span style={{ fontSize: 20, color: "var(--color-text-muted)", textDecoration: "line-through" }}>₹{p.old}</span>
          </div>
          
          <div style={{ borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)", padding: "24px 0", marginBottom: 32 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[["Sold as", "Single"], ["Size", "1.5–2 inch"], ["Care Level", "Beginner"], ["Min. Tank", "20L"]].map(([l, v]) => (
                <div key={l}>
                  <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--color-text-muted)", marginBottom: 4 }}>{l}</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{v}</div>
                </div>
              ))}
            </div>
          </div>
          
          <div style={{ display: "flex", gap: 16 }}>
            <button className="btn btn-primary" style={{ flex: 1, padding: "16px 0", fontSize: 16 }}>Add to Cart</button>
            <button className="btn btn-outline" style={{ padding: "0 20px", fontSize: 20 }}>♡</button>
          </div>
        </div>
      </div>
      
      {/* PDP Accordion Rows Structure */}
      <div style={{ maxWidth: 800, margin: "0 auto 60px" }}>
        <h3 style={{ fontSize: 24, marginBottom: 20 }}>Product Details</h3>
        <div style={{ border: "1px solid var(--color-border)", borderRadius: 8, padding: "0 20px" }}>
          <Accordion title="Overview">
            <p style={{ color: "var(--color-text-muted)", lineHeight: 1.6 }}>Full Red Albino Guppy is a vibrant, peaceful, beginner-friendly livebearing fish. Best kept in groups of 6+ in a planted aquarium with gentle filtration. Sold as single fish. Pair with a female for breeding. Avoid fin-nipping tankmates.</p>
          </Accordion>
          <Accordion title="Care Guide" defaultOpen={false}>
            <p style={{ color: "var(--color-text-muted)", lineHeight: 1.6 }}>Maintain temperature between 22–28°C and pH around 7.0–8.0. Feed high-quality micro-pellets or flakes. Perform 20% water changes weekly.</p>
          </Accordion>
          <Accordion title="Shipping Information" defaultOpen={false}>
            <p style={{ color: "var(--color-text-muted)", lineHeight: 1.6 }}>Live arrival guaranteed. Fish are securely packed with pure oxygen in double-layered bags and insulated boxes. Shipped Monday through Wednesday.</p>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [page, setPage] = useState('home');
  
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top Banner */}
      <div style={{ background: "var(--color-gold-light)", padding: "8px 24px", textAlign: "center", fontSize: 13, color: "var(--color-text-main)", fontWeight: 600 }}>
        Free delivery across South India on orders above ₹999
      </div>
      
      {/* Navigation */}
      <nav style={{ borderBottom: "1px solid var(--color-border)", padding: "0 24px", background: "var(--color-white)", position: "sticky", top: 0, zIndex: 100 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setPage('home')}>
            <div style={{ width: 32, height: 32, background: "var(--color-gold)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--color-white)", fontWeight: 800 }}>F</div>
            <span style={{ fontSize: 18, fontWeight: 800, letterSpacing: "-0.02em" }}>FlowerHorn Shop</span>
          </div>
          
          <div className="nav-links" style={{ display: "flex", gap: 32 }}>
            <span style={{ cursor: "pointer", fontSize: 14, fontWeight: 600, color: page === 'grid' ? "var(--color-gold)" : "var(--color-text-main)" }} onClick={() => setPage('grid')}>Live Fish</span>
            <span style={{ cursor: "pointer", fontSize: 14, fontWeight: 600, color: "var(--color-text-main)" }}>Tanks</span>
            <span style={{ cursor: "pointer", fontSize: 14, fontWeight: 600, color: "var(--color-text-main)" }}>Accessories</span>
          </div>
          
          <div style={{ display: "flex", gap: 16 }}>
            <span style={{ cursor: "pointer", fontSize: 18 }}>⌕</span>
            <span style={{ cursor: "pointer", fontSize: 18 }}>♡</span>
            <span style={{ cursor: "pointer", fontSize: 18 }}>🛒</span>
          </div>
        </div>
      </nav>
      
      {/* Main Content */}
      <main style={{ flex: 1 }}>
        {page === 'home' && <Home navigate={setPage} />}
        {page === 'grid' && <Grid navigate={setPage} />}
        {page === 'pdp' && <PDP navigate={setPage} />}
        {page === 'cats' && <Grid navigate={setPage} />} {/* Fallback */}
      </main>
      
      {/* Footer */}
      <footer style={{ borderTop: "1px solid var(--color-border)", padding: "60px 24px", background: "var(--color-white)" }}>
        <div className="footer-grid" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: 60 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
              <div style={{ width: 24, height: 24, background: "var(--color-gold)", borderRadius: 4 }}></div>
              <span style={{ fontSize: 16, fontWeight: 800 }}>FlowerHorn Shop</span>
            </div>
            <p style={{ color: "var(--color-text-muted)", fontSize: 14, lineHeight: 1.6, maxWidth: 300 }}>Premium live fish and aquarium supplies delivered safely across South India.</p>
          </div>
          <div>
            <h4 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 20 }}>Shop</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 14, color: "var(--color-text-muted)" }}>
              <span>Live Fish</span><span>Tanks</span><span>Accessories</span>
            </div>
          </div>
          <div>
            <h4 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 20 }}>Support</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 14, color: "var(--color-text-muted)" }}>
              <span>Contact Us</span><span>Shipping Policy</span><span>Care Guides</span>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: 1200, margin: "40px auto 0", paddingTop: 20, borderTop: "1px solid var(--color-border)", textAlign: "center", fontSize: 12, color: "var(--color-text-muted)" }}>
          © 2026 FlowerHorn Shop. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
