/* utility.jsx — Downloads · Notice Board · Policies · Tweaks panel */

const DownloadsPage = ({ go }) => {
  const sections = [
    { h: "Brochures", items: [
      { n: "Institutional brochure 2026", size: "8.4 MB", type: "PDF" },
      { n: "Placement brochure 2025", size: "12.2 MB", type: "PDF" },
      { n: "Recruiter brochure 2026", size: "4.6 MB", type: "PDF" },
      { n: "Department brochures (zip)", size: "32 MB", type: "ZIP" },
    ]},
    { h: "Syllabus", items: [
      { n: "B.E. CSE — full syllabus", size: "2.1 MB", type: "PDF" },
      { n: "B.E. AI&DS — full syllabus", size: "1.8 MB", type: "PDF" },
      { n: "B.E. ECE — full syllabus", size: "2.4 MB", type: "PDF" },
      { n: "B.E. MECH — full syllabus", size: "2.6 MB", type: "PDF" },
      { n: "B.E. EEE — full syllabus", size: "2.2 MB", type: "PDF" },
      { n: "All PG syllabi (zip)", size: "12 MB", type: "ZIP" },
    ]},
    { h: "Application & admission", items: [
      { n: "Application form 2026", size: "320 KB", type: "PDF" },
      { n: "Admission process guide", size: "1.4 MB", type: "PDF" },
      { n: "Hostel admission form", size: "280 KB", type: "PDF" },
      { n: "Transport route map 2026", size: "2.8 MB", type: "PDF" },
    ]},
    { h: "Academic", items: [
      { n: "Academic calendar 2026-27", size: "640 KB", type: "PDF" },
      { n: "Examination timetable", size: "320 KB", type: "PDF" },
      { n: "Code of conduct", size: "480 KB", type: "PDF" },
    ]},
    { h: "Compliance & accreditation", items: [
      { n: "NAAC SSR document", size: "26 MB", type: "PDF" },
      { n: "NBA accreditation certificates", size: "4.2 MB", type: "PDF" },
      { n: "AICTE approval letter", size: "1.8 MB", type: "PDF" },
      { n: "Anna University affiliation", size: "880 KB", type: "PDF" },
      { n: "Mandatory disclosure 2025-26", size: "8.6 MB", type: "PDF" },
      { n: "Audited financial statements", size: "3.2 MB", type: "PDF" },
    ]},
    { h: "Placement reports", items: [
      { n: "Placement report 2025", size: "6.4 MB", type: "PDF" },
      { n: "Placement report 2024", size: "5.8 MB", type: "PDF" },
      { n: "Placement report 2023", size: "5.2 MB", type: "PDF" },
    ]},
    { h: "Newsletters", items: [
      { n: "SINCET Connect — Q1 2026", size: "8.2 MB", type: "PDF" },
      { n: "SINCET Connect — Q4 2025", size: "7.6 MB", type: "PDF" },
      { n: "Alumni magazine 2025", size: "14 MB", type: "PDF" },
    ]},
  ];
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Downloads</div>
          <h1>Everything you might need to download.</h1>
          <p className="lead">Brochures, syllabi, application forms, placement reports and compliance documents — all in one place.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {sections.map(s => (
            <div key={s.h} style={{ marginBottom: 56 }}>
              <h2 style={{ fontSize: 24, marginBottom: 18 }}>{s.h}</h2>
              <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden" }}>
                {s.items.map((it, i) => (
                  <div key={it.n} style={{ display: "grid", gridTemplateColumns: "44px 1fr 100px 120px", gap: 16, padding: "16px 24px", borderBottom: i < s.items.length - 1 ? "1px solid var(--line)" : 0, alignItems: "center" }}>
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: it.type === "PDF" ? "#fee2e2" : "#dbeafe", color: it.type === "PDF" ? "#b91c1c" : "var(--blue)", display: "grid", placeItems: "center", fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700 }}>{it.type}</div>
                    <div style={{ fontWeight: 500, fontSize: 14.5 }}>{it.n}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--ink-3)" }}>{it.size}</div>
                    <button className="btn btn-outline btn-sm" style={{ justifyContent: "center" }}><Icon name="download" size={13} /> Download</button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

const NoticePage = ({ go }) => {
  const notices = [
    { d: "12 May 2026", c: "Admissions", h: "Application deadline extended to 25 July 2026", b: "Following requests from candidates, the application deadline is extended by 10 days." },
    { d: "10 May 2026", c: "Exam", h: "End-semester exam timetable released", b: "Even-semester exams begin 28 May 2026. Hall ticket distribution from 20 May." },
    { d: "08 May 2026", c: "Academic", h: "Revised academic calendar 2026-27 published", b: "Updated calendar with industry studio dates. Available on the downloads page." },
    { d: "05 May 2026", c: "Holiday", h: "College closed on 15 May (Buddha Purnima)", b: "All academic and administrative offices closed. Hostel mess will be open." },
    { d: "02 May 2026", c: "Event", h: "Spectrum 2026 cultural fest registration open", b: "Inter-college fest 12-14 August. Online registration open till 30 June." },
    { d: "28 Apr 2026", c: "Admissions", h: "Hostel admission process opens", b: "Hostel application form available for new admissions. Submit before 30 June." },
    { d: "25 Apr 2026", c: "Important", h: "Anti-ragging committee — orientation session", b: "Mandatory session for all new students on 25 August. Failure to attend means re-attendance." },
    { d: "20 Apr 2026", c: "Academic", h: "Industry studio Year 3 brief announced", b: "Briefs from Bosch, TVS Motors, Zoho — assignment to students after 20 May." },
    { d: "15 Apr 2026", c: "Placement", h: "Pre-placement talks calendar published", b: "20 companies confirmed for July 2026. Mandatory attendance for Year 4 students." },
    { d: "10 Apr 2026", c: "Event", h: "TechSpark 2026 hackathon — registration", b: "48-hour inter-college hackathon on 8-9 June. ₹3L prize pool. Register by 30 May." },
  ];
  const [filter, setFilter] = useState("all");
  const cats = ["all", "Admissions", "Exam", "Academic", "Event", "Holiday", "Placement", "Important"];
  const filtered = filter === "all" ? notices : notices.filter(n => n.c === filter);
  const colors = { Admissions: "blue", Exam: "navy", Academic: "blue", Event: "emerald", Holiday: "gold", Placement: "blue", Important: "navy" };
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Notice Board</div>
          <h1>Latest updates from the office.</h1>
          <p className="lead">Circulars, exam updates, holidays, events and important announcements — chronologically.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 28 }}>
            {cats.map(c => (
              <button key={c} className={"btn " + (filter === c ? "btn-primary" : "btn-outline") + " btn-sm"} onClick={() => setFilter(c)}>{c === "all" ? "All notices" : c}</button>
            ))}
          </div>
          <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16 }}>
            {filtered.map((n, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: "130px 120px 1fr 100px", gap: 18, padding: "20px 24px", borderBottom: i < filtered.length - 1 ? "1px solid var(--line)" : 0, alignItems: "center" }}>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 12.5, color: "var(--ink-3)", letterSpacing: ".06em" }}>{n.d}</div>
                <span className={"pill pill-" + (colors[n.c] || "blue")} style={{ justifyContent: "center" }}>{n.c}</span>
                <div>
                  <h4 style={{ fontSize: 16, fontWeight: 600 }}>{n.h}</h4>
                  <p className="text-muted text-small mt-2">{n.b}</p>
                </div>
                <button className="btn btn-ghost btn-sm"><Icon name="file" size={12} /> View</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

const PoliciesPage = ({ go }) => {
  const policies = [
    { i: "shield", h: "Privacy Policy", b: "How we collect, use and protect your data." },
    { i: "file", h: "Terms & Conditions", b: "Terms of use of SINCET website and digital services." },
    { i: "users", h: "Anti-Ragging Policy", b: "Zero-tolerance policy, committee, complaint process." },
    { i: "chat", h: "Grievance Redressal", b: "Student grievance committee, 7-day response SLA." },
    { i: "award", h: "Mandatory Disclosure", b: "AICTE mandatory disclosure 2025-26." },
    { i: "target", h: "IQAC", b: "Internal quality assurance cell — reports & minutes." },
    { i: "chart", h: "NIRF Submission", b: "Annual NIRF data submission — 2024 & 2025." },
    { i: "award", h: "NAAC / NBA", b: "Self-study reports, accreditation certificates." },
    { i: "file", h: "Approvals & Affiliation", b: "AICTE, Anna University and government approvals." },
    { i: "leaf", h: "Gender Equity Policy", b: "Internal complaints committee, sensitisation programmes." },
    { i: "users", h: "Code of Conduct", b: "Student & faculty code of conduct, disciplinary process." },
    { i: "shield", h: "Cyber Security Policy", b: "Acceptable use of IT systems and data security." },
  ];
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Policy & Compliance</div>
          <h1>Policies, governance and compliance documents.</h1>
          <p className="lead">Full transparency on what SINCET commits to — and how we'd handle a complaint if one arose.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="grid-3">
            {policies.map(p => (
              <div key={p.h} className="card card-hover card-pad">
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={p.i} size={20} /></div>
                <h3 style={{ fontSize: 18, fontWeight: 600, marginTop: 16 }}>{p.h}</h3>
                <p className="text-muted text-small mt-2">{p.b}</p>
                <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
                  <button className="btn btn-outline btn-sm">Read policy</button>
                  <button className="btn btn-ghost btn-sm"><Icon name="download" size={11} /> PDF</button>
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
              <SectionTag>Governance</SectionTag>
              <h2 style={{ fontSize: 32, marginTop: 14 }}>How SINCET is run.</h2>
              <p className="text-muted mt-4" style={{ fontSize: 15.5 }}>SINCET is governed by the Newton Educational Trust through a board of governors with academic, industry and alumni representatives.</p>
              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
                {[
                  { h: "Board of Governors", n: "9 members" },
                  { h: "Academic Council", n: "18 members" },
                  { h: "Board of Studies", n: "9 departments" },
                  { h: "IQAC", n: "12 members" },
                  { h: "Anti-Ragging Committee", n: "8 members" },
                  { h: "Internal Complaints Committee", n: "7 members" },
                ].map(c => (
                  <div key={c.h} style={{ display: "flex", justifyContent: "space-between", padding: 16, background: "var(--bg-3)", borderRadius: 10 }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{c.h}</div>
                    <span className="pill pill-blue">{c.n}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionTag tone="emerald">Quick links</SectionTag>
              <h2 style={{ fontSize: 32, marginTop: 14 }}>Most-requested compliance.</h2>
              <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { h: "AICTE EOA 2025-26", t: "PDF · 4.2 MB" },
                  { h: "Anna University affiliation order", t: "PDF · 880 KB" },
                  { h: "NAAC accreditation certificate", t: "PDF · 1.4 MB" },
                  { h: "NBA accreditation — 3 programs", t: "PDF · 2.6 MB" },
                  { h: "NIRF 2025 data", t: "PDF · 3.8 MB" },
                  { h: "Audited financials 2024-25", t: "PDF · 3.2 MB" },
                ].map(l => (
                  <a key={l.h} href="#" className="card card-pad" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px" }} onClick={e => e.preventDefault()}>
                    <div>
                      <div style={{ fontSize: 14.5, fontWeight: 600 }}>{l.h}</div>
                      <div style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--ink-3)", marginTop: 2 }}>{l.t}</div>
                    </div>
                    <Icon name="download" size={16} stroke="var(--blue)" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { DownloadsPage, NoticePage, PoliciesPage });
