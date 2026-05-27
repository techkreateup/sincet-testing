/* placements.jsx — Placements page */

const PlacementsPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> Placements</div>
        <h1>A placement engine that runs all year.</h1>
        <p className="lead">320+ recruiters. ₹24.5L highest package. 98% placement rate. The numbers behind a four-year career pipeline.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag tone="emerald">Placement dashboard · 2025</SectionTag>
          <h2>The complete picture.</h2>
        </div>
        <div className="bento">
          <div className="b b-3 dark">
            <span className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Highest package</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 84, fontWeight: 700, color: "#fff", letterSpacing: "-.04em", marginTop: 8 }}>₹24.5<span style={{ fontSize: 36, color: "var(--blue)" }}>L</span></div>
            <p style={{ color: "rgba(255,255,255,.6)", fontSize: 14, marginTop: 14, maxWidth: 280 }}>CSE student placed at US-headquartered SaaS firm, San Francisco.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Average · eligible</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 64, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.04em", marginTop: 8 }}>₹6.8L</div>
            <div style={{ color: "var(--emerald)", fontSize: 13, fontWeight: 600, marginTop: 8 }}>▲ 12% YoY</div>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Placement %</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 64, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.04em", marginTop: 8 }}>98%</div>
            <div style={{ color: "var(--emerald)", fontSize: 13, fontWeight: 600, marginTop: 8 }}>1,142 / 1,168 eligible</div>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Recruiters</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 64, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.04em", marginTop: 8 }}>320+</div>
            <div style={{ color: "var(--emerald)", fontSize: 13, fontWeight: 600, marginTop: 8 }}>42 new in 2025</div>
          </div>
          <div className="b b-6">
            <span className="eyebrow">Package distribution · 2025</span>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 14, marginTop: 22 }}>
              {[
                { r: "₹3–5L", v: 32, c: 348 },
                { r: "₹5–8L", v: 38, c: 432 },
                { r: "₹8–12L", v: 18, c: 198 },
                { r: "₹12–18L", v: 9, c: 102 },
                { r: "₹18L+", v: 3, c: 62 },
              ].map(b => (
                <div key={b.r} style={{ textAlign: "center" }}>
                  <div style={{ height: 100, background: "var(--bg-3)", borderRadius: 6, position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: (b.v * 2.5) + "%", background: "linear-gradient(180deg, var(--blue), var(--blue-deep))" }} />
                  </div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20, marginTop: 10 }}>{b.v}%</div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{b.r}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>n={b.c}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="b b-6">
            <span className="eyebrow">Department-wise breakdown</span>
            <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { d: "Computer Science Engineering", v: 99, p: "₹7.2L" },
                { d: "AI & Data Science", v: 97, p: "₹7.8L" },
                { d: "Information Technology", v: 98, p: "₹6.4L" },
                { d: "Electronics & Communication", v: 96, p: "₹5.8L" },
                { d: "Electrical & Electronics", v: 92, p: "₹5.4L" },
                { d: "Mechanical Engineering", v: 93, p: "₹5.2L" },
                { d: "Civil Engineering", v: 88, p: "₹4.8L" },
              ].map(r => (
                <div key={r.d}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: 13 }}>
                    <span style={{ fontWeight: 500 }}>{r.d}</span>
                    <span style={{ color: "var(--ink-3)" }}>{r.v}% · {r.p}</span>
                  </div>
                  <div style={{ height: 6, background: "var(--bg-3)", borderRadius: 999, overflow: "hidden" }}>
                    <div style={{ width: r.v + "%", height: "100%", background: "linear-gradient(90deg, var(--blue), var(--emerald))" }} />
                  </div>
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
          <SectionTag>Training journey</SectionTag>
          <h2>What we do every year to get you placed.</h2>
        </div>
        <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 24, padding: 36 }}>
          <div className="journey">
            <div className="journey-line" style={{ left: "6%", right: "6%" }} />
            {[
              { n: "Y1", title: "Foundation", body: "Aptitude basics, communication" },
              { n: "Y2", title: "Skill drills", body: "Tool training, certifications" },
              { n: "Y2-3", title: "Aptitude prep", body: "Weekly quant + logical" },
              { n: "Y3", title: "Soft skills", body: "GD, interviews, business writing" },
              { n: "Y3", title: "Internship", body: "8-week summer placement" },
              { n: "Y4", title: "Mock drives", body: "Company-specific simulations" },
              { n: "Y4", title: "Placement", body: "Active drives + offer letters" },
            ].map((s, i) => (
              <div key={s.n} className={"journey-step" + (i < 5 ? " done" : "")}>
                <div className="dot">{s.n}</div>
                <h5>{s.title}</h5>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Top recruiters</SectionTag>
          <h2>Who came to campus in 2025.</h2>
        </div>
        <div className="recruiter-grid">
          {["TCS", "Infosys", "Wipro", "Cognizant", "Zoho", "HCL", "Capgemini", "Mindtree", "L&T", "Bosch", "Hexaware", "Mahindra", "TVS Motors", "Hyundai", "Tech Mahindra", "Accenture", "Mu Sigma", "Freshworks", "Fractal", "Tessolve", "Renesas", "ZS", "TI", "Tiger Analytics"].map(n => (
            <div key={n} className="recruiter-cell">
              <CompanyLogo name={n} height={36} showName={true} />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="emerald">Career development cell</SectionTag>
          <h2>The cell that runs the whole pipeline.</h2>
        </div>
        <div className="grid-4">
          {[
            { i: "users", h: "Soft skills training", b: "Weekly seminars, presentations, business writing labs." },
            { i: "code", h: "Technical training", b: "Stack-specific certifications and tooling workshops." },
            { i: "briefcase", h: "Internship support", b: "Curated internship matching across 60+ partners." },
            { i: "chart", h: "Aptitude training", b: "Quant, logical, verbal — weekly drills with mock tests." },
            { i: "chat", h: "Mock interviews", b: "Company-specific simulations with hiring-manager panels." },
            { i: "sparkle", h: "Resume & portfolio", b: "Personalised resume reviews, GitHub & portfolio audits." },
            { i: "globe", h: "Industry connect", b: "60+ MoUs · live industry talks every Friday." },
            { i: "award", h: "Higher studies prep", b: "GRE, GMAT, IELTS prep for students choosing PG abroad." },
          ].map(t => (
            <div key={t.h} className="card card-hover card-pad">
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={t.i} size={20} /></div>
              <h4 style={{ fontSize: 16, marginTop: 14, fontWeight: 600 }}>{t.h}</h4>
              <p className="text-muted text-small mt-2">{t.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Student testimonials</SectionTag>
          <h2>From the students who walked the path.</h2>
        </div>
        <div className="grid-3">
          {[
            { n: "Karthikeyan R.", r: "Software Engineer · Zoho", b: "The placement training started in Year 2. By the time drives began I had a portfolio and three certifications. Zoho was my first interview." },
            { n: "Priya M.", r: "Data Analyst · Mu Sigma", b: "The AI & DS labs prepared me for everything in interviews. I had four offers and chose the one with the steepest learning curve." },
            { n: "Sundar K.", r: "Design Engineer · TVS Motors", b: "Mechanical engineering at SINCET is hands-on. I worked on an EV thermal sleeve in Year 3 — that project got me hired." },
            { n: "Aishwarya N.", r: "VLSI Engineer · Tessolve", b: "The Cadence-equipped VLSI lab is rare in Tamil Nadu. I shipped tape-out projects in college that most freshers see only at work." },
            { n: "Rohit S.", r: "Cloud Engineer · TCS", b: "AWS certifications are baked into the IT curriculum. I walked into TCS with three certifications and an internship — they didn't even ask for marks." },
            { n: "Lakshmi P.", r: "Product Manager · Freshworks", b: "The MBA program here is designed for engineers. My capstone project turned into my first job, with the same partner company." },
          ].map(t => (
            <div key={t.n} className="card card-pad">
              <div style={{ color: "var(--blue)" }}>
                {[...Array(5)].map((_, i) => <span key={i} style={{ marginRight: 2 }}>★</span>)}
              </div>
              <p style={{ marginTop: 14, fontSize: 15, color: "var(--ink-2)", lineHeight: 1.6, fontFamily: "var(--font-display)", fontWeight: 500 }}>"{t.b}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 22, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "var(--navy-900)", color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14 }}>{t.n[0]}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{t.n}</div>
                  <div style={{ color: "var(--ink-3)", fontSize: 12.5 }}>{t.r}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto" }}>
          <h2 style={{ fontSize: 42 }}>For recruiters: hire the next batch.</h2>
          <p className="text-muted mt-4" style={{ fontSize: 17 }}>Talk to our placement officer about hiring slots, internships and on-campus drives.</p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
            <button className="btn btn-primary btn-lg" onClick={() => go("recruiters")}>For recruiters → <Icon name="arrow" size={14} className="btn-arrow" /></button>
            <button className="btn btn-outline btn-lg"><Icon name="download" size={14} /> Placement brochure 2026</button>
          </div>
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { PlacementsPage });
