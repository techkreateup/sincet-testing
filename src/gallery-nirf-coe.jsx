/* gallery-nirf-coe.jsx — Gallery, NIRF Rankings, Controller of Examinations */

/* ─── Gallery ─── */
const GalleryPage = ({ go }) => {
  const albums = [
    { title: "11th & 12th Graduation Ceremony 2026", count: 6, tone: "navy", year: "2026" },
    { title: "ICRIET International Conference 2026", count: 18, tone: "blue", year: "2026" },
    { title: "Rhythm 2k26 — Cultural & Music Festival", count: 8, tone: "emerald", year: "2026" },
    { title: "Cloud Master's Class — Technical Workshop", count: 4, tone: "light", year: "2026" },
    { title: "ELITE SINCET Programme", count: 4, tone: "navy", year: "2026" },
    { title: "Pongal Celebration 2026", count: 3, tone: "gold", year: "2026" },
    { title: "NAAC Institutional Visit", count: 12, tone: "blue", year: "2025" },
    { title: "Smart India Hackathon — Campus Finals", count: 10, tone: "emerald", year: "2025" },
    { title: "Campus Placement Drives 2025", count: 15, tone: "navy", year: "2025" },
    { title: "Robotics Workshop & Skill Development", count: 9, tone: "blue", year: "2025" },
    { title: "MoU Signing Ceremonies", count: 6, tone: "light", year: "2025" },
    { title: "Annual Sports Day 2025", count: 14, tone: "emerald", year: "2025" },
    { title: "TechSpark Hackathon 2025", count: 20, tone: "navy", year: "2025" },
    { title: "Convocation Ceremony 2025", count: 16, tone: "blue", year: "2025" },
    { title: "Guest Lectures & Seminars", count: 8, tone: "light", year: "2025" },
    { title: "Innovation Council Events", count: 7, tone: "gold", year: "2025" },
    { title: "District Sand Art Competition", count: 5, tone: "blue", year: "2024" },
    { title: "Awareness Campaigns & Outreach", count: 11, tone: "emerald", year: "2024" },
  ];

  const years = ["All", "2026", "2025", "2024"];
  const [filter, setFilter] = useState("All");
  const shown = filter === "All" ? albums : albums.filter(a => a.year === filter);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Gallery</div>
          <h1>Life at SINCET — in pictures.</h1>
          <p className="lead">Convocations, technical fests, cultural events, placements, campus moments and more from the past two years.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", gap: 8, marginBottom: 36, flexWrap: "wrap" }}>
            {years.map(y => (
              <button key={y} className={"btn " + (filter === y ? "btn-primary" : "btn-outline") + " btn-sm"} onClick={() => setFilter(y)}>{y === "All" ? "All Albums" : y}</button>
            ))}
            <span style={{ fontSize: 13, color: "var(--ink-3)", alignSelf: "center", marginLeft: 8 }}>{shown.length} albums</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {shown.map((a, i) => (
              <div key={a.title} className="card card-hover" style={{ overflow: "hidden", cursor: "pointer" }}>
                <AIImage label={a.title} aspect="16/10" tone={a.tone} style={{ borderRadius: 0 }} />
                <div style={{ padding: "18px 22px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span className="pill pill-blue">{a.year}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>{a.count} photos</span>
                  </div>
                  <h3 style={{ fontSize: 15.5, fontWeight: 600, lineHeight: 1.4 }}>{a.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

/* ─── NIRF ─── */
const NIRFPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> NIRF</div>
        <h1>National Institutional Ranking Framework</h1>
        <p className="lead">SINCET participates annually in the NIRF rankings across Engineering, Innovation, and Overall categories — as part of our commitment to transparency and continuous improvement.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>NIRF Submissions</SectionTag>
          <h2>Annual ranking data — all categories.</h2>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {[
            {
              year: "2024–25", items: [
                { cat: "Engineering", doc: "NIRF-2025-Engineering.pdf", size: "2.8 MB" },
                { cat: "Innovation", doc: "NIRF-2025-Innovation.pdf", size: "1.4 MB" },
                { cat: "Overall", doc: "NIRF-2025-Overall.pdf", size: "3.2 MB" },
              ]
            },
            {
              year: "2023–24", items: [
                { cat: "Engineering", doc: "NIRF-2024-Engineering.pdf", size: "2.6 MB" },
                { cat: "Innovation", doc: "NIRF-2024-Innovation.pdf", size: "1.2 MB" },
                { cat: "Overall", doc: "NIRF-2024-Overall.pdf", size: "3.0 MB" },
              ]
            },
            {
              year: "2022–23", items: [
                { cat: "Engineering", doc: "NIRF-2023-Engineering.pdf", size: "2.4 MB" },
                { cat: "Innovation", doc: "NIRF-2023-Innovation.pdf", size: "1.0 MB" },
                { cat: "Overall", doc: "NIRF-2023-Overall.pdf", size: "2.8 MB" },
              ]
            },
            {
              year: "2021–22", items: [
                { cat: "Engineering", doc: "NIRF-2022-Engineering.pdf", size: "2.2 MB" },
              ]
            },
          ].map(g => (
            <div key={g.year}>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 14 }}>NIRF {g.year}</h3>
              <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 14, overflow: "hidden" }}>
                {g.items.map((it, i, arr) => (
                  <div key={it.cat} style={{ display: "grid", gridTemplateColumns: "44px 1fr 140px 140px", gap: 16, padding: "16px 24px", borderBottom: i < arr.length - 1 ? "1px solid var(--line)" : 0, alignItems: "center" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: "#fee2e2", color: "#b91c1c", display: "grid", placeItems: "center", fontFamily: "var(--font-mono)", fontSize: 9, fontWeight: 700, textAlign: "center", lineHeight: 1.2 }}>PDF</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14.5 }}>NIRF Ranking — {it.cat}</div>
                      <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>Academic Year {g.year}</div>
                    </div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--ink-3)" }}>{it.size}</div>
                    <button className="btn btn-outline btn-sm" style={{ justifyContent: "center" }}><Icon name="download" size={13} /> Download</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">NIRF Parameters</SectionTag>
          <h2>What the framework measures.</h2>
        </div>
        <div className="grid-3">
          {[
            { i: "users", h: "Teaching, Learning & Resources", b: "Faculty strength, qualification, student-teacher ratio, infrastructure and library resources.", weight: "30%" },
            { i: "award", h: "Research & Professional Practice", b: "Publications, patents, projects, industry consultancy and professional society memberships.", weight: "30%" },
            { i: "chart", h: "Graduation Outcomes", b: "Pass percentage, placement rate, higher studies progression and median salary.", weight: "20%" },
            { i: "globe", h: "Outreach & Inclusivity", b: "Regional diversity, women enrolment, economically disadvantaged admissions and outreach activities.", weight: "10%" },
            { i: "sparkle", h: "Perception", b: "Academic peer perception, employer perception and public rankings by external bodies.", weight: "10%" },
          ].map(p => (
            <div key={p.h} className="card card-pad">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={p.i} size={20} /></div>
                <span className="pill pill-blue">{p.weight}</span>
              </div>
              <h3 style={{ fontSize: 16, marginTop: 16, fontWeight: 600 }}>{p.h}</h3>
              <p className="text-muted text-small mt-2">{p.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

/* ─── COE (Controller of Examinations) ─── */
const COEPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> COE</div>
        <h1>Controller of Examinations</h1>
        <p className="lead">Examination timetables, hall tickets, results, revaluation forms and all examination-related circulars — all in one place.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="bento">
          <div className="b b-4 dark">
            <span className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Upcoming Examinations</span>
            <h2 style={{ fontSize: 26, color: "#fff", marginTop: 14 }}>April / May 2026 Examination Schedule</h2>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { event: "Project Viva-Voce (All depts)", date: "27 May 2026" },
                { event: "Project Viva-Voce (CSE — additional batch)", date: "29 May 2026" },
                { event: "Practical Examinations", date: "29 May – 04 Jun 2026" },
                { event: "Theory Examinations", date: "05 Jun – 06 Jul 2026" },
              ].map(e => (
                <div key={e.event} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,.1)" }}>
                  <span style={{ color: "rgba(255,255,255,.8)", fontSize: 14 }}>{e.event}</span>
                  <span style={{ color: "#fff", fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 600 }}>{e.date}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="b b-4">
            <span className="eyebrow">Quick Links</span>
            <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { label: "Hall Ticket Download", icon: "download" },
                { label: "Results Portal", icon: "award" },
                { label: "Revaluation Form", icon: "file" },
                { label: "Photocopy Application", icon: "file" },
                { label: "Academic Calendar 2026–27", icon: "bell" },
                { label: "COE Circulars", icon: "bell" },
              ].map(l => (
                <a key={l.label} href="#" className="card card-hover" style={{ display: "flex", gap: 12, alignItems: "center", padding: "12px 16px" }} onClick={e => e.preventDefault()}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={l.icon} size={15} /></div>
                  <span style={{ fontWeight: 500, fontSize: 14.5 }}>{l.label}</span>
                  <Icon name="arrow" size={14} stroke="var(--ink-3)" style={{ marginLeft: "auto" }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>Examination Forms & Documents</SectionTag>
          <h2>Download all official forms.</h2>
        </div>
        <div className="grid-3">
          {[
            { category: "Timetables", docs: [
              { n: "UG Theory Examination Timetable — Jun/Jul 2026", size: "320 KB" },
              { n: "PG Theory Examination Timetable — Jun/Jul 2026", size: "280 KB" },
              { n: "Practical Examination Schedule — Jun 2026", size: "240 KB" },
            ]},
            { category: "Applications", docs: [
              { n: "Revaluation Application Form", size: "180 KB" },
              { n: "Photocopy Application Form", size: "180 KB" },
              { n: "Arrear Examination Application", size: "220 KB" },
            ]},
            { category: "Calendars & Circulars", docs: [
              { n: "Academic Calendar 2026–27", size: "640 KB" },
              { n: "COE Operational Manual", size: "1.2 MB" },
              { n: "Examination Rules & Regulations", size: "480 KB" },
            ]},
          ].map(cat => (
            <div key={cat.category}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 14 }}>{cat.category}</h3>
              <div style={{ background: "var(--bg-3)", borderRadius: 14, overflow: "hidden" }}>
                {cat.docs.map((d, i, arr) => (
                  <div key={d.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 18px", borderBottom: i < arr.length - 1 ? "1px solid var(--line-2)" : 0 }}>
                    <div>
                      <div style={{ fontWeight: 500, fontSize: 13.5, lineHeight: 1.4 }}>{d.n}</div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>{d.size}</div>
                    </div>
                    <button className="btn btn-ghost btn-sm"><Icon name="download" size={13} /></button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Examination Process</SectionTag>
          <h2>Key examination timelines.</h2>
        </div>
        <div className="grid-4">
          {[
            { n: "01", h: "Hall Ticket", b: "Issued 10 days before exam. Download from student portal or collect from department." },
            { n: "02", h: "On-Exam Day", b: "Reach exam hall 30 min early. Original hall ticket and college ID mandatory." },
            { n: "03", h: "Results", b: "Published on the ERP portal within 30 days of last theory examination." },
            { n: "04", h: "Revaluation", b: "Apply within 15 days of results. Forms available at COE office or download above." },
          ].map(s => (
            <div key={s.n} className="card card-pad">
              <div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 800, color: "var(--blue)", opacity: .22, lineHeight: 1 }}>{s.n}</div>
              <h3 style={{ fontSize: 17, marginTop: 10, fontWeight: 600 }}>{s.h}</h3>
              <p className="text-muted text-small mt-2">{s.b}</p>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, background: "var(--bg-3)", borderRadius: 16, padding: "28px 36px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20 }}>
          <div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>COE Office Contact</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="phone" size={14} stroke="var(--blue)" /><span style={{ fontSize: 14 }}>+91 73737 65117</span></div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="pin" size={14} stroke="var(--blue)" /><span style={{ fontSize: 14 }}>Controller of Examinations Office, Admin Block, SINCET Campus</span></div>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}><Icon name="bell" size={14} stroke="var(--blue)" /><span style={{ fontSize: 14 }}>Office Hours: Mon–Fri, 9 AM – 5 PM</span></div>
            </div>
          </div>
          <div>
            <a href="https://sirissacnewtoneducationalinstitutions.in/cms/authentication" target="_blank" rel="noopener" className="btn btn-blue">
              ERP Login Portal <Icon name="arrow" size={13} className="btn-arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { GalleryPage, NIRFPage, COEPage });
