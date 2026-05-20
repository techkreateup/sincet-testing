/* alumni.jsx — Alumni page */

const AlumniPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> Alumni</div>
        <h1>5,400 engineers. 18 countries. One alumni network.</h1>
        <p className="lead">The SINCET alumni community is our most enduring asset — and the network you join the day you graduate.</p>
        <div className="page-hero-meta">
          <div className="item"><div className="v">5,400+</div><div className="l">Alumni worldwide</div></div>
          <div className="item"><div className="v">18</div><div className="l">Countries</div></div>
          <div className="item"><div className="v">320+</div><div className="l">Companies</div></div>
          <div className="item"><div className="v">120+</div><div className="l">Active mentors</div></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Alumni stories</SectionTag>
          <h2>Some of the careers built here.</h2>
        </div>
        <div className="grid-3">
          {[
            { n: "Karthikeyan R.", b: "2018 · CSE", r: "Senior Software Engineer · Google, Mountain View", b2: "From a first-generation graduate to working on Google Cloud's load-balancing team — career built on a CSE capstone project in Year 4." },
            { n: "Priya M.", b: "2019 · CSE", r: "Founder, Pratham Learn", b2: "Started Pratham Learn at the SINCET Innovation Centre. Now serving 12K students across Tamil Nadu." },
            { n: "Sundar K.", b: "2017 · MECH", r: "Lead Design Engineer · TVS Motors", b2: "Joined TVS as a campus hire. Leads the chassis design team for the next-gen electric scooter." },
            { n: "Aishwarya N.", b: "2020 · ECE", r: "VLSI Design Engineer · Intel, Bengaluru", b2: "Tape-out experience from college, plus a Cadence-equipped lab. Joined Intel directly out of campus." },
            { n: "Rohit S.", b: "2018 · IT", r: "Engineering Manager · Freshworks, Chennai", b2: "Joined Freshworks as an intern, became an engineering manager in five years. Now mentors current students." },
            { n: "Lakshmi P.", b: "2021 · MBA", r: "Product Manager · Razorpay, Bengaluru", b2: "Pivoted from a B.E. to an MBA at SINCET, then into product management. Capstone partner became first employer." },
          ].map((a, i) => (
            <div key={a.n} className="card card-pad">
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                <div style={{ width: 56, height: 56, borderRadius: "50%", background: ["var(--navy-900)", "var(--blue)", "var(--emerald)"][i % 3], color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 20 }}>{a.n[0]}</div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 16 }}>{a.n}</div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{a.b}</div>
                </div>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: "var(--navy-900)" }}>{a.r}</div>
              <p className="text-muted text-small mt-4" style={{ lineHeight: 1.6 }}>"{a.b2}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Alumni at</SectionTag>
          <h2>Top companies our alumni work at.</h2>
        </div>
        <div className="recruiter-grid">
          {["Google", "Microsoft", "Amazon", "Meta", "Intel", "TCS", "Infosys", "Wipro", "Zoho", "TVS Motors", "Bosch", "Capgemini", "Mu Sigma", "Freshworks", "Razorpay", "L&T", "Mahindra", "ABB"].map(n => (
            <div key={n} className="recruiter-cell">{n}</div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="grid-2" style={{ gap: 48, alignItems: "start" }}>
          <div>
            <SectionTag tone="emerald">Alumni mentorship</SectionTag>
            <h2 style={{ fontSize: 36, marginTop: 14 }}>Give back. Mentor a student.</h2>
            <p className="text-muted mt-4" style={{ fontSize: 15.5 }}>120+ alumni currently mentor students 1:1 — career advice, mock interviews, project reviews and an inside view of industry.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 24 }}>
              {[
                { i: "users", h: "1:1 mentorship", b: "Quarterly check-ins with a mentee from your department." },
                { i: "chat", h: "Mock interviews", b: "Help senior students prep for placement drives." },
                { i: "sparkle", h: "Industry talks", b: "Give a guest lecture on your domain. Virtual or on-campus." },
                { i: "briefcase", h: "Internships", b: "Refer SINCET students for internships at your company." },
              ].map(t => (
                <div key={t.h} style={{ display: "flex", gap: 14, alignItems: "start", padding: 16, background: "var(--bg-3)", borderRadius: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 9, background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name={t.i} size={17} /></div>
                  <div>
                    <h4 style={{ fontSize: 15, fontWeight: 600 }}>{t.h}</h4>
                    <p className="text-muted text-small mt-2">{t.b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="card card-pad-lg">
            <h3 style={{ fontSize: 26, fontWeight: 600 }}>Register as an alumnus</h3>
            <p className="text-muted mt-4">Reconnect with the SINCET community. Get event invites, mentorship opportunities and the annual alumni magazine.</p>
            <form style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }} onSubmit={e => e.preventDefault()}>
              <div className="form-row" style={{ marginBottom: 0 }}>
                <div className="form-field"><label>Full name</label><input placeholder="Your name" /></div>
                <div className="form-field"><label>Batch year</label><input placeholder="e.g. 2018" /></div>
              </div>
              <div className="form-row" style={{ marginBottom: 0 }}>
                <div className="form-field"><label>Department</label>
                  <select>{DEPARTMENTS.map(d => <option key={d.key}>{d.short}</option>)}</select>
                </div>
                <div className="form-field"><label>Current company</label><input placeholder="Where you work" /></div>
              </div>
              <div className="form-field"><label>Email</label><input type="email" placeholder="you@email.com" /></div>
              <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%", justifyContent: "center" }}>Register <Icon name="arrow" size={14} className="btn-arrow" /></button>
            </form>
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>Upcoming alumni events</SectionTag>
          <h2>See you there.</h2>
        </div>
        <div className="grid-3">
          {[
            { d: "18 JUL 2026", h: "Annual Alumni Meet", b: "On-campus reunion + industry panel." },
            { d: "22 SEP 2026", h: "Founders' Day", b: "SINCET turns 17 — global alumni connect." },
            { d: "14 DEC 2026", h: "Alumni Hackathon", b: "Mixed teams of alumni + students." },
          ].map(e => (
            <div key={e.h} className="card card-pad">
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: ".1em", color: "var(--blue)" }}>{e.d}</div>
              <h4 style={{ fontSize: 19, fontWeight: 600, marginTop: 10 }}>{e.h}</h4>
              <p className="text-muted text-small mt-2">{e.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { AlumniPage });
