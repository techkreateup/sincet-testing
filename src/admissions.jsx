/* admissions.jsx — Admissions page */

const AdmissionsPage = ({ go }) => {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", course: "cse", city: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 4000); };
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Admissions 2026</div>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 56, alignItems: "end" }}>
            <div>
              <span className="pill pill-emerald" style={{ background: "rgba(15,164,106,.2)", color: "#7eebc1" }}><Icon name="sparkle" size={11} /> Applications open</span>
              <h1 style={{ marginTop: 14 }}>Your engineering career begins here.</h1>
              <p className="lead">2026 admissions are now open across nine programs. Apply by 15 July, get a response in 7 working days.</p>
              <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
                <button className="btn btn-blue btn-lg">Apply now <Icon name="arrow" size={14} className="btn-arrow" /></button>
                <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}><Icon name="download" size={14} /> Brochure</button>
                <button className="btn btn-wa btn-lg"><Icon name="wa" size={14} /> WhatsApp</button>
              </div>
            </div>
            <div style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 16, padding: 28 }}>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,.6)", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase" }}>Key dates</div>
              {[
                { d: "01 Apr 2026", e: "Applications open" },
                { d: "15 Jul 2026", e: "Application deadline" },
                { d: "30 Jul 2026", e: "Counselling begins" },
                { d: "20 Aug 2026", e: "Academic year starts" },
              ].map(r => (
                <div key={r.d} style={{ display: "flex", justifyContent: "space-between", padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,.08)", color: "#fff" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "rgba(255,255,255,.6)", letterSpacing: ".04em" }}>{r.d}</span>
                  <span style={{ fontWeight: 500, fontSize: 14 }}>{r.e}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <SectionTag>Admission process</SectionTag>
            <h2>Five steps. Seven working days. One offer letter.</h2>
          </div>
          <div className="grid-4">
            {[
              { n: "01", h: "Apply online", b: "Fill the application form. Upload mark sheets and ID.", icon: "file" },
              { n: "02", h: "Document verification", b: "Our admissions team verifies your documents in 48 hrs.", icon: "check" },
              { n: "03", h: "Counselling call", b: "30-min call with admissions counsellor to match program.", icon: "phone" },
              { n: "04", h: "Provisional offer", b: "Offer letter with program, fee and joining date.", icon: "award" },
              { n: "05", h: "Pay & confirm", b: "Pay first instalment to confirm your seat.", icon: "check" },
              { n: "06", h: "Pre-joining kit", b: "Orientation schedule, hostel allocation, transport map.", icon: "sparkle" },
              { n: "07", h: "Campus visit (optional)", b: "Visit before joining. Meet faculty, see labs.", icon: "map" },
              { n: "08", h: "Welcome day", b: "Orientation week, mentor allocation, first-day kit.", icon: "users" },
            ].map(s => (
              <div key={s.n} className="card card-pad" style={{ position: "relative" }}>
                <div style={{ fontFamily: "var(--font-mono)", color: "var(--blue)", fontSize: 12, fontWeight: 600, letterSpacing: ".06em" }}>{s.n}</div>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center", marginTop: 14 }}><Icon name={s.icon} size={20} /></div>
                <h4 style={{ fontSize: 17, fontWeight: 600, marginTop: 16 }}>{s.h}</h4>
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
              <SectionTag>Eligibility</SectionTag>
              <h2 style={{ fontSize: 32, marginTop: 14 }}>Who can apply.</h2>
              <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { p: "UG · B.E. programs", c: "10+2 with Physics, Chemistry & Mathematics. Min. 50% aggregate (45% for SC/ST)." },
                  { p: "UG · TNEA counselling", c: "Eligible candidates allotted through Tamil Nadu Engineering Admissions counselling." },
                  { p: "UG · Management quota", c: "Direct admission under management quota for eligible candidates." },
                  { p: "PG · M.E. programs", c: "B.E./B.Tech in relevant branch with min. 50% aggregate." },
                  { p: "PG · MBA / MCA", c: "Any graduation with min. 50% aggregate. TANCET / CAT score preferred." },
                ].map(r => (
                  <div key={r.p} style={{ borderLeft: "3px solid var(--blue)", padding: "10px 16px", background: "var(--bg-3)", borderRadius: "0 8px 8px 0" }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{r.p}</div>
                    <div style={{ color: "var(--ink-3)", fontSize: 13.5, marginTop: 2 }}>{r.c}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionTag tone="emerald">Documents required</SectionTag>
              <h2 style={{ fontSize: 32, marginTop: 14 }}>What to upload.</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 22 }}>
                {[
                  "10th mark sheet",
                  "12th mark sheet",
                  "Transfer certificate",
                  "Conduct certificate",
                  "Community certificate",
                  "Income certificate",
                  "Aadhaar card",
                  "Passport-size photos (4)",
                  "TNEA allotment order (if applicable)",
                  "Migration certificate (PG)",
                ].map(d => (
                  <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "var(--bg-3)", borderRadius: 8 }}>
                    <Icon name="file" size={14} stroke="var(--blue)" />
                    <span style={{ fontSize: 13.5 }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <SectionTag tone="gold">Fee structure</SectionTag>
            <h2>Transparent fees. No hidden costs.</h2>
            <p>Tuition fee per year, all-inclusive of lab, library and tooling. Hostel and mess fees billed separately.</p>
          </div>
          <div className="grid-3">
            {[
              { tag: "UG · TNEA Quota", amt: "₹65,000", per: "/ year", incl: ["Tuition", "Lab access", "Library", "All certifications"], cta: "Government quota — TNEA allotment", tone: "white" },
              { tag: "UG · Management", amt: "₹1,25,000", per: "/ year", incl: ["Tuition", "Lab access", "Library", "Industry partnerships"], cta: "Most popular — direct admission", tone: "navy", highlight: true },
              { tag: "PG · M.E. / MCA / MBA", amt: "₹85,000", per: "/ year", incl: ["Tuition", "Lab access", "Industry studio", "Career coaching"], cta: "Postgraduate programs", tone: "white" },
            ].map(t => (
              <div key={t.tag} className="card card-pad-lg" style={{
                background: t.highlight ? "var(--navy-900)" : "#fff",
                color: t.highlight ? "#fff" : "inherit",
                border: t.highlight ? 0 : "1px solid var(--line)",
                position: "relative",
              }}>
                {t.highlight && <span style={{ position: "absolute", top: 18, right: 18, background: "var(--emerald)", color: "#fff", fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 999, letterSpacing: ".08em" }}>POPULAR</span>}
                <div style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: t.highlight ? "rgba(255,255,255,.6)" : "var(--ink-3)" }}>{t.tag}</div>
                <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 6 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 44, letterSpacing: "-.03em", color: t.highlight ? "#fff" : "var(--navy-900)" }}>{t.amt}</span>
                  <span style={{ color: t.highlight ? "rgba(255,255,255,.6)" : "var(--ink-3)", fontSize: 14 }}>{t.per}</span>
                </div>
                <p style={{ color: t.highlight ? "rgba(255,255,255,.7)" : "var(--ink-3)", marginTop: 8, fontSize: 13.5 }}>{t.cta}</p>
                <ul style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 10 }}>
                  {t.incl.map(i => (
                    <li key={i} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14, color: t.highlight ? "rgba(255,255,255,.85)" : "var(--ink-2)" }}>
                      <Icon name="check" size={14} stroke={t.highlight ? "#7eebc1" : "var(--emerald)"} /> {i}
                    </li>
                  ))}
                </ul>
                <button className={"btn " + (t.highlight ? "btn-blue" : "btn-primary") + " mt-6"} style={{ width: "100%", justifyContent: "center" }}>Apply for this <Icon name="arrow" size={13} className="btn-arrow" /></button>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 26, padding: 20, background: "var(--bg-3)", borderRadius: 12, display: "flex", alignItems: "center", gap: 14, fontSize: 13.5, color: "var(--ink-3)" }}>
            <Icon name="sparkle" size={18} stroke="var(--emerald)" />
            <span>Hostel fee ₹65,000/year (incl. mess). Transport ₹18,000–28,000/year by route. Easy 4-instalment payment plan available.</span>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <SectionTag>Scholarships</SectionTag>
            <h2>If you earn it, we'll back you.</h2>
          </div>
          <div className="grid-4">
            {[
              { h: "Merit Scholarship", a: "Up to 100%", b: "For top scorers in 12th or TNEA rank holders." },
              { h: "Sports Excellence", a: "Up to 50%", b: "State / national-level players in any sport." },
              { h: "Need-based aid", a: "Up to 75%", b: "Income-linked support for deserving candidates." },
              { h: "First-generation", a: "Up to 40%", b: "For first-graduate students from rural backgrounds." },
            ].map(s => (
              <div key={s.h} className="card card-hover card-pad">
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center" }}><Icon name="award" size={20} /></div>
                <h4 style={{ fontSize: 17, marginTop: 16, fontWeight: 600 }}>{s.h}</h4>
                <div style={{ fontFamily: "var(--font-display)", color: "var(--emerald)", fontWeight: 700, fontSize: 22, marginTop: 6 }}>{s.a}</div>
                <p className="text-muted text-small mt-2">{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <SectionTag tone="gold">Parent FAQ</SectionTag>
            <h2>Questions parents ask, most.</h2>
          </div>
          <div className="grid-2" style={{ gap: 18 }}>
            {[
              { q: "Is the campus safe for girls?", a: "Yes. 24×7 surveillance, separate hostels, women's safety cell, and a zero-tolerance anti-ragging policy." },
              { q: "How do I track my child's academic progress?", a: "Parent portal with attendance, marks, and weekly faculty notes. Mid-semester report sent home." },
              { q: "What if my child needs counselling support?", a: "Full-time student counsellor on campus. Mental wellness drop-in sessions every Wednesday." },
              { q: "How is placement support structured?", a: "Dedicated training cell from Year 2. Mock interviews, aptitude prep, soft-skills track and a 320-recruiter network." },
              { q: "Are scholarships available?", a: "Yes, four scholarship categories cover merit, sports, need-based and first-generation students." },
              { q: "Can fees be paid in instalments?", a: "Yes. We support 4-instalment plans per semester, with no additional interest." },
            ].map(f => (
              <div key={f.q} className="card card-pad">
                <div style={{ display: "flex", alignItems: "start", gap: 12 }}>
                  <div style={{ width: 26, height: 26, borderRadius: "50%", background: "var(--navy-900)", color: "#fff", display: "grid", placeItems: "center", flexShrink: 0, fontFamily: "var(--font-display)", fontSize: 14, fontWeight: 700 }}>?</div>
                  <div>
                    <h4 style={{ fontSize: 16, fontWeight: 600 }}>{f.q}</h4>
                    <p className="text-muted mt-2" style={{ fontSize: 14, lineHeight: 1.6 }}>{f.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: "start" }}>
            <div>
              <SectionTag tone="emerald">Admission enquiry</SectionTag>
              <h2 style={{ fontSize: 36, marginTop: 14 }}>Talk to admissions.</h2>
              <p className="text-muted mt-4" style={{ fontSize: 15.5 }}>Drop your details. Our counsellor will call you within 24 hours with a complete program plan tailored to your interest.</p>
              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 14 }}>
                {[
                  { i: "phone", l: "Call admissions", v: "+91 4365 235 555" },
                  { i: "wa", l: "WhatsApp", v: "+91 99445 67890" },
                  { i: "mail", l: "Email", v: "admissions@sincet.ac.in" },
                ].map(c => (
                  <div key={c.l} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={c.i} size={18} /></div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".06em", color: "var(--ink-3)", textTransform: "uppercase" }}>{c.l}</div>
                      <div style={{ fontWeight: 600, fontSize: 15 }}>{c.v}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <form className="form" onSubmit={onSubmit}>
              {submitted && (
                <div style={{ background: "var(--emerald-soft)", color: "var(--emerald)", padding: 14, borderRadius: 10, marginBottom: 18, display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 600 }}>
                  <Icon name="check" size={16} /> Thank you. Our counsellor will call you within 24 hours.
                </div>
              )}
              <div className="form-row">
                <div className="form-field"><label>Full name *</label><input required placeholder="e.g. Arjun Kumar" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} /></div>
                <div className="form-field"><label>Phone number *</label><input required placeholder="+91 ..." value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} /></div>
              </div>
              <div className="form-row">
                <div className="form-field"><label>Email *</label><input required type="email" placeholder="you@email.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} /></div>
                <div className="form-field"><label>City</label><input placeholder="e.g. Nagapattinam" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} /></div>
              </div>
              <div className="form-row full">
                <div className="form-field"><label>Course interested *</label>
                  <select value={formData.course} onChange={e => setFormData({ ...formData, course: e.target.value })}>
                    {DEPARTMENTS.map(d => <option key={d.key} value={d.key}>{d.name}</option>)}
                  </select>
                </div>
              </div>
              <div className="form-row full">
                <div className="form-field"><label>Message</label><textarea placeholder="Anything you'd like our counsellor to know in advance" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} /></div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center", marginTop: 4 }}>Submit enquiry <Icon name="arrow" size={14} className="btn-arrow" /></button>
              <p style={{ fontSize: 12, color: "var(--ink-3)", textAlign: "center", marginTop: 14 }}>By submitting you agree to be contacted by SINCET admissions team.</p>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { AdmissionsPage });
