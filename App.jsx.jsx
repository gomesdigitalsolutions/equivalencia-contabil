import { useState, useEffect, useRef } from "react";

/* ─── CONSTANTS ─── */
const WPP = "5596984076580";
const WPP_URL = `https://wa.me/${WPP}?text=Olá!%20Vim%20pelo%20site%20e%20gostaria%20de%20um%20diagnóstico%20gratuito.`;
const GOLD = "#c9a84c";
const GOLD_L = "#e8c97a";
const NAVY = "#0a1628";
const NAVY2 = "#0f1f3d";
const NAVY3 = "#142240";

/* ─── ICONS (inline SVGs) ─── */
const Icon = ({ name, size = 20, color = "currentColor" }) => {
  const icons = {
    building: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h2M9 13h2M13 9h2M13 13h2M9 17h6"/></svg>,
    file: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>,
    refresh: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></svg>,
    book: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/></svg>,
    calculator: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="8" y2="10"/><line x1="12" y1="10" x2="12" y2="10"/><line x1="16" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="8" y2="14"/><line x1="12" y1="14" x2="12" y2="14"/><line x1="16" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="12" y2="18"/><line x1="16" y1="18" x2="16" y2="18"/></svg>,
    landmark: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>,
    scale: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><line x1="12" y1="3" x2="12" y2="21"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M3 6l3 9a3 3 0 006 0L15 6"/><path d="M9 6l3 9a3 3 0 006 0L21 6"/></svg>,
    trending: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
    briefcase: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg>,
    shield: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    award: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/></svg>,
    users: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
    globe: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
    zap: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    message: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
    target: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
    handshake: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M20.42 4.58a5.4 5.4 0 00-7.65 0l-.77.78-.77-.78a5.4 5.4 0 00-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"/></svg>,
    check: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>,
    menu: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
    x: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    arrowright: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
    play: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none"><polygon points="5 3 19 12 5 21 5 3"/></svg>,
    chart: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
    star: <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
    phone: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.18 1.18 2 2 0 012 .02h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
    mail: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    mappin: <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
  };
  return icons[name] || null;
};

/* ─── STYLES ─── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { background: ${NAVY}; font-family: 'DM Sans', sans-serif; }

  :root {
    --gold: ${GOLD};
    --gold-l: ${GOLD_L};
    --navy: ${NAVY};
    --navy2: ${NAVY2};
    --navy3: ${NAVY3};
  }

  .font-display { font-family: 'Cormorant Garamond', serif; }

  /* Scroll reveal */
  .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; }
  .reveal.left { transform: translateX(-28px); }
  .reveal.right { transform: translateX(28px); }
  .reveal.visible { opacity: 1 !important; transform: none !important; }
  .delay-1 { transition-delay: 0.1s; }
  .delay-2 { transition-delay: 0.2s; }
  .delay-3 { transition-delay: 0.3s; }
  .delay-4 { transition-delay: 0.4s; }
  .delay-5 { transition-delay: 0.5s; }
  .delay-6 { transition-delay: 0.6s; }

  /* Gold underline */
  .gold-line::after {
    content: '';
    display: block;
    width: 48px; height: 3px;
    background: var(--gold);
    margin-top: 14px;
    border-radius: 2px;
  }
  .gold-line-center::after { margin-left: auto; margin-right: auto; }

  /* Card hover */
  .card-hover {
    transition: transform 0.25s, border-color 0.25s, box-shadow 0.25s;
  }
  .card-hover:hover {
    transform: translateY(-5px);
    border-color: var(--gold) !important;
    box-shadow: 0 16px 48px rgba(201,168,76,0.12);
  }

  /* Nav links */
  .nav-link {
    position: relative;
    transition: color 0.2s;
    text-decoration: none;
  }
  .nav-link::after {
    content: '';
    position: absolute; bottom: -4px; left: 0;
    width: 0; height: 2px;
    background: var(--gold);
    transition: width 0.3s;
  }
  .nav-link:hover::after { width: 100%; }
  .nav-link:hover { color: var(--gold) !important; }

  /* Buttons */
  .btn-gold {
    background: var(--gold);
    color: #0a1628;
    border: none;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s, transform 0.15s;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .btn-gold:hover { background: var(--gold-l); transform: translateY(-1px); }

  .btn-outline {
    background: transparent;
    border: 1.5px solid var(--gold);
    color: var(--gold);
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s, color 0.2s;
    display: inline-flex; align-items: center; justify-content: center;
  }
  .btn-outline:hover { background: rgba(201,168,76,0.1); }

  /* WhatsApp float */
  .wpp-float {
    position: fixed; bottom: 28px; right: 28px; z-index: 9999;
    width: 58px; height: 58px; border-radius: 50%;
    background: #25D366;
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 4px 20px rgba(37,211,102,0.45);
    transition: transform 0.2s, box-shadow 0.2s;
    cursor: pointer; text-decoration: none;
  }
  .wpp-float:hover { transform: scale(1.08); box-shadow: 0 6px 28px rgba(37,211,102,0.6); }

  /* Plan featured */
  .plan-featured {
    background: linear-gradient(180deg, rgba(201,168,76,0.1) 0%, var(--navy2) 100%) !important;
    border-color: var(--gold) !important;
  }

  /* Steps line */
  .steps-wrap { position: relative; }
  @media (min-width: 769px) {
    .steps-wrap::before {
      content: '';
      position: absolute; top: 32px; left: calc(12.5% + 28px); right: calc(12.5% + 28px);
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(201,168,76,0.35), transparent);
    }
  }

  /* Form */
  .form-input {
    width: 100%; background: var(--navy3);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 8px; padding: 13px 16px;
    color: #e8edf5;
    font-family: 'DM Sans', sans-serif; font-size: 0.92rem;
    outline: none;
    transition: border-color 0.2s;
  }
  .form-input:focus { border-color: var(--gold); }
  .form-input::placeholder { color: #4a5a75; }
  .form-input option { background: var(--navy3); }

  /* Gradient text */
  .text-gradient {
    background: linear-gradient(135deg, var(--gold), var(--gold-l));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  /* Blink dot */
  @keyframes blink {
    0%,100% { opacity:1; } 50% { opacity:0.3; }
  }
  .blink-dot {
    width: 10px; height: 10px; border-radius: 50%;
    background: var(--gold);
    animation: blink 1.5s infinite;
    flex-shrink: 0;
  }

  /* Hero radial glow */
  .hero-glow {
    position: absolute; top: -200px; right: -200px;
    width: 700px; height: 700px; border-radius: 50%;
    background: radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 65%);
    pointer-events: none;
  }

  /* Segment chip */
  .seg-chip {
    display: flex; align-items: center; gap: 10px;
    background: rgba(255,255,255,0.04);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 100px;
    padding: 10px 18px;
    font-size: 0.85rem; color: #b0bdd0; font-weight: 500;
    transition: border-color 0.2s, color 0.2s;
    cursor: default;
  }
  .seg-chip:hover { border-color: rgba(201,168,76,0.4); color: var(--gold); }

  /* Mobile menu overlay */
  .mobile-menu {
    position: fixed; inset: 0; z-index: 9998;
    background: var(--navy);
    display: flex; flex-direction: column;
    align-items: center; justify-content: center;
    gap: 32px;
  }

  @media (max-width: 768px) {
    .hide-mobile { display: none !important; }
    .show-mobile { display: flex !important; }
    .hero-grid { flex-direction: column !important; }
    .services-grid { grid-template-columns: 1fr 1fr !important; }
    .plans-grid { flex-direction: column !important; }
    .steps-grid { grid-template-columns: 1fr 1fr !important; }
    .sobre-grid { flex-direction: column !important; }
    .footer-grid { flex-direction: column !important; gap: 24px !important; }
  }

  @media (max-width: 480px) {
    .services-grid { grid-template-columns: 1fr !important; }
    .steps-grid { grid-template-columns: 1fr !important; }
  }
`;

/* ─── HOOKS ─── */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });
}

function useActiveSection(sections) {
  const [active, setActive] = useState("");
  useEffect(() => {
    const handler = () => {
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 110) { setActive(id); break; }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return active;
}

/* ─── HEADER ─── */
function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const sections = ["sobre", "servicos", "planos", "como-funciona", "depoimentos", "contato"];
  const active = useActiveSection(sections);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navLinks = [
    { id: "hero", label: "IRPF 2026 🔥", highlight: true },
    { id: "sobre", label: "Sobre" },
    { id: "servicos", label: "Serviços" },
    { id: "planos", label: "Planos" },
    { id: "como-funciona", label: "Como Funciona" },
    { id: "depoimentos", label: "Depoimentos" },
    { id: "contato", label: "Contato" },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <>
      <style>{styles}</style>
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 997,
        padding: "0 32px",
        background: scrolled ? "rgba(10,22,40,0.96)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s",
        height: 68,
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <button onClick={() => scrollTo("hero")} style={{ background: "none", border: "none", cursor: "pointer", padding: 0 }}>
          <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 700, color: "#e8edf5", letterSpacing: "0.01em" }}>
            <span style={{ color: GOLD }}>Equivalência</span> Contábil
          </span>
        </button>

        {/* Desktop nav */}
        <nav className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 28 }}>
          {navLinks.map(({ id, label, highlight }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={highlight ? "" : "nav-link"}
              style={{
                background: highlight ? "rgba(201,168,76,0.12)" : "none",
                border: highlight ? "1px solid rgba(201,168,76,0.35)" : "none",
                borderRadius: highlight ? "100px" : "0",
                cursor: "pointer",
                fontSize: "0.83rem", fontWeight: highlight ? 700 : 500,
                color: highlight ? GOLD : (active === id ? GOLD : "#b0bdd0"),
                padding: highlight ? "5px 14px" : "0",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >{label}</button>
          ))}
          <button className="btn-gold" onClick={() => window.open(WPP_URL, "_blank")}
            style={{ padding: "9px 20px", borderRadius: "8px", fontSize: "0.83rem" }}>
            Fale conosco
          </button>
        </nav>

        {/* Mobile toggle */}
        <button className="show-mobile" style={{ display: "none", background: "none", border: "none", cursor: "pointer", color: "#e8edf5" }}
          onClick={() => setMobileOpen(true)}>
          <Icon name="menu" size={24} color="#e8edf5" />
        </button>
      </header>

      {mobileOpen && (
        <div className="mobile-menu">
          <button onClick={() => setMobileOpen(false)}
            style={{ position: "absolute", top: 20, right: 24, background: "none", border: "none", cursor: "pointer" }}>
            <Icon name="x" size={28} color="#e8edf5" />
          </button>
          {navLinks.map(({ id, label }) => (
            <button key={id} onClick={() => scrollTo(id)}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.5rem", fontWeight: 600, color: "#e8edf5", fontFamily: "'DM Sans', sans-serif" }}>
              {label}
            </button>
          ))}
          <button className="btn-gold" onClick={() => { window.open(WPP_URL, "_blank"); setMobileOpen(false); }}
            style={{ padding: "13px 32px", borderRadius: "8px", fontSize: "1rem" }}>
            Fale conosco
          </button>
        </div>
      )}
    </>
  );
}

/* ─── HERO ─── */
function Hero() {
  const [formData, setFormData] = useState({ nome: "", wpp: "", email: "", perfil: "" });
  const [sent, setSent] = useState(false);

  const handle = (e) => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = () => {
    if (!formData.nome || !formData.wpp || !formData.email || !formData.perfil) {
      alert("Preencha todos os campos."); return;
    }
    const msg = encodeURIComponent(`Olá! Meu nome é ${formData.nome} e quero declarar meu IRPF 2026.\nPerfil: ${formData.perfil}\nE-mail: ${formData.email}`);
    window.open(`https://wa.me/${WPP}?text=${msg}`, "_blank");
    setSent(true);
  };

  const included = [
    "Preenchimento completo da declaração",
    "Análise de todas as fontes de renda",
    "Maximização de deduções legais",
    "Transmissão + recibo oficial",
    "Suporte pós-entrega incluso",
    "Retificação sem custo extra",
  ];

  return (
    <section id="hero" style={{ position: "relative", minHeight: "100vh", paddingTop: 100, paddingBottom: 80, overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${NAVY} 0%, ${NAVY2} 100%)` }} />
      <div className="hero-glow" />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, background: `linear-gradient(transparent, ${NAVY})`, pointerEvents: "none" }} />

      <div style={{ position: "relative", maxWidth: 1160, margin: "0 auto 40px", padding: "0 24px" }}>
        <div style={{
          background: "linear-gradient(90deg, rgba(201,168,76,0.14), rgba(201,168,76,0.05))",
          border: "1px solid rgba(201,168,76,0.3)",
          borderRadius: 10, padding: "14px 22px",
          display: "flex", alignItems: "center", gap: 14,
        }}>
          <div className="blink-dot" />
          <p style={{ fontSize: "0.85rem", color: "#b0bdd0", margin: 0 }}>
            ⏱ <strong style={{ color: "#e8edf5" }}>IRPF 2026</strong> · Prazo: <strong style={{ color: GOLD }}>30 de maio de 2026</strong> · Não arrisque multa.{" "}
            <a href="#planos" onClick={e => { e.preventDefault(); document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" }); }}
              style={{ color: GOLD, fontWeight: 700, textDecoration: "underline" }}>Garanta sua declaração →</a>
          </p>
        </div>
      </div>

      <div className="hero-grid" style={{ position: "relative", maxWidth: 1160, margin: "0 auto", padding: "0 24px", display: "flex", gap: 56, alignItems: "flex-start" }}>
        <div style={{ flex: 1, paddingTop: 8 }}>
          <div className="reveal" style={{ display: "inline-flex", alignItems: "center", gap: 8,
            background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)",
            borderRadius: 100, padding: "5px 14px", marginBottom: 24 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: GOLD }} />
            <span style={{ fontSize: "0.75rem", fontWeight: 600, color: GOLD, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Declaração IRPF 2026 · Ano-base 2025
            </span>
          </div>

          <h1 className="font-display reveal delay-1" style={{ fontSize: "clamp(2.6rem, 5vw, 3.8rem)", fontWeight: 700, color: "#e8edf5", lineHeight: 1.12, marginBottom: 24 }}>
            Declare seu<br />
            <span className="text-gradient">Imposto de Renda</span><br />
            sem estresse.
          </h1>

          <p className="reveal delay-2" style={{ fontSize: "1.05rem", color: "#8a9ab5", lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
            Contadores especializados cuidam de tudo — do preenchimento à entrega. Sem erros, sem malha fina. Você aproveita a restituição, a gente resolve a burocracia.
          </p>

          <div className="reveal delay-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 24px", marginBottom: 36 }}>
            {included.map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 20, height: 20, borderRadius: "50%", background: "rgba(201,168,76,0.15)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon name="check" size={11} color={GOLD} />
                </div>
                <span style={{ fontSize: "0.85rem", color: "#8a9ab5" }}>{item}</span>
              </div>
            ))}
          </div>

          <div className="reveal delay-4" style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
            {[["9+", "Anos de experiência"], ["168+", "Empresas atendidas"], ["0", "Multas geradas"], ["Nacional", "Atendimento"]].map(([v, l], i) => (
              <div key={i}>
                <div className="font-display" style={{ fontSize: "1.7rem", fontWeight: 700, color: GOLD }}>{v}</div>
                <div style={{ fontSize: "0.75rem", color: "#556070", fontWeight: 500 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal delay-2 right" style={{
          width: "min(420px, 100%)", flexShrink: 0,
          background: NAVY2,
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 16, padding: 32,
          boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
        }}>
          <div style={{ width: 40, height: 4, background: GOLD, borderRadius: 2, marginBottom: 20 }} />

          {sent ? (
            <div style={{ textAlign: "center", padding: "24px 0" }}>
              <div style={{ fontSize: "3rem", marginBottom: 16 }}>✅</div>
              <h3 className="font-display" style={{ fontSize: "1.5rem", color: "#e8edf5", marginBottom: 8 }}>Recebemos sua solicitação!</h3>
              <p style={{ color: "#8a9ab5", fontSize: "0.9rem" }}>Você será redirecionado ao WhatsApp.<br />Nossa equipe confirma em breve!</p>
            </div>
          ) : (
            <>
              <h3 className="font-display" style={{ fontSize: "1.45rem", color: "#e8edf5", marginBottom: 6 }}>Solicite sua declaração</h3>
              <p style={{ fontSize: "0.85rem", color: "#556070", marginBottom: 24 }}>Preencha abaixo — retornamos em até 2h.</p>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { name: "nome", label: "Nome completo", type: "text", placeholder: "Seu nome" },
                  { name: "wpp", label: "WhatsApp", type: "tel", placeholder: "(96) 99999-9999" },
                  { name: "email", label: "E-mail", type: "email", placeholder: "seu@email.com" },
                ].map(({ name, label, type, placeholder }) => (
                  <div key={name}>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#556070", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
                    <input className="form-input" type={type} name={name} placeholder={placeholder} value={formData[name]} onChange={handle} />
                  </div>
                ))}

                <div>
                  <label style={{ display: "block", fontSize: "0.78rem", fontWeight: 600, color: "#556070", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Perfil do declarante</label>
                  <select className="form-input" name="perfil" value={formData.perfil} onChange={handle}>
                    <option value="">Selecione seu perfil...</option>
                    <option>Assalariado (CLT)</option>
                    <option>Autônomo / MEI</option>
                    <option>Profissional Liberal</option>
                    <option>Investidor (Bolsa / FII)</option>
                    <option>Aposentado / Pensionista</option>
                    <option>Empresário / Sócio</option>
                    <option>Outro</option>
                  </select>
                </div>

                <button className="btn-gold" onClick={submit}
                  style={{ padding: "14px", borderRadius: "8px", fontSize: "0.95rem", marginTop: 4 }}>
                  Quero declarar com segurança
                </button>

                <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#3a4a60" }}>🔒 Sem spam. Seus dados estão protegidos.</p>

                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 8, paddingTop: 4,
                  borderTop: "1px solid rgba(255,255,255,0.06)", marginTop: 4 }}>
                  <span style={{ fontSize: "0.75rem", color: "#3a4a60" }}>A partir de</span>
                  <span className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700, color: GOLD }}>R$ 189</span>
                  <a href="#planos" onClick={e => { e.preventDefault(); document.getElementById("planos")?.scrollIntoView({ behavior: "smooth" }); }}
                    style={{ fontSize: "0.75rem", color: GOLD, fontWeight: 600, textDecoration: "none" }}>Ver planos →</a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── SOBRE ─── */
function Sobre() {
  return (
    <section id="sobre" style={{ padding: "96px 24px", background: NAVY2 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="sobre-grid reveal" style={{ display: "flex", gap: 64, alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <p className="gold-line" style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 28 }}>Sobre nós</p>
            <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#e8edf5", lineHeight: 1.2, marginBottom: 28 }}>
              Uma nova forma de fazer contabilidade
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                "A Equivalência Contábil é uma empresa de contabilidade estratégica e consultiva, fundada em 2017 por Uemerson Gabriel — contador, perito judicial e consultor empresarial.",
                "Atendemos empresas em Macapá (AP), São Paulo (SP) e em todo o Brasil de forma remota, oferecendo muito além da contabilidade tradicional: somos parceiros do crescimento do seu negócio.",
                "Nossa missão é transformar números em decisões estratégicas, aliando expertise técnica, planejamento tributário e visão de negócios para empresas que querem crescer com segurança e compliance.",
              ].map((t, i) => (
                <p key={i} style={{ color: "#8a9ab5", lineHeight: 1.75, fontSize: "0.95rem" }}>{t}</p>
              ))}
            </div>
            <div style={{ display: "flex", gap: 28, marginTop: 28, flexWrap: "wrap" }}>
              {[["CRC", "Ativo"], ["Macapá/SP", "Presença"], ["100%", "Digital"]].map(([v, l]) => (
                <div key={v}>
                  <div className="font-display" style={{ fontSize: "1.6rem", fontWeight: 700, color: GOLD }}>{v}</div>
                  <div style={{ fontSize: "0.75rem", color: "#556070" }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal right" style={{ flexShrink: 0, width: "min(420px, 100%)" }}>
            <div style={{ position: "relative", borderRadius: 16, overflow: "hidden",
              border: "1px solid rgba(201,168,76,0.2)",
              boxShadow: "0 24px 64px rgba(0,0,0,0.4)",
              aspectRatio: "16/9",
              background: NAVY3,
              display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 16 }}>
              <div style={{ position: "absolute", top: 0, left: 0, width: 32, height: 32,
                borderTop: `2px solid ${GOLD}`, borderLeft: `2px solid ${GOLD}` }} />
              <div style={{ position: "absolute", bottom: 0, right: 0, width: 32, height: 32,
                borderBottom: `2px solid ${GOLD}`, borderRight: `2px solid ${GOLD}` }} />
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(201,168,76,0.15)",
                display: "flex", alignItems: "center", justifyContent: "center",
                border: "1px solid rgba(201,168,76,0.3)" }}>
                <Icon name="play" size={24} color={GOLD} />
              </div>
              <span style={{ fontSize: "0.8rem", color: "#556070" }}>Vídeo institucional</span>
            </div>
            <p style={{ textAlign: "center", fontSize: "0.75rem", color: "#3a4a60", marginTop: 12 }}>
              Vídeo institucional · Equivalência Contábil
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── SERVIÇOS ─── */
function Servicos() {
  const services = [
    { icon: "building", title: "Abertura de Empresa", desc: "Abertura ágil com escolha do regime tributário ideal, CNAE estratégico e toda a documentação." },
    { icon: "file", title: "Alteração e Regularização", desc: "Regularização de empresas em situação irregular, alterações contratuais e adequações legais." },
    { icon: "refresh", title: "Troca de Contabilidade", desc: "Migração segura do seu escritório atual para a Equivalência sem burocracia e sem riscos." },
    { icon: "book", title: "Contabilidade Mensal", desc: "Escrituração contábil completa, obrigações acessórias e relatórios gerenciais mensais." },
    { icon: "calculator", title: "Planejamento Tributário", desc: "Redução legal da carga tributária com análise entre Simples, Lucro Presumido e Lucro Real." },
    { icon: "landmark", title: "BPO Financeiro", desc: "Gestão financeira terceirizada: contas a pagar/receber, fluxo de caixa e DRE." },
    { icon: "trending", title: "Consultoria Empresarial", desc: "Diagnóstico, planejamento e acompanhamento estratégico para crescer com solidez." },
    { icon: "briefcase", title: "Estruturação de Holding", desc: "Proteção patrimonial e sucessória com estruturação de holdings familiares e empresariais." },
    { icon: "scale", title: "Cálculos Judiciais", desc: "Elaboração de cálculos periciais contábeis para processos trabalhistas, cíveis e previdenciários." },
  ];

  return (
    <section id="servicos" style={{ padding: "96px 24px", background: NAVY }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="gold-line gold-line-center" style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase" }}>O que fazemos</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#e8edf5", marginTop: 28 }}>
            Soluções contábeis completas<br />para sua empresa
          </h2>
        </div>

        <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {services.map(({ icon, title, desc }, i) => (
            <div key={i} className={`card-hover reveal delay-${(i % 3) + 1}`}
              style={{ background: NAVY2, border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 28 }}>
              <div style={{ width: 48, height: 48, borderRadius: 12, background: "rgba(201,168,76,0.1)",
                display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 18,
                border: "1px solid rgba(201,168,76,0.15)" }}>
                <Icon name={icon} size={22} color={GOLD} />
              </div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#e8edf5", marginBottom: 10 }}>{title}</h3>
              <p style={{ fontSize: "0.85rem", color: "#556070", lineHeight: 1.65 }}>{desc}</p>
              <button onClick={() => document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" })}
                style={{ background: "none", border: "none", cursor: "pointer", color: GOLD, fontSize: "0.82rem", fontWeight: 600, padding: 0, marginTop: 14, fontFamily: "'DM Sans', sans-serif", display: "flex", alignItems: "center", gap: 4 }}>
                Saiba mais <Icon name="arrowright" size={14} color={GOLD} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── PLANOS ─── */
function Planos() {
  const plans = [
    {
      name: "Start", price: "397",
      desc: "Ideal para MEIs e pequenas empresas em início de operação.",
      features: ["Contabilidade mensal", "Obrigações acessórias", "Folha de pagamento (até 3)", "Suporte por WhatsApp", "Relatório trimestral"],
      featured: false,
    },
    {
      name: "Essencial", price: "797",
      desc: "Para empresas em crescimento que precisam de mais suporte estratégico.",
      features: ["Tudo do Start", "Planejamento tributário anual", "Folha (até 10 colaboradores)", "BPO financeiro básico", "Reunião mensal de resultados", "Suporte prioritário"],
      featured: true,
    },
    {
      name: "Corporativo", price: "1.650",
      desc: "Solução completa para empresas consolidadas e grupos empresariais.",
      features: ["Tudo do Essencial", "Contabilidade gerencial", "BPO financeiro completo", "Consultoria estratégica", "Holding e planejamento patrimonial", "Gestor de conta dedicado"],
      featured: false,
    },
  ];

  return (
    <section id="planos" style={{ padding: "96px 24px", background: NAVY2 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="gold-line gold-line-center" style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase" }}>Planos e valores</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#e8edf5", marginTop: 28 }}>
            Conheça nossos planos
          </h2>
          <p style={{ color: "#8a9ab5", marginTop: 12 }}>Transparência total. Escolha o plano ideal para o seu momento.</p>
        </div>

        <div className="reveal" style={{ marginBottom: 48, background: "linear-gradient(135deg, rgba(201,168,76,0.12), rgba(201,168,76,0.04))",
          border: "1px solid rgba(201,168,76,0.3)", borderRadius: 16, padding: "28px 36px",
          display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 20 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
              <span style={{ fontSize: "1rem" }}>🧾</span>
              <span style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, textTransform: "uppercase", letterSpacing: "0.08em" }}>IRPF 2026 — Pessoa Física</span>
            </div>
            <h3 className="font-display" style={{ fontSize: "1.5rem", color: "#e8edf5" }}>Declaração do Imposto de Renda</h3>
            <p style={{ fontSize: "0.87rem", color: "#8a9ab5", marginTop: 4 }}>Prazo: 30 de maio de 2026 · Entrega rápida · Sem malha fina</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "0.75rem", color: "#556070", marginBottom: 2 }}>A partir de</div>
            <div className="font-display" style={{ fontSize: "2.2rem", fontWeight: 700, color: GOLD }}>R$ 189</div>
            <button className="btn-gold" onClick={() => window.open(WPP_URL, "_blank")}
              style={{ padding: "10px 24px", borderRadius: "8px", fontSize: "0.88rem", marginTop: 10 }}>
              Quero declarar
            </button>
          </div>
        </div>

        <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "#3a4a60", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 20 }}>
          Contabilidade mensal para empresas
        </p>
        <div className="plans-grid" style={{ display: "flex", gap: 20 }}>
          {plans.map(({ name, price, desc, features, featured }, i) => (
            <div key={i} className={`card-hover reveal delay-${i + 1} ${featured ? "plan-featured" : ""}`}
              style={{ flex: 1, position: "relative", background: NAVY3, border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: "32px 28px" }}>
              {featured && (
                <div style={{ position: "absolute", top: -13, left: "50%", transform: "translateX(-50%)",
                  background: GOLD, color: NAVY, fontSize: "0.65rem", fontWeight: 700,
                  letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 18px", borderRadius: 100 }}>
                  Mais escolhido
                </div>
              )}
              <h3 className="font-display" style={{ fontSize: "1.5rem", color: "#e8edf5", marginBottom: 8 }}>{name}</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 10 }}>
                <span style={{ fontSize: "0.8rem", color: "#556070" }}>R$</span>
                <span className="font-display" style={{ fontSize: "2.2rem", fontWeight: 700, color: GOLD }}>{price}</span>
                <span style={{ fontSize: "0.8rem", color: "#556070" }}>/mês</span>
              </div>
              <p style={{ fontSize: "0.84rem", color: "#556070", marginBottom: 20, lineHeight: 1.6 }}>{desc}</p>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 10, marginBottom: 24 }}>
                {features.map((f, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: 10, fontSize: "0.85rem", color: "#8a9ab5" }}>
                    <Icon name="check" size={14} color={GOLD} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className={featured ? "btn-gold" : "btn-outline"} onClick={() => window.open(WPP_URL, "_blank")}
                style={{ width: "100%", padding: "13px", borderRadius: "8px", fontSize: "0.9rem" }}>
                Contratar agora
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── DIFERENCIAIS ─── */
function Diferenciais() {
  const items = [
    { icon: "shield", title: "Zero malha fina", desc: "Processo rigoroso de revisão antes de cada entrega. Sua declaração sai limpa." },
    { icon: "target", title: "Foco em resultado", desc: "Não somos apenas contadores — somos parceiros do crescimento da sua empresa." },
    { icon: "zap", title: "100% digital", desc: "Atendimento remoto, ágil e eficiente. Sem burocracia, sem deslocamento." },
    { icon: "handshake", title: "Relacionamento próximo", desc: "Gestor dedicado, reuniões mensais e canal direto com especialistas." },
    { icon: "globe", title: "Atendimento nacional", desc: "Clientes em todo o Brasil atendidos com a mesma qualidade e atenção." },
    { icon: "award", title: "Perito Judicial", desc: "Liderança de um perito judicial — expertise técnica de alto nível." },
  ];

  return (
    <section style={{ padding: "96px 24px", background: NAVY }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: 56 }}>
          <p className="gold-line" style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 28 }}>Por que escolher a Equivalência</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#e8edf5", lineHeight: 1.2 }}>
            Diferenciais que fazem<br />a diferença real
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
          {items.map(({ icon, title, desc }, i) => (
            <div key={i} className={`card-hover reveal delay-${(i % 3) + 1}`}
              style={{ display: "flex", gap: 18, alignItems: "flex-start",
                background: NAVY2, border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 24 }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(201,168,76,0.08)",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                border: "1px solid rgba(201,168,76,0.15)" }}>
                <Icon name={icon} size={20} color={GOLD} />
              </div>
              <div>
                <h3 style={{ fontSize: "0.95rem", fontWeight: 600, color: "#e8edf5", marginBottom: 6 }}>{title}</h3>
                <p style={{ fontSize: "0.83rem", color: "#556070", lineHeight: 1.65 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── COMO FUNCIONA ─── */
function ComoFunciona() {
  const steps = [
    { icon: "message", num: "01", title: "Contato", desc: "Entre em contato pelo WhatsApp ou formulário. Nossa equipe responde em até 2h." },
    { icon: "chart", num: "02", title: "Diagnóstico", desc: "Analisamos sua empresa, regime tributário e necessidades sem custo." },
    { icon: "target", num: "03", title: "Planejamento", desc: "Elaboramos um plano personalizado com ações estratégicas para seu negócio." },
    { icon: "users", num: "04", title: "Acompanhamento", desc: "Executamos e monitoramos tudo mensalmente com relatórios e reuniões periódicas." },
  ];

  return (
    <section id="como-funciona" style={{ padding: "96px 24px", background: NAVY2 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 64 }}>
          <p className="gold-line gold-line-center" style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase" }}>Processo</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#e8edf5", marginTop: 28 }}>
            Começar é simples
          </h2>
          <p style={{ color: "#8a9ab5", marginTop: 10 }}>4 passos para ter a contabilidade que sua empresa merece.</p>
        </div>

        <div className="steps-wrap steps-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
          {steps.map(({ icon, num, title, desc }, i) => (
            <div key={i} className={`reveal delay-${i + 1}`} style={{ textAlign: "center" }}>
              <div style={{ position: "relative", display: "inline-flex", marginBottom: 20 }}>
                <div style={{ width: 64, height: 64, borderRadius: "50%",
                  background: "rgba(201,168,76,0.08)", border: "1px solid rgba(201,168,76,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={icon} size={26} color={GOLD} />
                </div>
                <span style={{ position: "absolute", top: -6, right: -8,
                  fontSize: "0.6rem", fontWeight: 700, color: GOLD,
                  background: NAVY2, padding: "2px 6px", borderRadius: 100,
                  border: "1px solid rgba(201,168,76,0.25)" }}>{num}</span>
              </div>
              <h3 style={{ fontSize: "1rem", fontWeight: 600, color: "#e8edf5", marginBottom: 10 }}>{title}</h3>
              <p style={{ fontSize: "0.83rem", color: "#556070", lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── SEGMENTOS ─── */
function Segmentos() {
  const segs = [
    ["🛒", "Comércio"], ["🔧", "Prestadores de Serviço"], ["📦", "E-commerce"], ["🏥", "Saúde"],
    ["📱", "Marketing Digital"], ["🏗️", "Construção Civil"], ["💻", "Tecnologia"],
    ["🎓", "Infoprodutores"], ["🤝", "Afiliados"], ["🏢", "PMEs"],
  ];

  return (
    <section style={{ padding: "80px 24px", background: NAVY }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: 36 }}>
          <p className="gold-line" style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Segmentos</p>
          <h2 className="font-display" style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700, color: "#e8edf5" }}>
            Contabilidade para<br />diversos tipos de empresas
          </h2>
        </div>
        <div className="reveal delay-2" style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {segs.map(([icon, label], i) => (
            <div key={i} className="seg-chip">
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── DEPOIMENTOS ─── */
function Depoimentos() {
  const [activeTab, setActiveTab] = useState("escrito");

  const written = [
    { name: "Carlos M.", role: "Empresário – E-commerce", text: "A Equivalência transformou a gestão da minha empresa. Passamos do Simples para o Lucro Presumido e a economia foi imediata. Recomendo a todos.", stars: 5 },
    { name: "Fernanda S.", role: "Profissional Liberal – Psicóloga", text: "Nunca tive problemas com a Receita Federal desde que contratei a Equivalência. A declaração do IR foi rápida, segura e sem surpresas.", stars: 5 },
    { name: "Ricardo A.", role: "Sócio – Construtora", text: "O planejamento tributário deles gerou uma economia de mais de R$ 40k no ano. Vale cada centavo do plano corporativo.", stars: 5 },
    { name: "Ana L.", role: "MEI – Marketing Digital", text: "Atendimento humanizado e super rápido. Me ajudaram a abrir a empresa, organizar as finanças e ainda fizeram meu IRPF. Nota 10!", stars: 5 },
    { name: "Paulo R.", role: "Investidor – Bolsa de Valores", text: "Tinham problemas com IR de operações na bolsa todo ano. Agora zero estresse. A equipe deles conhece muito bem as nuances de investidores.", stars: 5 },
    { name: "Luísa F.", role: "CEO – Startup de Tecnologia", text: "A migração da contabilidade foi transparente e sem dor. A Equivalência assumiu tudo e em menos de 30 dias estávamos 100% regularizados.", stars: 5 },
  ];

  return (
    <section id="depoimentos" style={{ padding: "96px 24px", background: NAVY2 }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 48 }}>
          <p className="gold-line gold-line-center" style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase" }}>Prova Social</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#e8edf5", marginTop: 28 }}>
            O que nossos clientes dizem
          </h2>
          <p style={{ color: "#8a9ab5", marginTop: 10 }}>Resultados reais de quem confia na Equivalência Contábil.</p>
        </div>

        <div className="reveal" style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 40 }}>
          {[["escrito", "⭐ Depoimentos"], ["prints", "📸 Prints & Mensagens"], ["videos", "🎥 Vídeos"]].map(([id, label]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              style={{
                background: activeTab === id ? GOLD : "transparent",
                border: `1px solid ${activeTab === id ? GOLD : "rgba(255,255,255,0.12)"}`,
                color: activeTab === id ? NAVY : "#8a9ab5",
                padding: "9px 20px", borderRadius: 100,
                fontSize: "0.85rem", fontWeight: 600, cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}>
              {label}
            </button>
          ))}
        </div>

        {activeTab === "escrito" && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
            {written.map(({ name, role, text, stars }, i) => (
              <div key={i} className={`card-hover reveal delay-${(i % 3) + 1}`}
                style={{ background: NAVY3, border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 28 }}>
                <div style={{ display: "flex", gap: 2, marginBottom: 14 }}>
                  {Array(stars).fill(0).map((_, j) => <Icon key={j} name="star" size={14} color={GOLD} />)}
                </div>
                <p style={{ fontSize: "0.87rem", color: "#8a9ab5", lineHeight: 1.7, marginBottom: 18, fontStyle: "italic" }}>"{text}"</p>
                <div>
                  <div style={{ fontWeight: 600, color: "#e8edf5", fontSize: "0.9rem" }}>{name}</div>
                  <div style={{ fontSize: "0.78rem", color: "#3a4a60" }}>{role}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab !== "escrito" && (
          <div className="reveal" style={{ textAlign: "center", padding: "60px 24px",
            background: NAVY3, borderRadius: 16, border: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>{activeTab === "prints" ? "📸" : "🎥"}</div>
            <p style={{ color: "#556070" }}>
              {activeTab === "prints" ? "Adicione prints em /public/depoimentos/" : "Adicione vídeos em /public/depoimentos/"}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

/* ─── CONTATO ─── */
function Contato() {
  const [formData, setFormData] = useState({ nome: "", wpp: "", email: "", assunto: "", mensagem: "" });
  const [sent, setSent] = useState(false);

  const handle = (e) => setFormData(p => ({ ...p, [e.target.name]: e.target.value }));
  const submit = () => {
    if (!formData.nome || !formData.wpp) { alert("Preencha nome e WhatsApp."); return; }
    const msg = encodeURIComponent(`Olá! Meu nome é ${formData.nome}.\nAssunto: ${formData.assunto || "Contato"}\n${formData.mensagem}`);
    window.open(`https://wa.me/${WPP}?text=${msg}`, "_blank");
    setSent(true);
  };

  return (
    <section id="contato" style={{ padding: "96px 24px", background: NAVY }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
          <p className="gold-line gold-line-center" style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.1em", textTransform: "uppercase" }}>Contato</p>
          <h2 className="font-display" style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#e8edf5", marginTop: 28 }}>
            Vamos conversar?
          </h2>
          <p style={{ color: "#8a9ab5", marginTop: 10 }}>Diagnóstico gratuito. Sem compromisso.</p>
        </div>

        <div style={{ display: "flex", gap: 48, flexWrap: "wrap", alignItems: "flex-start" }}>
          <div className="reveal left" style={{ flex: 1, minWidth: 260 }}>
            {[
              { icon: "phone", label: "WhatsApp", value: "(96) 98407-6580" },
              { icon: "mail", label: "E-mail", value: "contato@equivalenciacontabil.com" },
              { icon: "mappin", label: "Localização", value: "Macapá (AP) · São Paulo (SP) · 100% Remoto" },
            ].map(({ icon, label, value }) => (
              <div key={label} style={{ display: "flex", gap: 16, marginBottom: 28 }}>
                <div style={{ width: 44, height: 44, borderRadius: 10, background: "rgba(201,168,76,0.08)",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
                  border: "1px solid rgba(201,168,76,0.15)" }}>
                  <Icon name={icon} size={18} color={GOLD} />
                </div>
                <div>
                  <div style={{ fontSize: "0.75rem", color: "#3a4a60", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</div>
                  <div style={{ fontSize: "0.9rem", color: "#e8edf5", marginTop: 2 }}>{value}</div>
                </div>
              </div>
            ))}

            <button className="btn-gold" onClick={() => window.open(WPP_URL, "_blank")}
              style={{ padding: "14px 28px", borderRadius: "10px", fontSize: "0.95rem", gap: 10, marginTop: 8 }}>
              💬 Falar no WhatsApp
            </button>
          </div>

          <div className="reveal right" style={{ flex: 1, minWidth: 300,
            background: NAVY2, border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 32 }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "24px 0" }}>
                <div style={{ fontSize: "3rem", marginBottom: 12 }}>✅</div>
                <h3 className="font-display" style={{ fontSize: "1.5rem", color: "#e8edf5" }}>Mensagem enviada!</h3>
                <p style={{ color: "#8a9ab5", marginTop: 8, fontSize: "0.9rem" }}>Nossa equipe retorna em breve.</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { name: "nome", label: "Nome completo", type: "text", placeholder: "Seu nome" },
                  { name: "wpp", label: "WhatsApp", type: "tel", placeholder: "(96) 99999-9999" },
                  { name: "email", label: "E-mail", type: "email", placeholder: "seu@email.com" },
                  { name: "assunto", label: "Assunto", type: "text", placeholder: "Como podemos ajudar?" },
                ].map(({ name, label, type, placeholder }) => (
                  <div key={name}>
                    <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#3a4a60", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>{label}</label>
                    <input className="form-input" type={type} name={name} placeholder={placeholder} value={formData[name]} onChange={handle} />
                  </div>
                ))}
                <div>
                  <label style={{ display: "block", fontSize: "0.75rem", fontWeight: 600, color: "#3a4a60", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em" }}>Mensagem</label>
                  <textarea className="form-input" name="mensagem" placeholder="Descreva sua necessidade..." rows={4} value={formData.mensagem} onChange={handle} style={{ resize: "vertical" }} />
                </div>
                <button className="btn-gold" onClick={submit}
                  style={{ padding: "14px", borderRadius: "8px", fontSize: "0.95rem" }}>
                  Enviar mensagem
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer style={{ background: NAVY2, borderTop: "1px solid rgba(255,255,255,0.06)", padding: "48px 24px 32px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        <div className="footer-grid" style={{ display: "flex", justifyContent: "space-between", gap: 32, flexWrap: "wrap", marginBottom: 40 }}>
          <div style={{ maxWidth: 280 }}>
            <span className="font-display" style={{ fontSize: "1.2rem", fontWeight: 700, color: "#e8edf5" }}>
              <span style={{ color: GOLD }}>Equivalência</span> Contábil
            </span>
            <p style={{ color: "#3a4a60", fontSize: "0.83rem", lineHeight: 1.7, marginTop: 12 }}>
              Contabilidade estratégica e consultiva para empresas que querem crescer com segurança.
            </p>
          </div>
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>Serviços</p>
            {["Abertura de Empresa", "Contabilidade Mensal", "Planejamento Tributário", "Declaração IRPF 2026", "BPO Financeiro", "Cálculos Judiciais"].map(s => (
              <div key={s} style={{ fontSize: "0.83rem", color: "#3a4a60", marginBottom: 8 }}>{s}</div>
            ))}
          </div>
          <div>
            <p style={{ fontSize: "0.75rem", fontWeight: 700, color: GOLD, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 14 }}>Contato</p>
            {[["📱", "(96) 98407-6580"], ["✉️", "contato@equivalenciacontabil.com"], ["📍", "Macapá (AP) · São Paulo (SP)"]].map(([icon, val]) => (
              <div key={val} style={{ fontSize: "0.83rem", color: "#3a4a60", marginBottom: 8, display: "flex", gap: 8 }}>
                <span>{icon}</span><span>{val}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
          <p style={{ fontSize: "0.78rem", color: "#2a3a50" }}>© 2025 Equivalência Contábil. Todos os direitos reservados.</p>
          <p style={{ fontSize: "0.78rem", color: "#2a3a50" }}>CRC Ativo · Uemerson Gabriel · Perito Judicial</p>
        </div>
      </div>
    </footer>
  );
}

/* ─── WPP FLOAT ─── */
function WppFloat() {
  return (
    <a href={WPP_URL} target="_blank" rel="noopener noreferrer" className="wpp-float" title="Falar no WhatsApp">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

/* ─── APP ─── */
export default function App() {
  useScrollReveal();

  return (
    <div style={{ background: NAVY, minHeight: "100vh" }}>
      <Header />
      <Hero />
      <Sobre />
      <Servicos />
      <Planos />
      <Diferenciais />
      <ComoFunciona />
      <Segmentos />
      <Depoimentos />
      <Contato />
      <Footer />
      <WppFloat />
    </div>
  );
}
