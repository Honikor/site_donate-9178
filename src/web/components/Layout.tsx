import { useState } from "react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { href: "/", label: "Главная", icon: "/img/head-link-1.png" },
  { href: "/faq", label: "Донат", icon: "/img/head-link-2.png" },
  { href: "/info", label: "Возможности", icon: "/img/head-link-3.png" },
  { href: "/contact", label: "Контакты", icon: "/img/head-link-4.png" },
  { href: "/rules", label: "Правила", icon: "/img/head-link-5.png" },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  return (
    <div className="body-site" style={{ background: "#ececf9", minHeight: "100vh", fontFamily: "Montserrat, sans-serif" }}>
      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="hamburger-overlay"
          style={{
            position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
            background: "rgba(0,0,0,0.7)", zIndex: 10,
          }}
          onClick={() => setMenuOpen(false)}
        >
          <div
            style={{
              position: "absolute", right: 0, top: 0, width: 260, height: "100%",
              background: "#1a1a1a", display: "flex", flexDirection: "column", padding: "20px",
            }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ color: "#ffb800", fontWeight: 800, fontSize: 18, marginBottom: 20 }}>Меню Сайта</div>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <a
                  style={{
                    color: "white", textDecoration: "none", padding: "12px 0",
                    borderBottom: "1px solid #333", fontSize: 16, fontWeight: 600,
                    display: "block",
                  }}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Header */}
      <header style={{ background: "#1a1a1c", position: "sticky", top: 0, zIndex: 5 }}>
        <div style={{ maxWidth: 1349, margin: "0 auto", display: "flex", alignItems: "center", padding: "0 20px", height: 72 }}>
          {/* Logo */}
          <Link href="/">
            <a style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{
                background: "#ffb800", color: "#000", fontWeight: 900,
                fontSize: 22, padding: "10px 22px", letterSpacing: 1,
              }}>
                SandPex
              </div>
              <div style={{ color: "#aaa", fontSize: 13, fontWeight: 600 }}>
                <span style={{ color: "#4caf50", marginRight: 4 }}>●</span>
                Онлайн: 4951
              </div>
            </a>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", marginLeft: 40, gap: 8, flex: 1 }} className="desktop-nav">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href}>
                <a style={{
                  color: location === link.href ? "#ffb800" : "white",
                  textDecoration: "none",
                  padding: "8px 14px",
                  fontSize: 14,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  borderBottom: location === link.href ? "2px solid #ffb800" : "2px solid transparent",
                  transition: "color 0.2s, border-color 0.2s",
                  textTransform: "uppercase",
                  letterSpacing: 0.5,
                }}>
                  {link.label}
                </a>
              </Link>
            ))}
          </nav>

          {/* Console button */}
          <div style={{
            display: "flex", alignItems: "center", gap: 10, marginLeft: "auto",
            background: "#2a2a2e", padding: "10px 18px", cursor: "pointer",
          }}
            className="desktop-console"
          >
            <img src="/img/head-console.png" alt="" style={{ width: 20, height: 20, objectFit: "contain" }} />
            <span style={{ color: "white", fontWeight: 700, fontSize: 13, textTransform: "uppercase" }}>Консоль</span>
          </div>

          {/* Hamburger */}
          <button
            className="hamburger-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none", background: "none", border: "none",
              cursor: "pointer", padding: 8, marginLeft: "auto",
            }}
          >
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect y="4" width="28" height="3" rx="1.5" fill="white" />
              <rect y="12.5" width="28" height="3" rx="1.5" fill="white" />
              <rect y="21" width="28" height="3" rx="1.5" fill="white" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main content */}
      <main>{children}</main>

      {/* Footer */}
      <footer style={{ background: "#171718", marginTop: 84, minHeight: 119, display: "flex", justifyContent: "center" }}>
        <div style={{ maxWidth: 1349, width: "100%", display: "flex", alignItems: "flex-start", padding: "0 20px", flexWrap: "wrap", gap: 20 }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div style={{ background: "#ffb800", color: "#000", fontWeight: 900, fontSize: 24, padding: "10px 22px", margin: "20px 0" }}>
              SandPex
            </div>
            <div style={{ color: "white", marginLeft: 20, fontSize: 16, fontWeight: 700 }}>SANDPEX.RU — 2020</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 30, marginLeft: 40, flexWrap: "wrap" }}>
            <img src="/img/footer-link-1.png" alt="" style={{ height: 25, objectFit: "contain" }} />
            <img src="/img/footer-link-2.png" alt="" style={{ height: 28, objectFit: "contain" }} />
            <img src="/img/footer-link-3.png" alt="" style={{ height: 28, objectFit: "contain" }} />
            <img src="/img/footer-link-4.png" alt="" style={{ height: 35, objectFit: "contain" }} />
            <img src="/img/footer-link-5.png" alt="" style={{ height: 35, objectFit: "contain" }} />
          </div>
          <div style={{ marginTop: 34, marginLeft: "auto" }}>
            <a href="https://vk.com/sandpex" target="_blank" rel="noreferrer">
              <img src="/img/footer-link-6.png" alt="VK" style={{ width: 34, height: 24, objectFit: "contain" }} />
            </a>
          </div>
        </div>
      </footer>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .desktop-console { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
