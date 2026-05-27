/* atoms.jsx — icons + small reusable atoms (v2 · maroon/gold palette) */
const { useState, useEffect, useRef } = React;

const Icon = ({ name, size = 18, stroke = "currentColor", className = "" }) => {
  const paths = {
    arrow: <path d="M5 12h14M13 5l7 7-7 7" />,
    arrowDown: <path d="M12 5v14M5 12l7 7 7-7" />,
    check: <path d="M5 12l5 5L20 7" />,
    plus: <path d="M12 5v14M5 12h14" />,
    download: <><path d="M12 3v12" /><path d="M7 10l5 5 5-5" /><path d="M5 21h14" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />,
    mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></>,
    map: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    users: <><circle cx="9" cy="8" r="4" /><path d="M2 21a7 7 0 0 1 14 0" /><circle cx="17" cy="8" r="3" /><path d="M22 21a5 5 0 0 0-5-5" /></>,
    book: <><path d="M4 4h11a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z" /><path d="M4 16a4 4 0 0 1 4-4h11" /></>,
    target: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1" /></>,
    award: <><circle cx="12" cy="9" r="6" /><path d="M9 14l-2 7 5-3 5 3-2-7" /></>,
    flask: <><path d="M9 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-5-10V3" /><path d="M9 3h6" /><path d="M7 14h10" /></>,
    cpu: <><rect x="5" y="5" width="14" height="14" rx="2" /><rect x="9" y="9" width="6" height="6" /><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4" /></>,
    code: <><path d="M16 18l6-6-6-6" /><path d="M8 6l-6 6 6 6" /></>,
    cloud: <path d="M18 10A6 6 0 0 0 6 10a4 4 0 0 0 0 8h12a4 4 0 0 0 0-8z" />,
    shield: <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6z" />,
    chip: <><rect x="6" y="6" width="12" height="12" rx="1" /><path d="M9 1v5M15 1v5M9 18v5M15 18v5M1 9h5M1 15h5M18 9h5M18 15h5" /></>,
    bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
    wrench: <path d="M14 7a4 4 0 1 1-6 3L3 15v6h6l5-5a4 4 0 0 0 0-9z" />,
    building: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /><path d="M3 13h18" /></>,
    chart: <><path d="M3 21h18" /><rect x="6" y="13" width="3" height="6" /><rect x="11" y="9" width="3" height="10" /><rect x="16" y="5" width="3" height="14" /></>,
    sparkle: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /><path d="M19 3v2M21 4h-2" /></>,
    rocket: <><path d="M4.5 16.5L3 21l4.5-1.5" /><path d="M14 7l3 3" /><path d="M21 3s-5 0-9 4-5 9-5 9 0 0 5 0 9-5 9-5 4-9 0-9-9 0-9 0z" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
    play: <polygon points="6 4 20 12 6 20 6 4" />,
    chat: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
    star: <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />,
    bus: <><rect x="3" y="5" width="18" height="13" rx="2" /><circle cx="8" cy="20" r="2" /><circle cx="16" cy="20" r="2" /><path d="M3 11h18" /></>,
    home: <path d="M3 11l9-8 9 8v10a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z" />,
    leaf: <><path d="M21 3c-13 0-18 7-18 14a4 4 0 0 0 8 0c0-3 4-7 10-7" /><path d="M21 3v0c-9 4-15 11-15 18" /></>,
    layers: <><path d="M12 3l9 5-9 5-9-5z" /><path d="M3 13l9 5 9-5" /><path d="M3 18l9 5 9-5" /></>,
    eye: <><path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8-10-8-10-8z" /><circle cx="12" cy="12" r="3" /></>,
    pin: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /></>,
    bell: <><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M14 21a2 2 0 0 1-4 0" /></>,
    instagram: <><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.4a4 4 0 1 1-4.6-4.4 4 4 0 0 1 4.6 4.4z" /><circle cx="17.5" cy="6.5" r=".5" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-13h4v2a4 4 0 0 1 2-2z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    youtube: <><rect x="2" y="5" width="20" height="14" rx="4" /><polygon points="10 9 16 12 10 15 10 9" /></>,
    twitter: <path d="M22 5a8 8 0 0 1-2.4.7 4 4 0 0 0 1.8-2.2 8 8 0 0 1-2.6 1A4 4 0 0 0 12 8a11 11 0 0 1-8-4 4 4 0 0 0 1.2 5.3 4 4 0 0 1-1.8-.5v.1a4 4 0 0 0 3.2 4 4 4 0 0 1-1.8.1 4 4 0 0 0 3.8 2.8 8 8 0 0 1-5 1.7A11 11 0 0 0 9 19c7 0 11-6 11-11v-.5A8 8 0 0 0 22 5z" />,
    wa: <><path d="M3 21l1.65-3.8A9 9 0 1 1 6.8 18.4z" /><path d="M9.5 8.5h.4c.9 0 1.6.6 1.6 1.4v.7c0 .6-.5 1.1-1.1 1.3.1.6.5 1.2 1 1.7.5.5 1.1.9 1.7 1 .2-.6.7-1.1 1.3-1.1h.7c.8 0 1.4.7 1.4 1.6v.4c0 .9-.7 1.6-1.6 1.6C11 17 7 13 7 9.1c0-.9.7-1.6 1.6-1.6z" /></>,
    menu: <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>,
    trophy: <><path d="M6 3h12v5a6 6 0 0 1-12 0V3z" /><path d="M6 5H3v2a3 3 0 0 0 3 3" /><path d="M18 5h3v2a3 3 0 0 1-3 3" /><path d="M12 14v4" /><path d="M8 21h8" /><path d="M10 18h4" /></>,
    camera: <><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></>,
    a11y: <><circle cx="12" cy="4" r="2" /><path d="M12 6v6m-4-4h8m-6 4l-2 6m4 0l2-6" /></>,
    filter: <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />,
    grid: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></>,
    video: <><rect x="2" y="6" width="15" height="12" rx="2" /><path d="M17 10l5-3v10l-5-3" /></>,
    x: <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {paths[name]}
    </svg>
  );
};

/* AI image placeholder — maroon/gold gradient tones; pass src for a real photo */
const AIImage = ({ label, aspect = "16/9", className = "", tone = "maroon", style, src }) => {
  if (src) {
    return (
      <div className={"ai-img " + className} style={{ aspectRatio: aspect, ...style }}>
        <img src={src} alt={label} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
    );
  }
  const tones = {
    maroon: { bg: "var(--navy-900)", g1: "rgba(139,31,31,.5)", g2: "rgba(184,134,45,.3)" },
    gold: { bg: "#2A2218", g1: "rgba(184,134,45,.5)", g2: "rgba(139,31,31,.25)" },
    navy: { bg: "var(--navy-900)", g1: "rgba(139,31,31,.4)", g2: "rgba(184,134,45,.2)" },
    dark: { bg: "#110D0F", g1: "rgba(139,31,31,.3)", g2: "rgba(255,255,255,.05)" },
    cream: { bg: "#2C2620", g1: "rgba(184,134,45,.4)", g2: "rgba(139,31,31,.2)" },
  };
  const t = tones[tone] || tones.maroon;
  return (
    <div className={"ai-img " + className} style={{ aspectRatio: aspect, ...style }}>
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(60% 50% at 20% 10%, ${t.g1}, transparent 60%), radial-gradient(50% 40% at 80% 90%, ${t.g2}, transparent 60%), linear-gradient(135deg, ${t.bg} 0%, #2C2226 100%)` }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "28px 28px", maskImage: "radial-gradient(80% 80% at 50% 50%, #000 40%, transparent 100%)" }} />
      <div className="lbl">{label}</div>
    </div>
  );
};

/* Animated counter */
const Counter = ({ to, prefix = "", suffix = "", duration = 1200, decimals = 0 }) => {
  const ref = useRef(null);
  const [v, setV] = useState(0);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const trigger = () => {
      if (started.current) return;
      started.current = true;
      const start = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        setV(to * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 50) { trigger(); return; }
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { trigger(); obs.disconnect(); } });
    }, { threshold: 0, rootMargin: "0px 0px 80px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration]);
  return <span ref={ref}>{prefix}{v.toFixed(decimals)}{suffix}</span>;
};

/* Fade-in on scroll — aggressive observer for iframe compat */
const FadeIn = ({ children, delay = 0, as: As = "div", ...rest }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    /* Check if already in viewport on mount */
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100) {
      setTimeout(() => setVisible(true), delay);
      return;
    }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setVisible(true), delay); obs.disconnect(); }
    }, { threshold: 0, rootMargin: "0px 0px 120px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <As ref={ref} className={"fade-in" + (visible ? " visible" : "")} {...rest}>{children}</As>;
};

/* Section tag */
const SectionTag = ({ children, tone = "blue" }) => (
  <span className={"section-tag" + (tone !== "blue" ? " " + tone : "")}><span className="dot" />{children}</span>
);

/* Logo placeholder cell */
const LogoPlaceholder = ({ name, sub = "LOGO" }) => (
  <div className="logo-placeholder">
    <span className="lp-name">{name}</span>
    <span className="lp-sub">{sub}</span>
  </div>
);

/* Gold decorative line */
const GoldLine = () => <span className="gold-line" />;

/* Section reveal on viewport entry — aggressive observer */
const SectionReveal = ({ children, className = "", style }) => {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 150) { setRevealed(true); return; }
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setRevealed(true); obs.disconnect(); }
    }, { threshold: 0, rootMargin: "0px 0px 150px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={"section-reveal" + (revealed ? " revealed" : "") + " " + className} style={style}>{children}</div>;
};

/* Animated journey line */
const AnimatedJourneyLine = () => {
  const ref = useRef(null);
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setAnimate(true); obs.disconnect(); }
    }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return (
    <>
      <div className="journey-line" />
      <div ref={ref} className={"journey-line-animated" + (animate ? " animate" : "")} />
    </>
  );
};

/* Testimonial slider */
const TestimonialSlider = ({ testimonials }) => {
  const [idx, setIdx] = useState(0);
  const len = testimonials.length;
  const next = () => setIdx(i => (i + 1) % len);
  const prev = () => setIdx(i => (i - 1 + len) % len);
  useEffect(() => { const t = setInterval(next, 5000); return () => clearInterval(t); }, [len]);
  return (
    <div style={{ position: "relative" }}>
      <div style={{ overflow: "hidden", borderRadius: 20 }}>
        <div className="testimonial-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card" style={{ padding: "36px 40px", background: "#fff", border: "1px solid var(--line)", borderRadius: 20, minWidth: "100%" }}>
              <div style={{ color: "var(--gold)", fontSize: 18, marginBottom: 14 }}>{"★".repeat(5)}</div>
              <p style={{ fontSize: 18, lineHeight: 1.6, fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink-2)" }}>"{t.quote}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 22, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: "var(--navy-900)", color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 }}>{t.name[0]}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                  <div style={{ color: "var(--ink-3)", fontSize: 12.5 }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 18, alignItems: "center" }}>
        <button onClick={prev} style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--bg-3)", display: "grid", placeItems: "center" }} aria-label="Previous"><Icon name="arrow" size={14} style={{ transform: "rotate(180deg)" }} /></button>
        {testimonials.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} style={{ width: idx === i ? 24 : 8, height: 8, borderRadius: 4, background: idx === i ? "var(--maroon)" : "var(--line-2)", transition: "all .3s", padding: 0 }} aria-label={`Slide ${i + 1}`} />
        ))}
        <button onClick={next} style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--bg-3)", display: "grid", placeItems: "center" }} aria-label="Next"><Icon name="arrow" size={14} /></button>
      </div>
    </div>
  );
};

/* Company logo domains — Clearbit API */
const COMPANY_DOMAINS = {
  "TCS": "tcs.com", "Infosys": "infosys.com", "Wipro": "wipro.com",
  "Cognizant": "cognizant.com", "Zoho": "zoho.com", "HCL": "hcltech.com",
  "Capgemini": "capgemini.com", "Mindtree": "ltimindtree.com",
  "L&T": "larsentoubro.com", "Bosch": "bosch.com", "Hexaware": "hexaware.com",
  "Mahindra": "mahindra.com", "TVS Motors": "tvsmotor.com",
  "Hyundai": "hyundai.com", "Tech Mahindra": "techmahindra.com",
  "Accenture": "accenture.com", "Mu Sigma": "mu-sigma.com",
  "Freshworks": "freshworks.com", "Fractal": "fractal.ai",
  "Tessolve": "tessolve.com", "Renesas": "renesas.com",
  "ZS": "zs.com", "TI": "ti.com", "Tiger Analytics": "tigeranalytics.com",
  "Amazon": "amazon.com", "Google": "google.com", "Microsoft": "microsoft.com",
  "IBM": "ibm.com", "Deloitte": "deloitte.com", "Samsung": "samsung.com",
  "Tata Motors": "tatamotors.com", "Sutherland": "sutherlandglobal.com",
  "Temenos": "temenos.com", "CGI": "cgi.com", "NTT Data": "nttdata.com",
};

const CompanyLogo = ({ name, height = 32, showName = false, style: extStyle = {} }) => {
  const domain = COMPANY_DOMAINS[name];
  const sources = domain ? [
    `https://logo.clearbit.com/${domain}`,
    `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
  ] : [];
  const [idx, setIdx] = useState(0);
  const abbr = name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const src = sources[idx];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 5, ...extStyle }}>
      {src
        ? <img
            src={src}
            alt={name}
            height={height}
            style={{ maxWidth: height * 3.5, objectFit: "contain", display: "block", borderRadius: 4 }}
            onError={() => setIdx(i => i + 1)}
          />
        : <div style={{
            width: height, height: height, borderRadius: 8,
            background: "var(--bg-3)", display: "grid", placeItems: "center",
            fontFamily: "var(--font-display)", fontWeight: 800,
            fontSize: height * 0.38, color: "var(--ink-3)", flexShrink: 0,
          }}>{abbr}</div>
      }
      {showName && <span style={{ fontSize: 11, fontWeight: 600, color: "var(--ink-3)", textAlign: "center", lineHeight: 1.3 }}>{name}</span>}
    </div>
  );
};

/* Recruiter logo carousel */
const RecruiterCarousel = ({ names }) => {
  const doubled = [...names, ...names];
  return (
    <div className="recruiter-carousel">
      <div className="recruiter-carousel-track">
        {doubled.map((n, i) => (
          <div key={i} className="recruiter-carousel-item" title={n}>
            <CompanyLogo name={n} height={32} showName={true} />
          </div>
        ))}
      </div>
    </div>
  );
};

Object.assign(window, { Icon, AIImage, Counter, FadeIn, SectionTag, LogoPlaceholder, GoldLine, SectionReveal, AnimatedJourneyLine, TestimonialSlider, RecruiterCarousel, CompanyLogo });
