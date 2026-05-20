/* academics.jsx — Academics page */

const AcademicsPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> Academics</div>
        <h1>An academic system designed around outcomes — not credits.</h1>
        <p className="lead">Outcome-based education, build-first learning, and a four-year sequence engineered to ship career-ready graduates.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Academic philosophy</SectionTag>
          <h2>Three commitments. One academic system.</h2>
        </div>
        <div className="grid-3">
          {[
            { n: "01", h: "Outcome-based", b: "Every course maps to a measurable graduate attribute and a real industry role." },
            { n: "02", h: "Build-first", b: "Theory is justified by a project. Labs and assignments precede lectures, not follow them." },
            { n: "03", h: "Mentor-led", b: "1:18 mentor-student ratio. Weekly one-on-one academic check-ins for every student." },
          ].map(c => (
            <div key={c.n} className="card card-pad-lg">
              <div style={{ fontFamily: "var(--font-mono)", color: "var(--blue)", fontSize: 13, fontWeight: 600 }}>{c.n}</div>
              <h3 style={{ fontSize: 24, marginTop: 14, fontWeight: 600 }}>{c.h}</h3>
              <p className="text-muted mt-2" style={{ fontSize: 15 }}>{c.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="emerald">Learning model</SectionTag>
          <h2>Four years. One career trajectory.</h2>
          <p>A clear sequence of foundation, specialisation, industry exposure and placement readiness.</p>
        </div>
        <div className="grid-4">
          {[
            { y: "Year 1", title: "Foundations", body: "Engineering fundamentals, mathematics, programming, communication.", chips: ["Maths", "Programming", "Drawing", "Communication"] },
            { y: "Year 2", title: "Specialisation", body: "Core subjects of your department. Lab-driven, project-graded.", chips: ["Core subjects", "Tooling", "Mini-projects", "Certifications"] },
            { y: "Year 3", title: "Industry", body: "Industry briefs, summer internship, electives, soft-skills track.", chips: ["Internship", "Live brief", "Electives", "Aptitude"] },
            { y: "Year 4", title: "Career", body: "Capstone project, placement drives, advanced electives, portfolio.", chips: ["Capstone", "Placement", "Portfolio", "Higher studies"] },
          ].map((y, i) => (
            <div key={y.y} className="card card-pad" style={{ background: i === 3 ? "var(--navy-900)" : "#fff", color: i === 3 ? "#fff" : "inherit", border: i === 3 ? 0 : "1px solid var(--line)" }}>
              <span className="eyebrow" style={{ color: i === 3 ? "rgba(255,255,255,.5)" : "var(--ink-3)" }}>{y.y}</span>
              <h3 style={{ fontSize: 22, fontWeight: 600, marginTop: 6, color: i === 3 ? "#fff" : "var(--navy-900)" }}>{y.title}</h3>
              <p className="text-small mt-2" style={{ color: i === 3 ? "rgba(255,255,255,.7)" : "var(--ink-3)" }}>{y.body}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 16 }}>
                {y.chips.map(c => <span key={c} className={"pill " + (i === 3 ? "pill-dark" : "pill-blue")}>{c}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Programs</SectionTag>
          <h2>Undergraduate & postgraduate programs.</h2>
        </div>
        <div className="grid-2" style={{ gap: 36 }}>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 600 }}>UG · Bachelor of Engineering (B.E.) · 4 years</h3>
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
              {DEPARTMENTS.filter(d => d.key !== "mba" && d.key !== "sh").map(d => (
                <div key={d.key} className="card card-pad" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16 }}>B.E. — {d.name}</div>
                    <div style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 2 }}>{d.desc}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span className="pill pill-blue">60 seats</span>
                    <button className="btn btn-ghost btn-sm" onClick={() => go("department:" + d.key)}>View <Icon name="arrow" size={11} className="btn-arrow" /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 600 }}>PG · 2 years</h3>
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { n: "M.E. — Computer Science Engineering", d: "Advanced systems, AI, distributed computing", s: "18 seats" },
                { n: "M.E. — VLSI Design", d: "Chip design, verification, EDA tooling", s: "18 seats" },
                { n: "M.E. — Power Electronics & Drives", d: "EV, renewables, grid systems", s: "18 seats" },
                { n: "M.E. — Structural Engineering", d: "Advanced structures, seismic design", s: "18 seats" },
                { n: "MBA — Business Administration", d: "Analytics, marketing, finance, ops", s: "60 seats" },
                { n: "MCA — Computer Applications", d: "Applied software development", s: "60 seats" },
              ].map(p => (
                <div key={p.n} className="card card-pad" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 18 }}>
                  <div>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16 }}>{p.n}</div>
                    <div style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 2 }}>{p.d}</div>
                  </div>
                  <span className="pill pill-emerald">{p.s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Curriculum highlights</SectionTag>
          <h2>What's actually in the curriculum.</h2>
        </div>
        <div className="bento">
          <div className="b b-4 dark">
            <span className="pill pill-dark">Flagship</span>
            <h3 style={{ fontSize: 26, marginTop: 18, color: "#fff" }}>The Industry Brief Studio</h3>
            <p style={{ color: "rgba(255,255,255,.7)", marginTop: 12, fontSize: 14.5, maxWidth: 460 }}>One semester each year, every student takes on a live brief from a SINCET partner — Bosch, TVS, Zoho or a local startup — graded by the partner team.</p>
            <div style={{ marginTop: 22, display: "flex", gap: 22, color: "rgba(255,255,255,.8)", fontSize: 13 }}>
              <span><b style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "#fff", display: "block" }}>60+</b> Industry partners</span>
              <span><b style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "#fff", display: "block" }}>4</b> Live briefs per student</span>
              <span><b style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "#fff", display: "block" }}>1:1</b> Industry mentor</span>
            </div>
          </div>
          {[
            { icon: "code", h: "Tooling certifications", b: "Each program ends with 3–4 industry-tool certifications baked in." },
            { icon: "users", h: "Soft-skills track", b: "From Year 2: presentations, group dynamics, business writing." },
            { icon: "chart", h: "Aptitude programme", b: "Quant, logical, verbal — weekly drills from semester 3." },
            { icon: "globe", h: "Open electives", b: "Cross-department electives in entrepreneurship, design, language." },
          ].map(c => (
            <div key={c.h} className="b b-2">
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center" }}><Icon name={c.icon} size={20} /></div>
              <h3 style={{ fontSize: 18, marginTop: 16, fontWeight: 600 }}>{c.h}</h3>
              <p className="text-muted text-small mt-2">{c.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="grid-2" style={{ alignItems: "start", gap: 48 }}>
          <div>
            <SectionTag>Academic calendar</SectionTag>
            <h2 style={{ fontSize: 36, marginTop: 14 }}>2026 — at a glance.</h2>
            <p className="text-muted mt-4" style={{ fontSize: 15 }}>Two semesters, four assessment cycles, two industry studios, one summer internship.</p>
            <button className="btn btn-outline mt-6"><Icon name="download" size={13} /> Full academic calendar (PDF)</button>
          </div>
          <div className="card card-pad-lg">
            {[
              { d: "12 Jun 2026", e: "Odd semester begins" },
              { d: "Aug 2026", e: "Cycle test 1 + industry studio 1" },
              { d: "Sep 2026", e: "Mid-semester examination" },
              { d: "Oct 2026", e: "Cycle test 2 + cultural week" },
              { d: "Nov–Dec 2026", e: "End-semester examinations" },
              { d: "Jan 2027", e: "Even semester begins" },
              { d: "May–Jun 2027", e: "Internship + summer term" },
            ].map(r => (
              <div key={r.d} style={{ display: "flex", justifyContent: "space-between", padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--ink-3)", letterSpacing: ".04em", minWidth: 140 }}>{r.d}</span>
                <span style={{ fontWeight: 500, fontSize: 14.5, textAlign: "right" }}>{r.e}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="emerald">Examination system</SectionTag>
          <h2>How students are evaluated.</h2>
        </div>
        <div className="grid-4">
          {[
            { pct: "30%", lbl: "Continuous assessment", body: "Cycle tests, assignments, lab records." },
            { pct: "20%", lbl: "Industry brief", body: "Graded by industry partner mentor." },
            { pct: "10%", lbl: "Attendance & participation", body: "Seminar attendance, lab punctuality." },
            { pct: "40%", lbl: "End-semester exam", body: "University-set paper, OBE-aligned." },
          ].map(s => (
            <div key={s.lbl} className="card card-pad">
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 44, color: "var(--blue)", letterSpacing: "-.03em" }}>{s.pct}</div>
              <h4 style={{ fontSize: 16, marginTop: 8, fontWeight: 600 }}>{s.lbl}</h4>
              <p className="text-muted text-small mt-2">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { AcademicsPage });
