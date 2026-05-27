/* home.jsx — Hero, Marquee, Student Projects, Achievements + HomePage assembler (v2 premium) */

const HeroCarousel = () => {
  const slides = [
    { type: "image", src: "https://sincet.ac.in/images/banner/mainbnr.jpeg", label: "SINCET · CAMPUS 360°", caption: "A learning environment engineered for industry." },
    { type: "video", src: "uploads/campus-promo.mp4", label: "SINCET · CAMPUS TOUR", caption: "38 acres of innovation and learning." },
    { type: "image", src: "https://sincet.ac.in/images/news_and_events/college.jpg", label: "SINCET · CAMPUS LIFE", caption: "World-class facilities for modern engineers." },
    { type: "image", src: "https://sincet.ac.in/images/news_and_events/hack1.jpeg", label: "SINCET · INNOVATION", caption: "Hackathons, research & a thriving tech community." },
  ];
  const [active, setActive] = React.useState(0);
  const vidRef = React.useRef(null);
  React.useEffect(() => {
    const t = setTimeout(() => setActive(a => (a + 1) % slides.length), 3000);
    return () => clearTimeout(t);
  }, [active]);
  React.useEffect(() => {
    if (slides[active].type === "video" && vidRef.current) {
      vidRef.current.currentTime = 0;
      vidRef.current.play().catch(() => {});
    }
  }, [active]);
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {slides.map((s, i) => (
        <div key={i} style={{ position: "absolute", inset: 0, opacity: i === active ? 1 : 0, transition: "opacity .7s ease", pointerEvents: i === active ? "auto" : "none" }}>
          {s.type === "image"
            ? <img src={s.src} alt={s.caption} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
            : <video ref={vidRef} autoPlay muted loop playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}>
                <source src={s.src} type="video/mp4" />
              </video>
          }
          <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "52px 22px 48px", background: "linear-gradient(transparent, rgba(17,13,15,.72))", color: "#fff" }}>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, letterSpacing: ".18em", color: "rgba(255,255,255,.5)" }}>{s.label}</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 19, marginTop: 5, letterSpacing: "-.02em" }}>{s.caption}</div>
          </div>
        </div>
      ))}
      <button onClick={() => setActive(a => (a - 1 + slides.length) % slides.length)} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", zIndex: 10, background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.28)", borderRadius: "50%", width: 34, height: 34, display: "grid", placeItems: "center", cursor: "pointer", color: "#fff", fontSize: 20, lineHeight: 1, backdropFilter: "blur(6px)" }}>‹</button>
      <button onClick={() => setActive(a => (a + 1) % slides.length)} style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", zIndex: 10, background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.28)", borderRadius: "50%", width: 34, height: 34, display: "grid", placeItems: "center", cursor: "pointer", color: "#fff", fontSize: 20, lineHeight: 1, backdropFilter: "blur(6px)" }}>›</button>
      <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 5, zIndex: 10 }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} style={{ width: i === active ? 22 : 6, height: 6, borderRadius: 3, background: i === active ? "#fff" : "rgba(255,255,255,.38)", border: "none", padding: 0, cursor: "pointer", transition: "all .3s ease" }} />
        ))}
      </div>
    </div>
  );
};

const HeroSection = ({ go }) => {
  const [showVideo, setShowVideo] = React.useState(false);
  return (
    <>
      <section className="hero" style={{ position: "relative", overflow: "hidden" }}>
        {/* Animated gradient bg */}
        <div className="hero-shimmer" style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #fff 0%, var(--cream) 25%, rgba(139,31,31,.04) 50%, var(--cream) 75%, #fff 100%)", backgroundSize: "200% 200%", pointerEvents: "none" }} />
        {/* Decorative dots */}
        <div style={{ position: "absolute", top: 60, right: "8%", width: 200, height: 200, backgroundImage: "radial-gradient(circle, var(--line-2) 1px, transparent 1px)", backgroundSize: "18px 18px", opacity: .4, pointerEvents: "none" }} />
        <div className="container" style={{ position: "relative" }}>
          <div className="hero-grid">
            <div>
              <span className="hero-eyebrow" style={{ animation: "fadeInUp .6s cubic-bezier(.22,1,.36,1) .1s both" }}>
                <span className="badge">2026</span>
                Admissions open · Apply by July 15
              </span>
              <h1 style={{ animation: "fadeInUp .7s cubic-bezier(.22,1,.36,1) .2s both" }}>
                Engineering your <span className="accent">future</span> with innovation, skills <span className="ital">&</span> career success.
              </h1>
              <p className="hero-sub" style={{ animation: "fadeInUp .7s cubic-bezier(.22,1,.36,1) .35s both" }}>Industry-focused engineering programs. Smart learning spaces. Placement-driven training. Built for a generation of engineers ready for tomorrow.</p>
              <div className="hero-ctas" style={{ animation: "fadeInUp .7s cubic-bezier(.22,1,.36,1) .45s both" }}>
                <button className="btn btn-blue btn-lg" onClick={() => go("admissions")}>Apply Now <Icon name="arrow" size={15} className="btn-arrow" /></button>
                <button className="btn btn-outline btn-lg"><Icon name="download" size={15} /> Download Brochure</button>
                <button className="btn btn-ghost btn-lg" onClick={() => setShowVideo(true)}><Icon name="play" size={13} /> Watch Campus Tour</button>
                <button className="btn btn-wa btn-lg"><Icon name="wa" size={15} /> WhatsApp Enquiry</button>
              </div>
              <div className="hero-meta" style={{ animation: "fadeInUp .7s cubic-bezier(.22,1,.36,1) .55s both" }}>
                <div className="hero-meta-item"><span className="num"><Counter to={98} suffix="%" /></span><span className="lbl">Placement rate (2025)</span></div>
                <div className="hero-meta-item"><span className="num">₹<Counter to={24.5} decimals={1} suffix=" LPA" /></span><span className="lbl">Highest package</span></div>
                <div className="hero-meta-item"><span className="num"><Counter to={320} suffix="+" /></span><span className="lbl">Recruiter network</span></div>
                <div className="hero-meta-item"><span className="num"><Counter to={9} /></span><span className="lbl">Engineering programs</span></div>
              </div>
            </div>
            <div style={{ position: "relative", animation: "fadeInUp .8s cubic-bezier(.22,1,.36,1) .3s both" }}>
              <div className="hero-visual" style={{ boxShadow: "0 40px 80px -30px rgba(28,24,30,.35)" }}>
                <div className="hero-imageframe">
                  <HeroCarousel />
                </div>
              </div>
              <div className="hero-float-card hero-float-1">
                <div className="label">Live · 2026 Intake</div>
                <span className="val">1,440</span>
                <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 6 }}>Seats across 9 programs</div>
              </div>
              <div className="hero-float-card hero-float-2">
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--gold-soft)", display: "grid", placeItems: "center", color: "var(--gold)" }}><Icon name="award" size={15} /></div>
                  <div className="label" style={{ margin: 0 }}>NAAC A+ · NBA</div>
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--navy-900)" }}>Accredited Excellence</div>
              </div>
              <div className="hero-float-card hero-float-3">
                <div className="label">Top Recruiters</div>
                <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                  {["T", "I", "W", "Z", "+"].map((c, i) => (
                    <div key={i} style={{ width: 28, height: 28, borderRadius: "50%", background: ["var(--maroon)", "var(--gold)", "var(--navy-900)", "#c9a44b", "var(--bg-3)"][i], color: i === 4 ? "var(--navy-900)" : "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 700, fontFamily: "var(--font-display)" }}>{c}</div>
                  ))}
                </div>
                <div style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 8 }}>320+ companies in 2025</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {showVideo && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.88)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(6px)" }} onClick={() => setShowVideo(false)}>
          <div style={{ position: "relative", maxWidth: 900, width: "92vw", borderRadius: 16, overflow: "hidden", boxShadow: "0 40px 80px rgba(0,0,0,.5)" }} onClick={e => e.stopPropagation()}>
            <video autoPlay controls style={{ width: "100%", display: "block" }}>
              <source src="uploads/campus-promo.mp4" type="video/mp4" />
            </video>
            <button onClick={() => setShowVideo(false)} style={{ position: "absolute", top: 12, right: 12, background: "rgba(0,0,0,.6)", border: "none", borderRadius: "50%", width: 38, height: 38, color: "#fff", cursor: "pointer", display: "grid", placeItems: "center", fontSize: 22 }}>×</button>
          </div>
        </div>
      )}
    </>
  );
};

const RecruiterMarquee = () => {
  const names = ["TCS", "Infosys", "Wipro", "Cognizant", "Zoho", "HCL", "Capgemini", "Mindtree", "L&T", "Bosch", "Hexaware", "Mahindra", "TVS", "Hyundai", "Tech Mahindra", "Accenture"];
  const row = [...names, ...names];
  return (
    <div className="marquee">
      <div className="marquee-row">
        {row.map((n, i) => <span key={i} className="marquee-item">{n}<span className="sep" /></span>)}
      </div>
    </div>
  );
};

const StudentProjectsSection = () => {
  const [filter, setFilter] = useState("all");
  const [featured, setFeatured] = useState(0);
  const projects = [
    { tag: "Hackathon Winner · 2025", title: "AgriSense — IoT for paddy fields", dept: "ECE × AI&DS", body: "Soil moisture and pest detection mesh that cut water use by 38%.", domain: "IoT", tech: "Arduino · LoRa · Python · TensorFlow", outcome: "Deployed in 3 farms" },
    { tag: "Patent Filed · 2024", title: "EV battery thermal sleeve", dept: "MECH × EEE", body: "A phase-change cooling jacket extending pack life by 22%.", domain: "EV", tech: "SolidWorks · ANSYS · PCM Materials", outcome: "Patent IN/2024/028" },
    { tag: "Startup · Incubated", title: "Pratham Learn", dept: "CSE × MBA", body: "AI tutor for Tamil-medium rural schools — 12K active learners.", domain: "AI", tech: "React · Node.js · GPT · Firebase", outcome: "12K active users" },
    { tag: "Smart India Hackathon", title: "Coastal flood early warning", dept: "CIVIL × IT", body: "Edge sensors + ML model predicting surge 4 hours ahead.", domain: "ML", tech: "Raspberry Pi · LSTM · Flask · MQTT", outcome: "4hr early warning" },
    { tag: "Industry brief · Bosch", title: "Predictive maintenance dashboard", dept: "EEE × CSE", body: "On-device anomaly detection deployed on factory floor.", domain: "AI", tech: "Edge AI · React · TinyML · Node", outcome: "Deployed at Bosch" },
    { tag: "Research · IEEE", title: "Low-power LoRa health monitor", dept: "ECE", body: "Vital-signs wearable for remote villages — 6-month battery.", domain: "IoT", tech: "LoRa · STM32 · PCB Design · BLE", outcome: "IEEE published" },
  ];
  const domains = ["all", "AI", "IoT", "EV", "ML"];
  const filtered = filter === "all" ? projects : projects.filter(p => p.domain === filter);
  return (
    <section className="section section-pattern" style={{ background: "var(--cream)", position: "relative" }}>
      <div className="container">
        <SectionReveal>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 48, gap: 24, flexWrap: "wrap" }}>
            <div>
              <SectionTag tone="gold">Student projects</SectionTag>
              <h2 style={{ fontSize: 42, marginTop: 14, maxWidth: 600 }}>What our students build — not just learn.</h2>
              <GoldLine />
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {domains.map(d => (
                <button key={d} className={"btn " + (filter === d ? "btn-blue" : "btn-outline") + " btn-sm"} onClick={() => setFilter(d)}>{d === "all" ? "All domains" : d}</button>
              ))}
            </div>
          </div>
        </SectionReveal>
        {/* Featured project card */}
        {filtered.length > 0 && (
          <SectionReveal>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24, background: "#fff", border: "1px solid var(--line)", borderRadius: 24, overflow: "hidden", borderTop: "3px solid var(--gold)" }}>
              <AIImage label={"Featured · " + filtered[0].title} aspect="auto" tone="maroon" src="https://sincet.ac.in/images/news_and_events/projectachievements.jpeg" style={{ borderRadius: 0, minHeight: 280 }} />
              <div style={{ padding: "32px 36px 32px 12px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span className="pill pill-gold" style={{ alignSelf: "start" }}>Featured Project</span>
                <h3 style={{ fontSize: 26, fontWeight: 700, marginTop: 14 }}>{filtered[0].title}</h3>
                <p style={{ color: "var(--ink-3)", marginTop: 8, fontSize: 15 }}>{filtered[0].body}</p>
                <div style={{ display: "flex", gap: 16, marginTop: 16, fontSize: 13 }}>
                  <div><span style={{ color: "var(--ink-4)", fontWeight: 600 }}>Tech:</span> {filtered[0].tech}</div>
                </div>
                <div style={{ display: "flex", gap: 16, marginTop: 8, fontSize: 13 }}>
                  <div><span style={{ color: "var(--ink-4)", fontWeight: 600 }}>Outcome:</span> <span style={{ color: "var(--gold)", fontWeight: 600 }}>{filtered[0].outcome}</span></div>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 18 }}>
                  <span className="pill pill-maroon">{filtered[0].tag}</span>
                  <span className="pill">{filtered[0].dept}</span>
                </div>
              </div>
            </div>
          </SectionReveal>
        )}
        <div className="grid-3">
          {filtered.slice(1).map((p, i) => (
            <FadeIn key={p.title} delay={i * 100}>
              <div className="card card-hover card-gold-accent" style={{ overflow: "hidden" }}>
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <AIImage label={"Project · " + p.title} aspect="16/10" tone={["maroon", "gold", "navy", "dark"][i % 4]} src={["https://sincet.ac.in/images/news_and_events/hack1.jpeg","https://sincet.ac.in/images/news_and_events/hack.jpeg","https://sincet.ac.in/images/news_and_events/TECH.jpeg","https://sincet.ac.in/images/news_and_events/TECH1.jpeg","https://sincet.ac.in/images/news_and_events/intern.jpeg"][i % 5]} style={{ borderRadius: 0 }} />
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "40px 16px 12px", background: "linear-gradient(transparent, rgba(0,0,0,.6))" }}>
                    <span className="pill pill-dark" style={{ fontSize: 10 }}>{p.domain}</span>
                  </div>
                </div>
                <div className="card-pad">
                  <span className="pill pill-maroon" style={{ fontSize: 10 }}>{p.tag}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 600, marginTop: 10 }}>{p.title}</h3>
                  <p className="text-muted text-small mt-2">{p.body}</p>
                  <div style={{ fontSize: 11.5, color: "var(--ink-4)", marginTop: 10 }}>{p.tech}</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--line)" }}>
                    <span style={{ fontSize: 12, fontFamily: "var(--font-mono)", color: "var(--ink-3)", letterSpacing: ".04em" }}>{p.dept}</span>
                    <span style={{ fontSize: 12, color: "var(--gold)", fontWeight: 600 }}>{p.outcome}</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const StudentAchievementsSection = () => {
  const achievements = [
    { icon: "trophy", label: "Hackathon wins", count: "24", detail: "National & inter-college wins in 2025" },
    { icon: "file", label: "Paper presentations", count: "142", detail: "IEEE, Springer, Elsevier journals" },
    { icon: "star", label: "Sports medals", count: "38", detail: "University-level medals in 2025" },
    { icon: "award", label: "Innovation awards", count: "12", detail: "Patent filings and grants received" },
    { icon: "code", label: "Certifications", count: "860", detail: "Industry certifications by students" },
    { icon: "briefcase", label: "Internships", count: "480", detail: "Summer internship completions" },
  ];
  return (
    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <SectionReveal>
          <div className="section-head">
            <SectionTag tone="gold">Student achievements</SectionTag>
            <h2>The proof is in the work our students do.</h2>
            <GoldLine />
          </div>
        </SectionReveal>
        <div className="grid-3" style={{ gap: 14 }}>
          {achievements.map((a, i) => (
            <FadeIn key={a.label} delay={i * 80}>
              <div className="card card-hover card-pad" style={{ display: "flex", alignItems: "start", gap: 18, borderLeft: i < 3 ? "3px solid var(--maroon)" : "3px solid var(--gold)" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: i % 2 === 0 ? "var(--maroon-soft)" : "var(--gold-soft)", color: i % 2 === 0 ? "var(--maroon)" : "var(--gold)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={a.icon} size={24} />
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 36, color: "var(--navy-900)", letterSpacing: "-.03em", lineHeight: 1 }}><Counter to={parseInt(a.count)} suffix={a.count.includes("+") ? "+" : ""} /></div>
                  <h4 style={{ fontSize: 15, fontWeight: 600, marginTop: 6 }}>{a.label}</h4>
                  <p className="text-muted" style={{ fontSize: 12.5, marginTop: 2 }}>{a.detail}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        {/* Testimonial */}
        <SectionReveal style={{ marginTop: 56 }}>
          <TestimonialSlider testimonials={[
            { name: "Karthikeyan R.", role: "Software Engineer · Zoho", quote: "The placement training started in Year 2. By the time drives began I had a portfolio and three certifications. Zoho was my first interview." },
            { name: "Priya M.", role: "Data Analyst · Mu Sigma", quote: "The AI & DS labs prepared me for everything in interviews. I had four offers and chose the one with the steepest learning curve." },
            { name: "Sundar K.", role: "Design Engineer · TVS Motors", quote: "Mechanical engineering at SINCET is hands-on. I worked on an EV thermal sleeve in Year 3 — that project got me hired." },
            { name: "Aishwarya N.", role: "VLSI Engineer · Tessolve", quote: "The Cadence-equipped VLSI lab is rare in Tamil Nadu. I shipped tape-out projects in college that most freshers see only at work." },
          ]} />
        </SectionReveal>
      </div>
    </section>
  );
};

/* HomePage assembler */
const HomePage = ({ go, visitorType }) => (
  <>
    <HeroSection go={go} />
    <RecruiterMarquee />
    <StudentProjectsSection />
    <StudentAchievementsSection />
    <PlacementHighlights go={go} />
    <EventsPreview go={go} />
    <NoticeBoardPreview go={go} />
    <ProgramsOverview go={go} />
    <CareerPredictor />
    <JourneySection />
    <InfraPreview go={go} />
    <ClubsPreview go={go} />
    <ELITEPreview go={go} />
    <ParentConfidenceSection />
    <RecruiterWallSection go={go} />
    <FinalCTA go={go} />
  </>
);

Object.assign(window, { HeroSection, RecruiterMarquee, StudentProjectsSection, StudentAchievementsSection, HomePage });
