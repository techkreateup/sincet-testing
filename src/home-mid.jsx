/* home-mid.jsx — Placements, Events, Notice Board, Departments, Career Predictor, Journey */

const PlacementHighlights = ({ go }) => (
  <section className="section section-pattern" style={{ background: "var(--cream)", position: "relative" }}>
    <div className="container">
      <SectionReveal>
        <div className="section-head">
          <SectionTag tone="gold">Placements 2025</SectionTag>
          <h2>A placement engine that runs all year, not just on drive day.</h2>
          <GoldLine />
        </div>
      </SectionReveal>
      <div className="bento">
        <div className="b b-3 dark" style={{ padding: 36 }}>
          <span className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Highest package</span>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 72, fontWeight: 700, color: "#fff", letterSpacing: "-.04em", marginTop: 12 }}>₹24.5<span style={{ fontSize: 32, color: "var(--gold)" }}>L</span></div>
          <p style={{ color: "rgba(255,255,255,.6)", maxWidth: 320, marginTop: 14, fontSize: 14 }}>Highest single offer, 2025 batch — CSE student placed at a US-headquartered SaaS firm.</p>
          <div style={{ display: "flex", gap: 6, marginTop: 22 }}>
            <span className="pill pill-dark">CSE</span><span className="pill pill-dark">Product Engineering</span>
          </div>
        </div>
        <div className="b b-3">
          <span className="eyebrow">Placement breakdown</span>
          <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { d: "Computer Science", v: 99, p: "₹7.2L avg" },
              { d: "AI & Data Science", v: 97, p: "₹7.8L avg" },
              { d: "Information Tech.", v: 98, p: "₹6.4L avg" },
              { d: "Electronics & Comm.", v: 96, p: "₹5.8L avg" },
              { d: "Mechanical", v: 93, p: "₹5.2L avg" },
            ].map(r => (
              <div key={r.d}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 13.5 }}>
                  <span style={{ fontWeight: 600 }}>{r.d}</span>
                  <span style={{ color: "var(--ink-3)" }}>{r.v}% · {r.p}</span>
                </div>
                <div style={{ height: 6, background: "var(--bg-3)", borderRadius: 999, overflow: "hidden" }}>
                  <div style={{ width: r.v + "%", height: "100%", background: "linear-gradient(90deg, var(--maroon), var(--gold))" }} />
                </div>
              </div>
            ))}
          </div>
          <button className="btn btn-blue mt-6" onClick={() => go("placements")}>Full placement report <Icon name="arrow" size={13} className="btn-arrow" /></button>
        </div>
        <div className="b b-2">
          <span className="eyebrow">Average package</span>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>₹6.8L</div>
          <div className="trend" style={{ color: "var(--gold)", fontSize: 13, fontWeight: 600, marginTop: 4 }}>▲ 12% vs 2024</div>
        </div>
        <div className="b b-2">
          <span className="eyebrow">Eligible placed</span>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>98%</div>
          <div style={{ color: "var(--gold)", fontSize: 13, fontWeight: 600, marginTop: 4 }}>1,142 of 1,168 students</div>
        </div>
        <div className="b b-2">
          <span className="eyebrow">Multiple offers</span>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 48, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>342</div>
          <div style={{ color: "var(--gold)", fontSize: 13, fontWeight: 600, marginTop: 4 }}>Students with 2+ offers</div>
        </div>
      </div>
      {/* Recruiter logo carousel */}
      <SectionReveal style={{ marginTop: 40 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--ink-4)", marginBottom: 14, textAlign: "center" }}>Trusted by 320+ recruiters</div>
        <RecruiterCarousel names={["TCS", "Infosys", "Wipro", "Cognizant", "Zoho", "HCL", "Capgemini", "Bosch", "L&T", "TVS Motors", "Hyundai", "Accenture", "Freshworks", "Mu Sigma", "Tech Mahindra", "Hexaware"]} />
      </SectionReveal>
    </div>
  </section>
);

const EventsPreview = ({ go }) => {
  const events = [
    { d: "08 JUN", title: "TechSpark 2026 — Inter-college hackathon", body: "48 hours · ₹3L prize pool · 200+ teams", tag: "Technical" },
    { d: "22 JUN", title: "Industry Connect — Recruiter conclave", body: "Talent showcase + panel discussion", tag: "Placement" },
    { d: "05 JUL", title: "Open House — Parents & students", body: "Campus tour, labs walkthrough, faculty Q&A", tag: "Admission" },
    { d: "12 JUL", title: "IEEE Workshop — VLSI Design", body: "Hands-on with Cadence & Synopsys tools", tag: "Workshop" },
  ];
  return (
    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 40, gap: 24 }}>
          <div>
            <SectionTag tone="gold">Events & news</SectionTag>
            <h2 style={{ fontSize: 38, marginTop: 14 }}>Coming up at SINCET</h2>
            <GoldLine />
          </div>
          <button className="btn btn-outline" onClick={() => go("events")}>All events <Icon name="arrow" size={13} className="btn-arrow" /></button>
        </div>
        <div className="grid-4">
          {events.map((e, i) => (
            <FadeIn key={e.title} delay={i * 80}>
              <div className="card card-hover card-pad">
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: ".1em", color: "var(--maroon)" }}>{e.d}</div>
                <h3 style={{ fontSize: 17, fontWeight: 600, marginTop: 10 }}>{e.title}</h3>
                <p className="text-muted text-small mt-2">{e.body}</p>
                <span className="pill pill-maroon mt-4">{e.tag}</span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const NoticeBoardPreview = ({ go }) => {
  const [tab, setTab] = useState("all");
  const notices = [
    { d: "12 May", c: "Admissions", h: "Application deadline extended to 25 July 2026" },
    { d: "10 May", c: "Exam", h: "End-semester exam timetable released" },
    { d: "08 May", c: "Academic", h: "Revised academic calendar 2026-27 published" },
    { d: "05 May", c: "Holiday", h: "College closed on 15 May (Buddha Purnima)" },
    { d: "02 May", c: "Event", h: "Spectrum 2026 cultural fest registration open" },
    { d: "28 Apr", c: "Admissions", h: "Hostel admission process opens" },
  ];
  const tabs = ["all", "Admissions", "Exam", "Event", "Holiday"];
  const filtered = tab === "all" ? notices : notices.filter(n => n.c === tab);
  const catColors = { Admissions: "var(--maroon-soft)", Exam: "var(--gold-soft)", Academic: "var(--bg-3)", Event: "var(--maroon-soft)", Holiday: "var(--gold-soft)" };
  const catText = { Admissions: "var(--maroon)", Exam: "var(--gold-deep)", Academic: "var(--ink-3)", Event: "var(--maroon)", Holiday: "var(--gold-deep)" };
  return (
    <section className="section" style={{ background: "var(--cream)" }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 32, gap: 24, flexWrap: "wrap" }}>
          <div>
            <SectionTag>Notice board</SectionTag>
            <h2 style={{ fontSize: 36, marginTop: 14 }}>Latest from the office</h2>
            <GoldLine />
          </div>
          <button className="btn btn-outline" onClick={() => go("notice")}>View all notices <Icon name="arrow" size={13} className="btn-arrow" /></button>
        </div>
        <div className="notice-tabs">
          {tabs.map(t => <button key={t} className={"notice-tab" + (tab === t ? " active" : "")} onClick={() => setTab(t)}>{t === "all" ? "All" : t}</button>)}
        </div>
        <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, padding: "8px 24px" }}>
          {filtered.map((n, i) => (
            <div key={i} className="notice-item">
              <span className="notice-date">{n.d}</span>
              <span className="notice-cat" style={{ background: catColors[n.c] || "var(--bg-3)", color: catText[n.c] || "var(--ink-3)" }}>{n.c}</span>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: 15, fontWeight: 600 }}>{n.h}</h4>
              </div>
              <button className="btn btn-ghost btn-sm" style={{ flexShrink: 0 }}>View <Icon name="arrow" size={11} /></button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProgramsOverview = ({ go }) => (
  <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 48, gap: 32, flexWrap: "wrap" }}>
        <div>
          <SectionTag>Programs</SectionTag>
          <h2 style={{ fontSize: 42, marginTop: 14, maxWidth: 600 }}>Nine engineering programs. One outcome — career-ready engineers.</h2>
          <GoldLine />
        </div>
        <button className="btn btn-outline" onClick={() => go("departments")}>View all departments <Icon name="arrow" size={14} className="btn-arrow" /></button>
      </div>
      <div className="dept-grid">
        {DEPARTMENTS.slice(0, 6).map((d, i) => (
          <a key={d.key} href="#" className="dept-card" onClick={(e) => { e.preventDefault(); go("department:" + d.key); }}>
            <div className="img">
              <div className="img-tag">{d.short}</div>
              {DEPARTMENT_DATA[d.key] && DEPARTMENT_DATA[d.key].img && <img src={DEPARTMENT_DATA[d.key].img} alt={d.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.65 }} />}
            </div>
            <div className="body">
              <h3>{d.name}</h3>
              <p className="desc">{d.desc}</p>
              <div className="meta">
                <span><b>4 yrs</b> · B.E.</span><span>•</span>
                <span><b>{[120, 60, 60, 60, 60, 60][i]}</b> seats</span>
                <span style={{ marginLeft: "auto", color: "var(--maroon)", fontWeight: 700 }}>View <Icon name="arrow" size={12} /></span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

const CAREER_PATHS = {
  cse: { name: "Computer Science Engineering", paths: [
    { icon: "code", title: "Software Engineer", body: "Web & app development teams", pkg: "₹4.5 – 18 LPA" },
    { icon: "cpu", title: "AI / ML Engineer", body: "Applied ML, MLOps, modelling", pkg: "₹6 – 24 LPA" },
    { icon: "cloud", title: "Cloud Engineer", body: "AWS / Azure infrastructure", pkg: "₹5 – 16 LPA" },
    { icon: "shield", title: "Cybersecurity Analyst", body: "SOC, security, compliance", pkg: "₹5 – 14 LPA" },
  ]},
  aids: { name: "AI & Data Science", paths: [
    { icon: "cpu", title: "AI Engineer", body: "Applied ML, LLM integration", pkg: "₹6 – 22 LPA" },
    { icon: "chart", title: "Data Scientist", body: "Modelling, statistics, ML", pkg: "₹5 – 18 LPA" },
    { icon: "sparkle", title: "GenAI Developer", body: "LLM apps, RAG pipelines", pkg: "₹6 – 20 LPA" },
    { icon: "globe", title: "Data Analyst", body: "BI, SQL, visualisation", pkg: "₹4 – 11 LPA" },
  ]},
  ece: { name: "Electronics & Communication", paths: [
    { icon: "chip", title: "Embedded Engineer", body: "Microcontrollers, firmware", pkg: "₹4 – 12 LPA" },
    { icon: "cpu", title: "VLSI Design Engineer", body: "Chip design, verification", pkg: "₹6 – 22 LPA" },
    { icon: "globe", title: "IoT Engineer", body: "Smart devices, edge systems", pkg: "₹4.5 – 12 LPA" },
    { icon: "layers", title: "Network Engineer", body: "Telecom & 5G infrastructure", pkg: "₹4 – 11 LPA" },
  ]},
  mech: { name: "Mechanical Engineering", paths: [
    { icon: "wrench", title: "Design Engineer", body: "CAD, mechanical systems", pkg: "₹3.5 – 10 LPA" },
    { icon: "cpu", title: "Manufacturing Engineer", body: "Process, quality, lean", pkg: "₹3.5 – 9 LPA" },
    { icon: "bolt", title: "EV Engineer", body: "Battery, drivetrain, BMS", pkg: "₹5 – 14 LPA" },
    { icon: "chip", title: "Automation Engineer", body: "Robotics, PLC, Industry 4.0", pkg: "₹4 – 12 LPA" },
  ]},
  eee: { name: "Electrical & Electronics", paths: [
    { icon: "bolt", title: "Power Engineer", body: "Grid, transmission, utilities", pkg: "₹3.5 – 10 LPA" },
    { icon: "leaf", title: "Renewables Engineer", body: "Solar, wind, storage", pkg: "₹4.5 – 12 LPA" },
    { icon: "chip", title: "Automation Engineer", body: "Industrial controls, SCADA", pkg: "₹4 – 11 LPA" },
    { icon: "cpu", title: "EV Systems Engineer", body: "Battery, charging, drives", pkg: "₹5 – 14 LPA" },
  ]},
  it: { name: "Information Technology", paths: [
    { icon: "code", title: "Full-stack Developer", body: "Web, APIs, frontend & backend", pkg: "₹4 – 16 LPA" },
    { icon: "cloud", title: "DevOps Engineer", body: "CI/CD, containers, infra", pkg: "₹5 – 16 LPA" },
    { icon: "shield", title: "Security Analyst", body: "InfoSec, audits, SOC", pkg: "₹4.5 – 13 LPA" },
    { icon: "layers", title: "Systems Engineer", body: "Servers, networks, SRE", pkg: "₹4 – 11 LPA" },
  ]},
  civil: { name: "Civil Engineering", paths: [
    { icon: "building", title: "Structural Engineer", body: "Buildings, bridges, design", pkg: "₹3.5 – 9 LPA" },
    { icon: "wrench", title: "Construction Manager", body: "Site, planning, execution", pkg: "₹3.5 – 8 LPA" },
    { icon: "globe", title: "Planning Engineer", body: "GIS, urban planning, BIM", pkg: "₹4.5 – 11 LPA" },
    { icon: "leaf", title: "Quantity Surveyor", body: "Cost estimation, contracts", pkg: "₹4 – 10 LPA" },
  ]},
};

const CareerPredictor = () => {
  const [active, setActive] = useState("cse");
  const current = CAREER_PATHS[active];
  return (
    <section className="section" style={{ background: "var(--cream)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Career outcome predictor</SectionTag>
          <h2>Where can each program take you?</h2>
          <p>Pick a department to see the most common career destinations, with package ranges based on the last three placement cycles.</p>
          <GoldLine />
        </div>
        <div className="predictor">
          <div className="predictor-side">
            {Object.entries(CAREER_PATHS).map(([k, v]) => (
              <div key={k} className={"predictor-tab" + (active === k ? " active" : "")} onClick={() => setActive(k)}>
                <span className="code">{k.toUpperCase()}</span>
                <span style={{ flex: 1 }}>{v.name}</span>
                <Icon name="arrow" size={12} />
              </div>
            ))}
          </div>
          <div className="predictor-main">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", flexWrap: "wrap", gap: 16 }}>
              <div>
                <span className="eyebrow">Outcome paths</span>
                <h3 style={{ fontSize: 28, marginTop: 8 }}>{current.name}</h3>
                <p style={{ color: "var(--ink-3)", marginTop: 6, fontSize: 14.5 }}>Four highest-volume career routes from recent batches.</p>
              </div>
            </div>
            <div className="predictor-paths">
              {current.paths.map(p => (
                <div key={p.title} className="path-card">
                  <div className="path-icon"><Icon name={p.icon} size={20} /></div>
                  <div>
                    <h5>{p.title}</h5>
                    <p>{p.body}</p>
                    <span className="pkg">{p.pkg}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const JourneySection = () => {
  const steps = [
    { n: "01", title: "Admission", body: "Apply · interview · enrol", done: true },
    { n: "02", title: "Foundation", body: "Year-1 fundamentals", done: true },
    { n: "03", title: "Skill Building", body: "Tools, labs, certifications" },
    { n: "04", title: "Projects", body: "Real industry briefs" },
    { n: "05", title: "Internships", body: "8-week summer placement" },
    { n: "06", title: "Placement", body: "Drive + interview prep" },
    { n: "07", title: "Alumni Network", body: "Lifelong community" },
  ];
  return (
    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head center">
          <SectionTag tone="gold">Student journey</SectionTag>
          <h2>From day one to dream job — a guided path.</h2>
          <p>A single, sequenced map every SINCET student follows.</p>
          <GoldLine style={{ margin: "14px auto 0" }} />
        </div>
        <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 24, padding: "48px 32px" }}>
          <div className="journey">
            <AnimatedJourneyLine />
            {steps.map(s => (
              <div key={s.n} className={"journey-step" + (s.done ? " done" : "")}>
                <div className="dot">{s.n}</div>
                <h5>{s.title}</h5>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { PlacementHighlights, EventsPreview, NoticeBoardPreview, ProgramsOverview, CAREER_PATHS, CareerPredictor, JourneySection });
