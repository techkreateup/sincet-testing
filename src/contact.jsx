/* contact.jsx — Contact page */

const ContactPage = ({ go }) => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", course: "cse", city: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const onSubmit = (e) => { e.preventDefault(); setSubmitted(true); setTimeout(() => setSubmitted(false), 4000); };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Contact</div>
          <h1>Talk to us. We'll respond within 24 hours.</h1>
          <p className="lead">Admissions, placements, departments, or just a campus visit — every channel is here.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-4">
            {[
              { i: "phone", h: "Call", v: "+91 4365 235 555", s: "Mon–Sat · 9am–6pm" },
              { i: "wa", h: "WhatsApp", v: "+91 99445 67890", s: "24×7 messaging" },
              { i: "mail", h: "Email", v: "info@sincet.ac.in", s: "Reply within 24 hours" },
              { i: "pin", h: "Visit", v: "Pappakovil, Nagapattinam", s: "Tamil Nadu — 611 102" },
            ].map(c => (
              <div key={c.h} className="card card-hover card-pad" style={{ textAlign: "center" }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center", margin: "0 auto" }}><Icon name={c.i} size={22} /></div>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".12em", color: "var(--ink-3)", textTransform: "uppercase", marginTop: 14 }}>{c.h}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16, marginTop: 6 }}>{c.v}</div>
                <div style={{ fontSize: 12.5, color: "var(--ink-3)", marginTop: 4 }}>{c.s}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: "start" }}>
            <div>
              <SectionTag tone="emerald">Quick enquiry</SectionTag>
              <h2 style={{ fontSize: 36, marginTop: 14 }}>Send a message.</h2>
              <p className="text-muted mt-4" style={{ fontSize: 15.5 }}>Drop your details and what you're trying to find out. We'll route to the right team and respond within 24 hours.</p>
              <div style={{ marginTop: 32, background: "var(--bg-3)", padding: 24, borderRadius: 14 }}>
                <h4 style={{ fontSize: 16, fontWeight: 600 }}>Office hours</h4>
                <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 6, fontSize: 13.5 }}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Mon – Fri</span><span style={{ fontWeight: 600 }}>9:00 am – 6:00 pm</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Saturday</span><span style={{ fontWeight: 600 }}>9:00 am – 1:00 pm</span></div>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>Sunday</span><span style={{ color: "var(--ink-3)" }}>Closed</span></div>
                </div>
              </div>
            </div>
            <form className="form" onSubmit={onSubmit}>
              {submitted && (
                <div style={{ background: "var(--emerald-soft)", color: "var(--emerald)", padding: 14, borderRadius: 10, marginBottom: 18, display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 600 }}>
                  <Icon name="check" size={16} /> Got it. We'll respond within 24 hours.
                </div>
              )}
              <div className="form-row">
                <div className="form-field"><label>Name *</label><input required placeholder="Full name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                <div className="form-field"><label>Phone *</label><input required placeholder="+91 ..." value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
              </div>
              <div className="form-row">
                <div className="form-field"><label>Email *</label><input required type="email" placeholder="you@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div className="form-field"><label>City</label><input placeholder="Your city" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} /></div>
              </div>
              <div className="form-row full">
                <div className="form-field"><label>I'm interested in</label>
                  <select value={form.course} onChange={e => setForm({ ...form, course: e.target.value })}>
                    <option value="admission">Admission enquiry</option>
                    <option value="placement">Placement / recruitment</option>
                    <option value="visit">Campus visit</option>
                    <option value="alumni">Alumni network</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              <div className="form-row full">
                <div className="form-field"><label>Message</label><textarea placeholder="How can we help?" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} /></div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center" }}>Send message <Icon name="arrow" size={14} className="btn-arrow" /></button>
            </form>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <SectionTag>Department contacts</SectionTag>
            <h2>Direct lines to each department.</h2>
          </div>
          <div className="grid-3">
            {DEPARTMENTS.filter(d => d.key !== "sh").map(d => {
              const data = DEPARTMENT_DATA[d.key];
              return (
                <div key={d.key} className="card card-pad">
                  <span className="pill pill-blue">{d.short}</span>
                  <h4 style={{ fontSize: 17, fontWeight: 600, marginTop: 10 }}>{d.name}</h4>
                  <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8, fontSize: 13.5 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--ink-3)" }}>
                      <Icon name="user" size={13} stroke="var(--blue)" /> {data.hod.split("·")[0]}
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--ink-3)" }}>
                      <Icon name="mail" size={13} stroke="var(--blue)" /> {d.key}@sincet.ac.in
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--ink-3)" }}>
                      <Icon name="phone" size={13} stroke="var(--blue)" /> +91 4365 235 {500 + d.key.charCodeAt(0) % 100}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <SectionTag tone="gold">Find us</SectionTag>
            <h2>Located in the heart of Nagapattinam.</h2>
          </div>
          <div style={{ borderRadius: 24, overflow: "hidden", border: "1px solid var(--line)", position: "relative", aspectRatio: "21/9", background: "var(--navy-900)" }}>
            <svg viewBox="0 0 800 340" style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}>
              <defs>
                <pattern id="map-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,.04)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="800" height="340" fill="#0a1a3a" />
              <rect width="800" height="340" fill="url(#map-grid)" />
              <path d="M 0 200 Q 200 180 400 190 T 800 170" stroke="rgba(42,111,219,.4)" strokeWidth="2" fill="none" />
              <path d="M 0 100 Q 200 130 400 120 T 800 140" stroke="rgba(15,164,106,.3)" strokeWidth="1.5" fill="none" />
              <path d="M 100 0 L 200 340 M 400 0 L 380 340 M 600 0 L 620 340" stroke="rgba(255,255,255,.06)" strokeWidth="1" />
              <circle cx="400" cy="170" r="40" fill="rgba(42,111,219,.15)" />
              <circle cx="400" cy="170" r="20" fill="rgba(42,111,219,.35)" />
              <circle cx="400" cy="170" r="8" fill="var(--blue)" />
              <text x="430" y="155" fill="#fff" fontFamily="var(--font-display)" fontSize="14" fontWeight="600">SINCET Campus</text>
              <text x="430" y="172" fill="rgba(255,255,255,.6)" fontFamily="var(--font-mono)" fontSize="11">10.7672°N · 79.8421°E</text>
            </svg>
            <div style={{ position: "absolute", bottom: 18, left: 18, background: "rgba(255,255,255,.95)", padding: "14px 18px", borderRadius: 10, color: "var(--navy-900)" }}>
              <div style={{ fontWeight: 700, fontSize: 14 }}>Sir Issac Newton College of Engineering and Technology</div>
              <div style={{ fontSize: 13, color: "var(--ink-3)", marginTop: 2 }}>Pappakovil · Nagapattinam · Tamil Nadu 611 102</div>
            </div>
            <button className="btn btn-blue btn-sm" style={{ position: "absolute", top: 18, right: 18 }}>Open in Maps <Icon name="arrow" size={11} className="btn-arrow" /></button>
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { ContactPage });
