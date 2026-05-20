/* recruiters.jsx — For recruiters page */

const RecruitersPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> For Recruiters</div>
        <h1>Hire engineers who've already built something.</h1>
        <p className="lead">SINCET students arrive with portfolios, industry briefs and certifications — not just résumés. Plan your 2026 hiring with us.</p>
        <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
          <button className="btn btn-blue btn-lg">Contact placement cell <Icon name="arrow" size={14} className="btn-arrow" /></button>
          <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}><Icon name="download" size={14} /> Recruiter brochure</button>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Why SINCET</SectionTag>
          <h2>What you'll find different about SINCET graduates.</h2>
        </div>
        <div className="grid-3">
          {[
            { i: "target", h: "Trained, not coached", b: "Build-first studio model. Students arrive with portfolios, not memorised answers." },
            { i: "wrench", h: "Practical projects", b: "Six industry briefs delivered across four years — code, designs, hardware." },
            { i: "chat", h: "Communication", b: "Weekly seminars, presentations, business writing — embedded in curriculum." },
            { i: "code", h: "Technical depth", b: "3+ stack-specific certifications baked into every program." },
            { i: "briefcase", h: "Internship-tested", b: "Mandatory 8-week summer internship before final year." },
            { i: "users", h: "Placement support", b: "Dedicated PoC, 48-hr turnaround, single-window for HR teams." },
          ].map(t => (
            <div key={t.h} className="card card-hover card-pad">
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center" }}><Icon name={t.i} size={20} /></div>
              <h3 style={{ fontSize: 18, marginTop: 16, fontWeight: 600 }}>{t.h}</h3>
              <p className="text-muted text-small mt-2">{t.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="emerald">Talent pool · 2026</SectionTag>
          <h2>Department-wise availability.</h2>
        </div>
        <div className="grid-3">
          {DEPARTMENTS.filter(d => d.key !== "sh").map(d => {
            const data = DEPARTMENT_DATA[d.key];
            return (
              <div key={d.key} className="card card-pad">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                  <div>
                    <span className="pill pill-blue">{d.short}</span>
                    <h4 style={{ fontSize: 17, fontWeight: 600, marginTop: 10 }}>{d.name}</h4>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 32, color: "var(--navy-900)", letterSpacing: "-.02em" }}>{data.seats}</div>
                    <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>students / batch</div>
                  </div>
                </div>
                <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {data.skills.slice(0, 4).map(s => <span key={s} className="pill" style={{ fontSize: 11 }}>{s}</span>)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Hiring process</SectionTag>
          <h2>From first contact to offer rollout.</h2>
        </div>
        <div className="grid-4">
          {[
            { n: "01", h: "Initial discussion", b: "Share JD, headcount, skill matrix." },
            { n: "02", h: "Profile shortlist", b: "We shortlist candidates within 5 working days." },
            { n: "03", h: "Pre-placement talk", b: "Optional company presentation on campus." },
            { n: "04", h: "Drive day", b: "Aptitude, technical, HR rounds — on campus or hybrid." },
            { n: "05", h: "Offer rollout", b: "Joint communication to selected candidates." },
            { n: "06", h: "Onboarding support", b: "Document collection, joining-readiness check." },
            { n: "07", h: "Pre-joining engagement", b: "Industry-readiness training for offered candidates." },
            { n: "08", h: "Feedback loop", b: "Six-month retention check on hired candidates." },
          ].map(s => (
            <div key={s.n} className="card card-pad">
              <div style={{ fontFamily: "var(--font-mono)", color: "var(--blue)", fontSize: 12, fontWeight: 600 }}>{s.n}</div>
              <h4 style={{ fontSize: 16, marginTop: 10, fontWeight: 600 }}>{s.h}</h4>
              <p className="text-muted text-small mt-2">{s.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="grid-2" style={{ gap: 48, alignItems: "start" }}>
          <div>
            <SectionTag tone="gold">Placement calendar 2026</SectionTag>
            <h2 style={{ fontSize: 32, marginTop: 14 }}>Plan your drive.</h2>
            <p className="text-muted mt-4">Three campus drive windows. Continuous off-campus drives. Internship drives every January.</p>
          </div>
          <div className="card card-pad-lg">
            {[
              { d: "Jul 2026", e: "Pre-placement talks open", t: "Active" },
              { d: "Aug – Oct 2026", e: "Window 1 · Dream companies", t: "Tier 1" },
              { d: "Nov – Jan 2027", e: "Window 2 · Mass recruiters", t: "Tier 2" },
              { d: "Feb – Apr 2027", e: "Window 3 · Core companies", t: "Tier 3" },
              { d: "May 2027", e: "Off-campus drives", t: "Rolling" },
            ].map((r, i) => (
              <div key={r.d} style={{ display: "grid", gridTemplateColumns: "140px 1fr 80px", gap: 14, padding: "16px 0", borderBottom: i < 4 ? "1px solid var(--line)" : 0, alignItems: "center" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)", letterSpacing: ".04em" }}>{r.d}</span>
                <span style={{ fontWeight: 500, fontSize: 14 }}>{r.e}</span>
                <span className="pill pill-blue" style={{ justifyContent: "center" }}>{r.t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div style={{ background: "var(--navy-900)", color: "#fff", borderRadius: 24, padding: "56px 48px", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <h2 style={{ color: "#fff", fontSize: 36, maxWidth: 500 }}>Ready to hire from SINCET?</h2>
            <p style={{ color: "rgba(255,255,255,.7)", marginTop: 14, fontSize: 16 }}>Get in touch with our placement officer. Single point of contact, 48-hour turnaround on every drive enquiry.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24 }}>
              {[
                { i: "user", l: "Placement officer", v: "Mr. R. Krishnamurthy" },
                { i: "phone", l: "Direct line", v: "+91 4365 235 510" },
                { i: "mail", l: "Email", v: "placements@sincet.ac.in" },
              ].map(c => (
                <div key={c.l} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 9, background: "rgba(255,255,255,.08)", color: "#fff", display: "grid", placeItems: "center" }}><Icon name={c.i} size={16} /></div>
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: ".06em", color: "rgba(255,255,255,.5)", textTransform: "uppercase" }}>{c.l}</div>
                    <div style={{ fontWeight: 600, fontSize: 15, color: "#fff" }}>{c.v}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <button className="btn btn-blue btn-lg">Schedule a drive <Icon name="arrow" size={14} className="btn-arrow" /></button>
            <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}><Icon name="download" size={14} /> Placement brochure</button>
            <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}>HR contact form</button>
          </div>
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { RecruitersPage });
