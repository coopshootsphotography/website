import { useState, useEffect, useRef } from "react";

const PHOTOS = [
  // Street
  { id: 1, title: "CHINATOWN AFTER DARK", category: "Street", price: 85, size: '12"×16"', src: "https://images.unsplash.com/photo-1470219556762-1fd5b317938d?w=600&q=80", desc: "Neon signs and lanterns painting the streets in warm light. The energy of the city at golden hour." },
  { id: 2, title: "MARKET STREET MOTION", category: "Street", price: 85, size: '12"×16"', src: "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?w=600&q=80", desc: "Urban rhythm captured mid-stride. Life moving fast through downtown corridors." },
  { id: 3, title: "ALLEY GLOW", category: "Street", price: 95, size: '16"×20"', src: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=600&q=80", desc: "Backstreet light falling through fire escapes. The quiet side of a loud city." },
  // Concerts
  { id: 4, title: "MAIN STAGE ENERGY", category: "Concerts", price: 95, size: '16"×20"', src: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=600&q=80", desc: "Thousands of hands in the air under festival lights. That moment when the bass drops." },
  { id: 5, title: "CROWD SURGE", category: "Concerts", price: 85, size: '12"×16"', src: "https://images.unsplash.com/photo-1493676304819-0d7a8d026dcf?w=600&q=80", desc: "Raw energy from the pit. Smoke, light, and pure adrenaline." },
  { id: 6, title: "BEHIND THE DECKS", category: "Concerts", price: 110, size: '16"×20"', src: "https://images.unsplash.com/photo-1571266028243-e4733b0f0bb0?w=600&q=80", desc: "The view from behind the DJ booth. Where the magic gets made." },
  // Landscapes
  { id: 7, title: "GOLDEN GATE FOG", category: "Landscapes", price: 120, size: '20"×30"', src: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=600&q=80", desc: "The bridge emerging through morning mist. A California icon in its most dramatic light." },
  { id: 8, title: "PACIFIC COAST", category: "Landscapes", price: 120, size: '20"×30"', src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80", desc: "Turquoise water meeting the shoreline. The California coast at its most peaceful." },
  { id: 9, title: "DESERT RIDGELINE", category: "Landscapes", price: 110, size: '16"×20"', src: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?w=600&q=80", desc: "Layered earth tones stretching to the horizon. Where the desert meets the sky." },
  // Portraits
  { id: 10, title: "FESTIVAL FRAMES", category: "Portraits", price: 95, size: '16"×20"', src: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&q=80", desc: "Candid moments between sets. Real people, real energy." },
  { id: 11, title: "GOLDEN HOUR PORTRAIT", category: "Portraits", price: 110, size: '16"×20"', src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600&q=80", desc: "Natural light doing all the heavy lifting. Shot during the last 20 minutes of sun." },
  { id: 12, title: "CITY KID", category: "Portraits", price: 95, size: '12"×16"', src: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=600&q=80", desc: "Street portrait in the wild. No studio, no setup — just the moment." },
];

const CATEGORIES = ["All", "Street", "Concerts", "Landscapes", "Portraits"];

/* ---- Color tokens: WSG luxury + warm + teal accent from their photos ---- */
const C = {
  bg: "#0F0D0A",
  bgCard: "#181410",
  bgElevated: "#1C1812",
  cream: "#F2E6D0",
  gold: "#D4A843",
  goldMuted: "rgba(212,168,67,0.45)",
  goldFaint: "rgba(212,168,67,0.15)",
  goldSubtle: "rgba(212,168,67,0.08)",
  teal: "#3AAFA9",
  tealGlow: "rgba(58,175,169,0.15)",
  tealMuted: "rgba(58,175,169,0.5)",
  wine: "#7A2E38",
  wineDark: "#5A1F28",
  wineGlow: "rgba(122,46,56,0.25)",
  textBody: "rgba(220,195,155,0.65)",
  textMuted: "rgba(220,195,155,0.35)",
};

function GoldFlourish({ width = 120, style = {} }) {
  return (
    <svg width={width} height={width * 0.18} viewBox="0 0 120 22" fill="none" style={style}>
      <path d="M60 11C45 11 42 2 30 2C18 2 15 11 0 11" stroke="url(#gfw2)" strokeWidth="0.7" fill="none"/>
      <path d="M60 11C75 11 78 2 90 2C102 2 105 11 120 11" stroke="url(#gfw2)" strokeWidth="0.7" fill="none"/>
      <path d="M60 11C45 11 42 20 30 20C18 20 15 11 0 11" stroke="url(#gfw2)" strokeWidth="0.7" fill="none"/>
      <path d="M60 11C75 11 78 20 90 20C102 20 105 11 120 11" stroke="url(#gfw2)" strokeWidth="0.7" fill="none"/>
      <circle cx="60" cy="11" r="2" fill="url(#gfw2)"/>
      <circle cx="0" cy="11" r="1.2" fill="url(#gfw2)"/>
      <circle cx="120" cy="11" r="1.2" fill="url(#gfw2)"/>
      <defs>
        <linearGradient id="gfw2" x1="0" y1="0" x2="120" y2="0">
          <stop offset="0%" stopColor="#8B7028"/>
          <stop offset="50%" stopColor="#D4A843"/>
          <stop offset="100%" stopColor="#8B7028"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

function CartIcon({ count, onClick }) {
  return (
    <div onClick={onClick} style={{ position: "relative", cursor: "pointer" }}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={C.gold} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
      </svg>
      {count > 0 && (
        <span style={{
          position: "absolute", top: -7, right: -9,
          background: C.teal, color: "#0F0D0A", fontSize: 10,
          fontWeight: 800, width: 17, height: 17, borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "'Cormorant Garamond', serif",
        }}>{count}</span>
      )}
    </div>
  );
}

function PhotoCard({ photo, onAdd, inCart, onClick }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        cursor: "pointer", position: "relative",
        background: C.bgCard,
        border: `1px solid ${C.goldSubtle}`,
        borderRadius: 4,
        transition: "all 0.5s cubic-bezier(.25,.46,.45,.94)",
        transform: hovered ? "translateY(-5px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 24px 50px rgba(0,0,0,0.5), 0 0 30px ${C.tealGlow}`
          : "0 4px 20px rgba(0,0,0,0.2)",
      }}
    >
      <div style={{ overflow: "hidden", aspectRatio: "4/3", position: "relative", borderRadius: "4px 4px 0 0" }}>
        <img src={photo.src} alt={photo.title} style={{
          width: "100%", height: "100%", objectFit: "cover", display: "block",
          transition: "transform 0.7s cubic-bezier(.25,.46,.45,.94)",
          transform: hovered ? "scale(1.05)" : "scale(1)",
        }}/>
        <div style={{
          position: "absolute", inset: 0,
          background: `linear-gradient(to top, ${C.bgCard} 0%, rgba(24,20,16,0.15) 35%, transparent 100%)`,
        }}/>
        <div style={{
          position: "absolute", top: 12, right: 12,
          background: "rgba(15,13,10,0.7)", backdropFilter: "blur(8px)",
          padding: "4px 12px", borderRadius: 3,
          border: `1px solid ${C.goldSubtle}`,
        }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 10, color: C.teal, letterSpacing: 2, textTransform: "uppercase", fontWeight: 600 }}>{photo.category}</span>
        </div>
        <div style={{ position: "absolute", bottom: 14, left: 16, right: 16 }}>
          <h3 style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: 19, fontWeight: 700,
            color: C.cream, margin: 0, letterSpacing: 2, lineHeight: 1.2,
          }}>{photo.title}</h3>
        </div>
      </div>
      <div style={{ padding: "16px 16px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <span style={{ fontFamily: "'EB Garamond', serif", fontSize: 12, color: C.textMuted, letterSpacing: 1 }}>{photo.size} — Limited Ed.</span>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: C.gold, fontWeight: 700 }}>${photo.price}</span>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onAdd(photo); }}
          style={{
            width: "100%", padding: "11px 0", borderRadius: 3,
            background: inCart ? "transparent" : `linear-gradient(135deg, ${C.wine} 0%, ${C.wineDark} 100%)`,
            border: inCart ? `1px solid ${C.tealMuted}` : `1px solid rgba(212,168,67,0.12)`,
            color: inCart ? C.teal : C.cream, cursor: "pointer",
            fontFamily: "'Cormorant Garamond', serif", fontSize: 12,
            fontWeight: 700, letterSpacing: 3, textTransform: "uppercase",
            transition: "all 0.3s ease",
          }}
        >{inCart ? "✦ ADDED" : "ADD TO CART"}</button>
      </div>
    </div>
  );
}

function Lightbox({ photo, onClose, onAdd, inCart }) {
  useEffect(() => {
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(15,13,10,0.94)", backdropFilter: "blur(16px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, animation: "fadeIn 0.3s ease"
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        maxWidth: 900, width: "100%", display: "flex",
        background: C.bgElevated, border: `1px solid ${C.goldFaint}`,
        overflow: "hidden", borderRadius: 5,
        boxShadow: `0 40px 100px rgba(0,0,0,0.6), 0 0 60px ${C.tealGlow}`,
        flexDirection: window.innerWidth < 700 ? "column" : "row"
      }}>
        <div style={{ width: window.innerWidth < 700 ? "100%" : "56%", position: "relative" }}>
          <img src={photo.src} alt={photo.title} style={{ width: "100%", height: "100%", minHeight: 280, objectFit: "cover" }}/>
        </div>
        <div style={{ flex: 1, padding: "36px 30px", display: "flex", flexDirection: "column", justifyContent: "center", position: "relative" }}>
          <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "none", border: "none", color: C.textMuted, cursor: "pointer", fontSize: 18 }}>✕</button>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 11, color: C.teal, letterSpacing: 4, textTransform: "uppercase", margin: "0 0 10px", fontWeight: 700 }}>{photo.category}</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: C.cream, margin: "0 0 6px", fontWeight: 700, letterSpacing: 2, lineHeight: 1.2 }}>{photo.title}</h2>
          <GoldFlourish width={70} style={{ margin: "10px 0 14px", opacity: 0.6 }}/>
          <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 14, color: C.textBody, lineHeight: 1.8, margin: "0 0 22px" }}>{photo.desc}</p>
          <div style={{ display: "flex", gap: 20, marginBottom: 24, fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: C.textMuted, letterSpacing: 1 }}>
            <span>Size: <strong style={{ color: C.gold }}>{photo.size}</strong></span>
            <span>Price: <strong style={{ color: C.gold }}>${photo.price}</strong></span>
          </div>
          <button onClick={() => onAdd(photo)} style={{
            padding: "13px 0", width: "100%", borderRadius: 3,
            background: inCart ? "transparent" : `linear-gradient(135deg, ${C.wine} 0%, ${C.wineDark} 100%)`,
            border: `1px solid ${inCart ? C.tealMuted : C.goldFaint}`,
            color: inCart ? C.teal : C.cream, cursor: "pointer",
            fontFamily: "'Cormorant Garamond', serif", fontSize: 12,
            fontWeight: 700, letterSpacing: 3, textTransform: "uppercase",
          }}>{inCart ? "✦ ADDED TO CART" : "ADD TO CART"}</button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({ cart, onClose, onRemove, onCheckout }) {
  const total = cart.reduce((s, p) => s + p.price, 0);
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, zIndex: 1100,
      background: "rgba(15,13,10,0.8)", backdropFilter: "blur(8px)",
      animation: "fadeIn 0.2s ease"
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        position: "absolute", right: 0, top: 0, bottom: 0, width: "min(420px, 92vw)",
        background: C.bgElevated, borderLeft: `1px solid ${C.goldSubtle}`,
        display: "flex", flexDirection: "column", animation: "slideIn 0.35s ease",
      }}>
        <div style={{ padding: "28px 24px 22px", borderBottom: `1px solid ${C.goldSubtle}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", color: C.cream, margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: 3 }}>YOUR CART</h3>
            <div style={{ width: 30, height: 2, background: C.teal, marginTop: 6, borderRadius: 1 }}/>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer", fontSize: 18 }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "10px 24px" }}>
          {cart.length === 0 ? (
            <p style={{ fontFamily: "'EB Garamond', serif", color: C.textMuted, textAlign: "center", marginTop: 70, fontSize: 15 }}>Nothing here yet — go find something you love.</p>
          ) : cart.map((item, i) => (
            <div key={item.id} style={{
              display: "flex", gap: 14, padding: "16px 0",
              borderBottom: i < cart.length - 1 ? `1px solid ${C.goldSubtle}` : "none",
              alignItems: "center"
            }}>
              <img src={item.src} alt={item.title} style={{ width: 54, height: 54, objectFit: "cover", borderRadius: 3, border: `1px solid ${C.goldSubtle}` }}/>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", color: C.cream, margin: 0, fontSize: 13, letterSpacing: 1.5, fontWeight: 600 }}>{item.title}</p>
                <p style={{ fontFamily: "'EB Garamond', serif", color: C.textMuted, margin: "2px 0 0", fontSize: 12 }}>{item.size}</p>
              </div>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", color: C.gold, fontWeight: 700, fontSize: 15 }}>${item.price}</span>
              <button onClick={() => onRemove(item.id)} style={{ background: "none", border: "none", color: C.textMuted, cursor: "pointer", fontSize: 15 }}>✕</button>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px 28px", borderTop: `1px solid ${C.goldSubtle}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", color: C.textMuted, fontSize: 13, letterSpacing: 2, textTransform: "uppercase" }}>Total</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", color: C.gold, fontSize: 22, fontWeight: 700 }}>${total}</span>
            </div>
            <button onClick={onCheckout} style={{
              width: "100%", padding: "14px 0", borderRadius: 3,
              background: `linear-gradient(135deg, ${C.wine} 0%, ${C.wineDark} 100%)`,
              border: `1px solid ${C.goldFaint}`,
              color: C.cream, cursor: "pointer",
              fontFamily: "'Cormorant Garamond', serif", fontSize: 13,
              fontWeight: 700, letterSpacing: 3, textTransform: "uppercase",
            }}>CHECKOUT</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [checkoutDone, setCheckoutDone] = useState(false);
  const galleryRef = useRef(null);
  const aboutRef = useRef(null);
  const contactRef = useRef(null);

  const filtered = activeCategory === "All" ? PHOTOS : PHOTOS.filter(p => p.category === activeCategory);
  const addToCart = (photo) => { if (!cart.find(p => p.id === photo.id)) setCart([...cart, photo]); };
  const removeFromCart = (id) => setCart(cart.filter(p => p.id !== id));
  const scrollTo = (s) => {
    const r = { gallery: galleryRef, about: aboutRef, contact: contactRef };
    if (r[s]?.current) r[s].current.scrollIntoView({ behavior: "smooth" });
    if (s === "home") window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.cream, overflowX: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideIn { from { transform: translateX(100%) } to { transform: translateX(0) } }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(28px) } to { opacity: 1; transform: translateY(0) } }
        @keyframes heroReveal { from { opacity: 0; transform: scale(1.06) } to { opacity: 1; transform: scale(1) } }
        @keyframes goldShimmer { 0% { background-position: -200% center } 100% { background-position: 200% center } }
        @keyframes tealPulse { 0%,100% { opacity:0.5 } 50% { opacity:1 } }
        ::selection { background: ${C.teal}; color: ${C.bg}; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: ${C.bg}; }
        ::-webkit-scrollbar-thumb { background: rgba(58,175,169,0.2); border-radius: 4px; }
        html { scroll-behavior: smooth; }
        body { background: ${C.bg}; }
      `}</style>

      {/* Warm ambient glow */}
      <div style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", width: "140vw", height: "45vh", pointerEvents: "none", zIndex: 0,
        background: `radial-gradient(ellipse at 50% 0%, rgba(58,175,169,0.03) 0%, transparent 60%), radial-gradient(ellipse at 50% 0%, rgba(122,46,56,0.04) 0%, transparent 50%)`
      }}/>

      {/* NAV */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 900,
        padding: "16px 40px", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: `linear-gradient(180deg, rgba(15,13,10,0.97) 0%, rgba(15,13,10,0.7) 70%, transparent 100%)`,
        backdropFilter: "blur(12px)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: `linear-gradient(135deg, ${C.teal}, ${C.gold})`, animation: "tealPulse 3s ease-in-out infinite" }}/>
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: 19, fontWeight: 700,
            color: C.cream, cursor: "pointer", letterSpacing: 5, textTransform: "uppercase"
          }} onClick={() => scrollTo("home")}>
            COOPSHOOTS
          </h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          <div style={{ display: window.innerWidth < 640 ? "none" : "flex", gap: 24 }}>
            {["Gallery", "About", "Contact"].map(s => (
              <button key={s} onClick={() => scrollTo(s.toLowerCase())} style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'Cormorant Garamond', serif", fontSize: 12, fontWeight: 600,
                letterSpacing: 3, textTransform: "uppercase",
                color: C.textBody, transition: "color 0.3s",
              }}
                onMouseEnter={e => e.target.style.color = C.teal}
                onMouseLeave={e => e.target.style.color = C.textBody}
              >{s}</button>
            ))}
          </div>
          <a href="https://instagram.com/coopshoots" target="_blank" rel="noopener noreferrer" style={{ color: C.textBody, transition: "color 0.3s", display: "flex" }}
            onMouseEnter={e => e.currentTarget.style.color = C.teal}
            onMouseLeave={e => e.currentTarget.style.color = C.textBody}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
          </a>
          <CartIcon count={cart.length} onClick={() => setCartOpen(true)} />
        </div>
      </nav>

      {/* HERO */}
      <section style={{ height: "100vh", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{
          position: "absolute", inset: 0,
          backgroundImage: "url(https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1400&q=80)",
          backgroundSize: "cover", backgroundPosition: "center 30%",
          filter: "brightness(0.3) saturate(0.6) contrast(1.15)",
          animation: "heroReveal 1.8s ease-out"
        }}/>
        <div style={{ position: "absolute", inset: 0,
          background: `radial-gradient(ellipse at 50% 60%, transparent 25%, rgba(15,13,10,0.7) 100%), radial-gradient(ellipse at 50% 90%, rgba(58,175,169,0.06) 0%, transparent 50%)`
        }}/>
        {/* Corner frames */}
        {[{top:20,left:20},{top:20,right:20,transform:"scaleX(-1)"},{bottom:20,left:20,transform:"scaleY(-1)"},{bottom:20,right:20,transform:"scale(-1)"}].map((pos,i) => (
          <div key={i} style={{ position:"absolute", ...pos, width: 50, height: 50, pointerEvents: "none" }}>
            <svg width="50" height="50" viewBox="0 0 50 50" fill="none">
              <path d="M0 0 L40 0" stroke={C.goldSubtle} strokeWidth="0.5"/>
              <path d="M0 0 L0 40" stroke={C.goldSubtle} strokeWidth="0.5"/>
              <circle cx="2" cy="2" r="1.5" fill={C.goldFaint}/>
            </svg>
          </div>
        ))}
        <div style={{ position: "relative", textAlign: "center", padding: "0 28px", animation: "fadeUp 1.2s ease 0.3s both", zIndex: 1 }}>
          <GoldFlourish width={100} style={{ margin: "0 auto 22px", opacity: 0.5 }}/>
          <p style={{
            fontFamily: "'EB Garamond', serif", fontSize: 13, letterSpacing: 4,
            textTransform: "uppercase", color: C.teal, marginBottom: 18, fontWeight: 500
          }}>Streets · Stages · Shorelines</p>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 7vw, 70px)",
            fontWeight: 300, lineHeight: 1.1, marginBottom: 6, color: C.cream, letterSpacing: 3,
          }}>
            Every Frame
          </h2>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px, 7vw, 70px)",
            fontWeight: 700, lineHeight: 1.1, marginBottom: 26,
            background: `linear-gradient(135deg, ${C.gold} 0%, ${C.cream} 35%, ${C.gold} 65%, #8B7028 100%)`,
            backgroundSize: "200% auto",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
            animation: "goldShimmer 5s linear infinite",
            letterSpacing: 3, fontStyle: "italic",
          }}>
            Tells a Story
          </h2>
          <p style={{
            fontFamily: "'EB Garamond', serif", fontSize: 16, color: C.textBody,
            maxWidth: 460, margin: "0 auto 40px", lineHeight: 1.9,
          }}>
            Concert energy, California coastlines, city streets after dark — captured in limited edition prints you can bring home.
          </p>
          <button onClick={() => scrollTo("gallery")} style={{
            padding: "15px 44px", borderRadius: 3,
            background: `linear-gradient(135deg, ${C.wine} 0%, ${C.wineDark} 100%)`,
            border: `1px solid ${C.goldFaint}`,
            color: C.cream, cursor: "pointer",
            fontFamily: "'Cormorant Garamond', serif", fontSize: 12,
            fontWeight: 700, letterSpacing: 4, textTransform: "uppercase",
            transition: "all 0.4s ease",
            boxShadow: `0 6px 30px ${C.wineGlow}`
          }}
            onMouseEnter={e => e.target.style.boxShadow = `0 10px 45px ${C.wineGlow}, 0 0 20px ${C.tealGlow}`}
            onMouseLeave={e => e.target.style.boxShadow = `0 6px 30px ${C.wineGlow}`}
          >
            Shop Prints
          </button>
          <GoldFlourish width={100} style={{ margin: "32px auto 0", opacity: 0.5 }}/>
        </div>
        <div style={{ position: "absolute", bottom: 44, left: "50%", transform: "translateX(-50%)", animation: "fadeUp 1s ease 1.2s both" }}>
          <div style={{ width: 1, height: 50, background: `linear-gradient(to bottom, ${C.goldMuted}, transparent)`, margin: "0 auto 8px" }}/>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 10, letterSpacing: 5, color: C.textMuted, textTransform: "uppercase" }}>Scroll</p>
        </div>
      </section>

      {/* DIVIDER */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <div style={{ height: 1, background: `linear-gradient(to right, transparent, ${C.goldFaint}, transparent)` }}/>
      </div>

      {/* GALLERY */}
      <section ref={galleryRef} style={{ padding: "90px 40px 80px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 11, letterSpacing: 5, color: C.teal, textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>✦ Print Shop ✦</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(26px, 4vw, 42px)", fontWeight: 300, letterSpacing: 4, marginBottom: 8, color: C.cream }}>THE COLLECTION</h2>
          <GoldFlourish width={80} style={{ margin: "12px auto", opacity: 0.5 }}/>
          <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 15, color: C.textMuted, maxWidth: 500, margin: "12px auto 0", lineHeight: 1.8 }}>
            Limited runs, archival paper, hand-signed. Pick something that hits different.
          </p>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: 6, marginBottom: 44, flexWrap: "wrap" }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: "9px 22px", cursor: "pointer", borderRadius: 3,
              fontFamily: "'Cormorant Garamond', serif", fontSize: 11, fontWeight: 700,
              letterSpacing: 3, textTransform: "uppercase",
              transition: "all 0.35s ease",
              background: activeCategory === cat ? `linear-gradient(135deg, ${C.wine} 0%, ${C.wineDark} 100%)` : "transparent",
              color: activeCategory === cat ? C.cream : C.textMuted,
              border: activeCategory === cat ? `1px solid ${C.goldFaint}` : `1px solid ${C.goldSubtle}`,
            }}>{cat}</button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
          {filtered.map((photo, i) => (
            <div key={photo.id} style={{ animation: `fadeUp 0.5s ease ${i * 0.06}s both` }}>
              <PhotoCard photo={photo} onAdd={addToCart} inCart={!!cart.find(p => p.id === photo.id)} onClick={() => setLightboxPhoto(photo)} />
            </div>
          ))}
        </div>
      </section>

      {/* DIVIDER */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <div style={{ height: 1, background: `linear-gradient(to right, transparent, ${C.goldFaint}, transparent)` }}/>
      </div>

      {/* ABOUT */}
      <section ref={aboutRef} style={{
        padding: "90px 40px", maxWidth: 960, margin: "0 auto",
        display: "flex", gap: 50, alignItems: "center",
        flexDirection: window.innerWidth < 700 ? "column" : "row"
      }}>
        <div style={{ flex: "0 0 260px", position: "relative" }}>
          <div style={{ position: "absolute", inset: -8, border: `1px solid ${C.goldSubtle}`, borderRadius: 4 }}/>
          <img src="https://images.unsplash.com/photo-1552642986-ccb41e7059e7?w=500&q=80" alt="Photographer with camera"
            style={{ width: "100%", height: 360, objectFit: "cover", borderRadius: 3 }}/>
          <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, height: "25%", background: `linear-gradient(to top, ${C.bg} 0%, transparent 100%)`, borderRadius: 3 }}/>
        </div>
        <div>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 11, letterSpacing: 5, color: C.teal, textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>✦ About ✦</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 300, letterSpacing: 3, marginBottom: 8, color: C.cream }}>THE PHOTOGRAPHER</h2>
          <GoldFlourish width={65} style={{ margin: "10px 0 18px", opacity: 0.5 }}/>
          <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 15, color: C.textBody, lineHeight: 2, marginBottom: 14 }}>
            I'm Coop — a photographer based in California shooting everything from festival main stages and city streets to coastline sunsets. My work is about chasing energy wherever it lives, whether that's a crowd of thousands losing their minds to bass music or the quiet moment where fog rolls through the Golden Gate.
          </p>
          <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 15, color: C.textBody, lineHeight: 2 }}>
            Every print is a moment I lived firsthand. When you put one on your wall, you're bringing that energy into your space. That's what this is all about.
          </p>
          <a href="https://instagram.com/coopshoots" target="_blank" rel="noopener noreferrer" style={{
            display: "inline-flex", alignItems: "center", gap: 8, marginTop: 20,
            fontFamily: "'Cormorant Garamond', serif", fontSize: 12, fontWeight: 600,
            letterSpacing: 3, textTransform: "uppercase", color: C.teal,
            textDecoration: "none", borderBottom: `1px solid ${C.tealGlow}`,
            paddingBottom: 2,
          }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            Follow @coopshoots
          </a>
        </div>
      </section>

      {/* DIVIDER */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        <div style={{ height: 1, background: `linear-gradient(to right, transparent, ${C.goldFaint}, transparent)` }}/>
      </div>

      {/* CONTACT */}
      <section ref={contactRef} style={{ padding: "90px 40px", maxWidth: 520, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 11, letterSpacing: 5, color: C.teal, textTransform: "uppercase", marginBottom: 12, fontWeight: 600 }}>✦ Say Hello ✦</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 300, letterSpacing: 3, marginBottom: 8, color: C.cream }}>LET'S CONNECT</h2>
        <GoldFlourish width={80} style={{ margin: "12px auto 18px", opacity: 0.5 }}/>
        <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 15, color: C.textMuted, lineHeight: 1.8, marginBottom: 34 }}>
          Looking for event coverage, prints, collabs, or just want to talk photography? Hit me up.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {[{ ph: "Your name", t: "text" }, { ph: "your@email.com", t: "email" }].map(f => (
            <input key={f.ph} type={f.t} placeholder={f.ph} style={{
              padding: "14px 16px", background: "rgba(58,175,169,0.03)",
              border: `1px solid ${C.goldSubtle}`, borderRadius: 3,
              color: C.cream, fontSize: 14, fontFamily: "'EB Garamond', serif", outline: "none",
              transition: "border-color 0.3s, background 0.3s",
            }}
              onFocus={e => { e.target.style.borderColor = C.tealMuted; e.target.style.background = "rgba(58,175,169,0.05)"; }}
              onBlur={e => { e.target.style.borderColor = C.goldSubtle; e.target.style.background = "rgba(58,175,169,0.03)"; }}
            />
          ))}
          <textarea placeholder="What's on your mind?" rows={4} style={{
            padding: "14px 16px", background: "rgba(58,175,169,0.03)",
            border: `1px solid ${C.goldSubtle}`, borderRadius: 3,
            color: C.cream, fontSize: 14, fontFamily: "'EB Garamond', serif", outline: "none", resize: "vertical",
            transition: "border-color 0.3s, background 0.3s",
          }}
            onFocus={e => { e.target.style.borderColor = C.tealMuted; e.target.style.background = "rgba(58,175,169,0.05)"; }}
            onBlur={e => { e.target.style.borderColor = C.goldSubtle; e.target.style.background = "rgba(58,175,169,0.03)"; }}
          />
          <button style={{
            padding: "14px 0", borderRadius: 3,
            background: `linear-gradient(135deg, ${C.wine} 0%, ${C.wineDark} 100%)`,
            border: `1px solid ${C.goldFaint}`,
            color: C.cream, cursor: "pointer",
            fontFamily: "'Cormorant Garamond', serif", fontSize: 12,
            fontWeight: 700, letterSpacing: 4, textTransform: "uppercase",
          }}>Send Message</button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: "32px 40px", borderTop: `1px solid ${C.goldSubtle}`,
        display: "flex", justifyContent: "space-between", alignItems: "center",
        flexWrap: "wrap", gap: 14, maxWidth: 1200, margin: "0 auto"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 6, height: 6, borderRadius: "50%", background: `linear-gradient(135deg, ${C.teal}, ${C.gold})` }}/>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 13, color: C.cream, letterSpacing: 4 }}>COOPSHOOTS</p>
        </div>
        <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 12, color: C.textMuted }}>
          © 2026 — All rights reserved
        </p>
      </footer>

      {lightboxPhoto && <Lightbox photo={lightboxPhoto} onClose={() => setLightboxPhoto(null)} onAdd={addToCart} inCart={!!cart.find(p => p.id === lightboxPhoto.id)} />}
      {cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onRemove={removeFromCart} onCheckout={() => { setCheckoutDone(true); setCart([]); setCartOpen(false); }} />}

      {checkoutDone && (
        <div onClick={() => setCheckoutDone(false)} style={{
          position: "fixed", inset: 0, zIndex: 1200,
          background: "rgba(15,13,10,0.94)", backdropFilter: "blur(16px)",
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "fadeIn 0.3s ease"
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background: C.bgElevated, border: `1px solid ${C.goldFaint}`,
            padding: "52px 40px", textAlign: "center", maxWidth: 380, borderRadius: 5,
            boxShadow: `0 40px 80px rgba(0,0,0,0.5), 0 0 50px ${C.tealGlow}`
          }}>
            <GoldFlourish width={70} style={{ margin: "0 auto 18px", opacity: 0.6 }}/>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 300, letterSpacing: 3, marginBottom: 10, color: C.cream }}>THANK YOU</h3>
            <div style={{ width: 30, height: 2, background: C.teal, margin: "0 auto 16px", borderRadius: 1 }}/>
            <p style={{ fontFamily: "'EB Garamond', serif", fontSize: 15, color: C.textBody, lineHeight: 1.8, marginBottom: 26 }}>
              Your prints are on the way. You'll get a confirmation email with tracking details shortly.
            </p>
            <button onClick={() => setCheckoutDone(false)} style={{
              padding: "13px 36px", borderRadius: 3,
              background: `linear-gradient(135deg, ${C.wine} 0%, ${C.wineDark} 100%)`,
              border: `1px solid ${C.goldFaint}`,
              color: C.cream, cursor: "pointer",
              fontFamily: "'Cormorant Garamond', serif", fontSize: 12,
              fontWeight: 700, letterSpacing: 4, textTransform: "uppercase",
            }}>Keep Browsing</button>
          </div>
        </div>
      )}
    </div>
  );
}
