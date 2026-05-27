/* about.jsx — About page */

const AboutPage = ({ go }) => (
  <>
    <section className="page-hero">
      <video autoPlay muted loop playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.38 }}>
        <source src="uploads/campus-promo.mp4" type="video/mp4" />
      </video>
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> About SINCET</div>
        <h1>Engineering minds. Shaping futures. Since 2009.</h1>
        <p className="lead">A premier engineering institution in the Cauvery delta region — built around outcomes, mentorship and industry alignment.</p>
        <div className="page-hero-meta">
          <div className="item"><div className="v">16</div><div className="l">Years of engineering education</div></div>
          <div className="item"><div className="v">5,400+</div><div className="l">Alumni in industry & research</div></div>
          <div className="item"><div className="v">NAAC A+</div><div className="l">Accreditation grade</div></div>
          <div className="item"><div className="v">38 acres</div><div className="l">Engineering campus</div></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <div>
            <SectionTag>Our story</SectionTag>
            <h2 style={{ fontSize: 44, marginTop: 14 }}>Founded by educators, run for students.</h2>
            <p style={{ color: "var(--ink-3)", marginTop: 18, fontSize: 16.5 }}>SINCET was founded in 2009 by a trust of senior academics and industry leaders with a single ambition — build an engineering college in the Cauvery delta that competes with the best in Tamil Nadu, on outcomes.</p>
            <p style={{ color: "var(--ink-3)", marginTop: 14, fontSize: 16.5 }}>Sixteen years later, we are nine departments, 180+ faculty, 5,400+ alumni, and a 320-company recruiter network — anchored to the same idea: students leave us with a job, a portfolio, and a network.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
              <button className="btn btn-primary">Read the leadership message <Icon name="arrow" size={14} className="btn-arrow" /></button>
              <button className="btn btn-outline">Download annual report</button>
            </div>
          </div>
          <AIImage label="Founders block · Heritage campus" aspect="4/5" tone="navy" src="https://sincet.ac.in/images/news_and_events/college.jpg" />
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="grid-2">
          <div className="card card-pad-lg" style={{ background: "var(--navy-900)", color: "#fff", border: 0 }}>
            <span className="pill pill-dark"><Icon name="eye" size={12} /> Vision</span>
            <h2 style={{ color: "#fff", fontSize: 36, marginTop: 22, letterSpacing: "-.02em" }}>To be the engineering institution that defines what career-ready means.</h2>
            <p style={{ color: "rgba(255,255,255,.7)", marginTop: 18, fontSize: 16 }}>A campus where engineers leave with portfolios, network, certifications and offers — not just degrees.</p>
          </div>
          <div className="card card-pad-lg">
            <span className="pill pill-emerald"><Icon name="target" size={12} /> Mission</span>
            <h2 style={{ fontSize: 32, marginTop: 22, letterSpacing: "-.02em" }}>Build engineers the industry trusts on day one.</h2>
            <ul style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                "Deliver an outcome-based, industry-aligned curriculum",
                "Build mentorship into every faculty role",
                "Embed real industry briefs and internships into every program",
                "Maintain accessible, affordable engineering education in rural Tamil Nadu",
                "Create a placement engine that runs all year",
              ].map(m => (
                <li key={m} style={{ display: "flex", gap: 12, alignItems: "start" }}>
                  <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center", flexShrink: 0, marginTop: 2 }}><Icon name="check" size={13} /></div>
                  <span style={{ fontSize: 15 }}>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Leadership message</SectionTag>
          <h2>A note from the Principal.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 56, alignItems: "start" }}>
          <div>
            <AIImage label="Principal portrait" aspect="3/4" tone="light" src="https://sincet.ac.in/images/news_and_events/college_1.jpg" />
            <div style={{ marginTop: 16 }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>Dr. R. Karthikeyan</div>
              <div style={{ color: "var(--ink-3)", fontSize: 13.5 }}>Principal · M.Tech, PhD (IIT Madras)</div>
            </div>
          </div>
          <div>
            <p style={{ fontSize: 22, lineHeight: 1.5, color: "var(--ink-2)", fontFamily: "var(--font-display)", fontWeight: 500, letterSpacing: "-.015em" }}>"Engineering education is no longer about teaching students how to pass an exam. It is about teaching them how to build, how to work with others, and how to keep learning when the textbook ends."</p>
            <p style={{ color: "var(--ink-3)", fontSize: 15.5, marginTop: 22 }}>At SINCET we treat curriculum, infrastructure and placements as one connected system — because that is how students actually experience them. Our faculty are mentors first, lecturers second. Our labs are workshops, not display cabinets. And our placement cell starts working with you on the day you walk in, not in your final semester.</p>
            <p style={{ color: "var(--ink-3)", fontSize: 15.5, marginTop: 14 }}>If you are considering engineering, come to campus, meet the faculty, talk to current students. The decision you make about where to study for four years is one of the most important you will make. We want it to be an informed one.</p>
            <button className="btn btn-outline mt-6"><Icon name="calendar" size={13} /> Book a meeting with the Principal</button>
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Milestones</SectionTag>
          <h2>Sixteen years, mile by mile.</h2>
        </div>
        <div className="timeline">
          {[
            { y: "2009", h: "Founded", b: "SINCET established by the Newton Educational Trust. Four departments, 240 students, one academic block." },
            { y: "2013", h: "AICTE permanent affiliation", b: "Full AICTE recognition. Programs expanded to seven. First placement drive — 68% placement rate." },
            { y: "2016", h: "Anna University affiliation upgraded", b: "Autonomous status conferred. Second academic block and hostels inaugurated." },
            { y: "2019", h: "NBA accreditation for CSE, ECE, MECH", b: "Three programs accredited by the National Board of Accreditation. Innovation hub inaugurated." },
            { y: "2022", h: "AI & Data Science department", b: "New-age program added. Industry MoUs with Bosch, TVS, Zoho signed." },
            { y: "2024", h: "NAAC A+ accreditation", b: "Awarded NAAC A+ in the institutional reaccreditation cycle. Average package crosses ₹6L." },
            { y: "2025", h: "320-recruiter network", b: "Placement rate hits 98%. Highest offer ₹24.5L. Innovation centre crosses 50 incubated projects." },
          ].map(t => (
            <div key={t.y} className="timeline-row">
              <div className="timeline-year">{t.y}</div>
              <div className="timeline-content">
                <h4>{t.h}</h4>
                <p>{t.b}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Accreditations</SectionTag>
          <h2>Recognised by the bodies that matter.</h2>
        </div>
        <div className="grid-4">
          {[
            { tag: "Accreditation", h: "NAAC A+", b: "Reaccredited 2024 · Valid through 2029" },
            { tag: "Accreditation", h: "NBA Accredited", b: "CSE · ECE · MECH programs" },
            { tag: "Affiliation", h: "Anna University", b: "Affiliated since 2009" },
            { tag: "Approval", h: "AICTE Approved", b: "Permanent · all programs" },
            { tag: "Ranking", h: "NIRF 2025", b: "Ranked in 151-200 band, Engineering" },
            { tag: "Membership", h: "IEEE Student Branch", b: "Active since 2014" },
            { tag: "Membership", h: "ISTE Chapter", b: "All departments" },
            { tag: "Cell", h: "IQAC", b: "Internal quality assurance" },
          ].map(a => (
            <div key={a.h} className="card card-hover card-pad">
              <span className="eyebrow">{a.tag}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name="award" size={20} /></div>
                <h3 style={{ fontSize: 18, fontWeight: 700 }}>{a.h}</h3>
              </div>
              <p className="text-muted text-small mt-4">{a.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="grid-2" style={{ alignItems: "start" }}>
          <div>
            <SectionTag>Campus values</SectionTag>
            <h2 style={{ fontSize: 36, marginTop: 14 }}>The five things we never compromise on.</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
            {[
              { n: "01", h: "Integrity in academics", b: "Open evaluation. Transparent grading. No leniency, no inflation." },
              { n: "02", h: "Mentorship over instruction", b: "Every student gets a faculty mentor — for the full four years." },
              { n: "03", h: "Build, then learn", b: "Hands-on first. Theory follows when there's something to make sense of." },
              { n: "04", h: "Industry, not theory", b: "Every program ends with a real project for a real partner." },
              { n: "05", h: "Inclusion as a policy", b: "Zero-tolerance anti-ragging, gender equity cell, scholarships for need-based admission." },
            ].map(v => (
              <div key={v.n} style={{ display: "grid", gridTemplateColumns: "60px 1fr", gap: 20, padding: "24px 0", borderBottom: "1px solid var(--line)" }}>
                <div style={{ fontFamily: "var(--font-mono)", color: "var(--blue)", fontSize: 13, fontWeight: 600 }}>{v.n}</div>
                <div>
                  <h4 style={{ fontSize: 19, fontWeight: 600 }}>{v.h}</h4>
                  <p className="text-muted mt-2" style={{ fontSize: 14.5 }}>{v.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { AboutPage });
