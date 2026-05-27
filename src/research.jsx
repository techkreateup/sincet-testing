/* research.jsx — Research & Innovation page */

const ResearchPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> Research & Innovation</div>
        <h1>Where engineering meets ideas worth building.</h1>
        <p className="lead">An innovation centre, four research labs, 38 patents, 12 incubated startups — and a steady stream of student-led publications.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="bento">
          <div className="b b-3 dark">
            <span className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Patents · cumulative</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 72, fontWeight: 700, color: "#fff", letterSpacing: "-.04em", marginTop: 8 }}>38</div>
            <p style={{ color: "rgba(255,255,255,.6)", fontSize: 13, marginTop: 8 }}>Filed across 6 departments since 2018.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Publications · 2025</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>142</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>IEEE · Springer · Elsevier journals.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Funded projects</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>₹4.2 Cr</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>DST · AICTE · industry grants (2024-25).</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Startups incubated</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>12</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>Active in the SINCET Innovation Centre.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>Research vision</SectionTag>
          <h2>Applied research that solves real problems.</h2>
          <p>Our research focuses on the engineering problems of the Cauvery delta region — EV systems, coastal infrastructure, smart agriculture, applied AI and renewable energy.</p>
        </div>
        <div className="grid-4">
          {[
            { i: "bolt", h: "EV & Energy systems", b: "Battery thermal, drivetrain, grid integration." },
            { i: "leaf", h: "Smart agriculture", b: "IoT sensors, AI for crop health, water management." },
            { i: "building", h: "Coastal infrastructure", b: "Cyclone-resistant design, flood early-warning." },
            { i: "cpu", h: "Applied AI", b: "Vernacular NLP, computer vision, edge AI." },
          ].map(t => (
            <div key={t.h} className="card card-hover card-pad">
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center" }}><Icon name={t.i} size={20} /></div>
              <h3 style={{ fontSize: 17, marginTop: 16, fontWeight: 600 }}>{t.h}</h3>
              <p className="text-muted text-small mt-2">{t.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Innovation showcase</SectionTag>
          <h2>What students and faculty have built recently.</h2>
        </div>
        <div className="grid-3">
          {[
            { tag: "Patent · 2024", title: "EV battery thermal sleeve", dept: "MECH × EEE", body: "Phase-change cooling jacket extending pack life by 22%." },
            { tag: "Smart India Hackathon", title: "Coastal flood early-warning", dept: "CIVIL × IT", body: "Edge sensors + ML predicting storm surge 4 hours ahead." },
            { tag: "Startup · Incubated", title: "Pratham Learn", dept: "CSE × MBA", body: "AI tutor for Tamil-medium rural schools — 12K active learners." },
            { tag: "IEEE Publication", title: "Low-power LoRa health monitor", dept: "ECE", body: "Vital-signs wearable for remote villages, 6-month battery life." },
            { tag: "Industry brief · Bosch", title: "Predictive maintenance dashboard", dept: "EEE × CSE", body: "On-device anomaly detection deployed on factory floor." },
            { tag: "DST Funded · ₹38L", title: "Solar-powered desalination", dept: "MECH × CIVIL", body: "Low-cost desalination unit for coastal villages." },
          ].map((p, i) => (
            <div key={p.title} className="card card-hover" style={{ overflow: "hidden" }}>
              <AIImage label={"Project · " + p.title} aspect="16/10" tone={["navy", "blue", "emerald", "light"][i % 4]} src={["https://sincet.ac.in/images/news_and_events/ece.jpeg","https://sincet.ac.in/images/news_and_events/college.jpg","https://sincet.ac.in/images/news_and_events/datascience.jpeg","https://sincet.ac.in/images/news_and_events/ece2.jpeg","https://sincet.ac.in/images/news_and_events/TECH.jpeg","https://sincet.ac.in/images/news_and_events/agri.jpeg"][i]} style={{ borderRadius: 0 }} />
              <div className="card-pad">
                <span className="pill pill-blue">{p.tag}</span>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginTop: 14 }}>{p.title}</h3>
                <p className="text-muted text-small mt-2">{p.body}</p>
                <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 14, fontFamily: "var(--font-mono)", letterSpacing: ".06em" }}>{p.dept}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>Innovation centre</SectionTag>
          <h2>A maker-space that runs all year.</h2>
        </div>
        <div className="grid-2" style={{ gap: 48, alignItems: "center" }}>
          <AIImage label="SINCET Innovation Centre · maker space" aspect="4/3" tone="blue" src="https://sincet.ac.in/images/news_and_events/coe.jpg" />
          <div>
            <p style={{ fontSize: 16.5, color: "var(--ink-3)", lineHeight: 1.7 }}>The SINCET Innovation Centre is a 5,000 sq.ft maker-space open 24×7 to students. PCB fabrication, 3D printing, electronics bay, robotics arena, woodworking — and a board of mentors from industry on speed dial.</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 28 }}>
              {[
                { v: "5K sq.ft", l: "Maker-space" },
                { v: "12", l: "Active startups" },
                { v: "₹2.4 Cr", l: "Seed funding raised" },
                { v: "60+", l: "Projects shipped" },
              ].map(s => (
                <div key={s.l} style={{ padding: "16px 0", borderBottom: "1px solid var(--line)" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28, letterSpacing: "-.02em" }}>{s.v}</div>
                  <div className="text-muted text-small">{s.l}</div>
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
          <SectionTag tone="emerald">Hackathons & competitions</SectionTag>
          <h2>Where students stress-test their ideas.</h2>
        </div>
        <div className="grid-4">
          {[
            { e: "TechSpark", d: "Annual flagship hackathon — 48 hrs, ₹3L pool", n: "2025" },
            { e: "Smart India Hackathon", d: "National-level, 8 SINCET teams qualified", n: "2025" },
            { e: "IEEE Project Contest", d: "Final-year project showcase", n: "2025" },
            { e: "Robotics Open", d: "Inter-college robotics championship", n: "2025" },
          ].map(t => (
            <div key={t.e} className="card card-pad">
              <span className="eyebrow" style={{ color: "var(--blue)" }}>{t.n}</span>
              <h3 style={{ fontSize: 18, marginTop: 6, fontWeight: 600 }}>{t.e}</h3>
              <p className="text-muted text-small mt-2">{t.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { ResearchPage });
