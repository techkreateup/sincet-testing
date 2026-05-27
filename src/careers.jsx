/* careers.jsx — Careers / Faculty Recruitment page */

const CareersPage = ({ go }) => {
  const openings = [
    { id: "FAC-2025-01", title: "Assistant Professor — Computer Science & Engineering", dept: "CSE", type: "Regular", posted: "01 Sep 2025", qual: "M.E./M.Tech in CSE or related field. PhD preferred. Min. 2 years teaching/industry experience." },
    { id: "FAC-2025-02", title: "Assistant Professor — Artificial Intelligence & Data Science", dept: "AI&DS", type: "Regular", posted: "01 Sep 2025", qual: "M.E./M.Tech in AI, DS, or CSE. PhD preferred. Experience in ML/DL research or industry." },
    { id: "FAC-2025-03", title: "Assistant Professor — Electronics & Communication Engineering", dept: "ECE", type: "Regular", posted: "15 Aug 2025", qual: "M.E./M.Tech in ECE or related field. PhD preferred. Specialisation in VLSI/Embedded/Wireless." },
    { id: "FAC-2025-04", title: "Assistant Professor — Electrical & Electronics Engineering", dept: "EEE", type: "Regular", posted: "15 Aug 2025", qual: "M.E./M.Tech in EEE or Power Systems. PhD preferred. Experience in power/renewable energy." },
    { id: "FAC-2025-05", title: "Assistant Professor — Mechanical Engineering", dept: "MECH", type: "Regular", posted: "01 Aug 2025", qual: "M.E./M.Tech in Mechanical or related field. PhD preferred. Specialisation in CAD/CAM/Robotics." },
    { id: "FAC-2025-06", title: "Assistant Professor — Information Technology", dept: "IT", type: "Regular", posted: "01 Aug 2025", qual: "M.E./M.Tech in IT or CSE. PhD preferred. Experience in Cloud/Networks/Web Technologies." },
    { id: "FAC-2025-07", title: "Assistant Professor — Mathematics", dept: "S&H", type: "Regular", posted: "14 Mar 2025", qual: "M.Sc. Mathematics with Ph.D or Ph.D pursuing. Min. 2 years teaching experience." },
    { id: "FAC-2025-08", title: "Assistant Professor — Physics", dept: "S&H", type: "Regular", posted: "14 Mar 2025", qual: "M.Sc. Physics with Ph.D or Ph.D pursuing. Min. 2 years teaching experience." },
    { id: "FAC-2025-09", title: "Assistant Professor — English", dept: "S&H", type: "Regular", posted: "14 Mar 2025", qual: "M.A. English with Ph.D or Ph.D pursuing. Excellent communication skills required." },
    { id: "FAC-2025-10", title: "Associate Professor — Computer Science & Engineering", dept: "CSE", type: "Regular", posted: "01 Mar 2025", qual: "Ph.D in CSE or related field. Min. 5 years teaching experience. Publications in SCI/Scopus." },
    { id: "FAC-2025-11", title: "Associate Professor — Mechanical Engineering", dept: "MECH", type: "Regular", posted: "01 Mar 2025", qual: "Ph.D in Mechanical or related field. Min. 5 years teaching experience. Research publications required." },
    { id: "FAC-2025-12", title: "Professor — Computer Science & Engineering", dept: "CSE", type: "Regular", posted: "01 Feb 2025", qual: "Ph.D in CSE. Min. 10 years teaching experience with significant research publications and grants." },
    { id: "FAC-2025-13", title: "Lab Instructor — Electronics Lab", dept: "ECE", type: "Contract", posted: "20 Jan 2025", qual: "B.E./B.Tech in ECE. Hands-on experience with lab instruments, embedded systems and microcontrollers." },
    { id: "FAC-2025-14", title: "Lab Instructor — Computer Lab", dept: "CSE", type: "Contract", posted: "20 Jan 2025", qual: "B.E./B.Tech in CSE/IT. Proficiency in programming languages, system administration." },
  ];

  const deptColors = { CSE: "blue", "AI&DS": "navy", ECE: "emerald", EEE: "gold", MECH: "blue", IT: "navy", "S&H": "blue" };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Careers</div>
          <h1>Teach. Research. Lead. Join SINCET.</h1>
          <p className="lead">We are looking for passionate faculty who want to shape the next generation of engineers. Open positions across all departments — regular and contract roles.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="bento">
            <div className="b b-4 dark">
              <span className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Why teach here</span>
              <h2 style={{ fontSize: 28, color: "#fff", marginTop: 14, lineHeight: 1.3 }}>A campus where faculty thrive as much as students.</h2>
              <p style={{ color: "rgba(255,255,255,.65)", marginTop: 14, fontSize: 14.5, lineHeight: 1.7 }}>
                Competitive pay scales, funded research opportunities, access to state-of-the-art labs, an active publication culture, and a collaborative community of 200+ faculty across disciplines.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 20 }}>
                {["AICTE Pay Scale", "Funded Research", "PhD Support", "Conference Travel", "Industry Tie-ups", "Housing Assistance"].map(t => <span key={t} className="pill pill-dark">{t}</span>)}
              </div>
            </div>
            <div className="b b-4">
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                {[
                  { v: "14", l: "Current openings" },
                  { v: "200+", l: "Faculty strength" },
                  { v: "38+", l: "PhDs on faculty" },
                  { v: "₹6–12 LPA", l: "Assistant Professor range" },
                ].map(s => (
                  <div key={s.l} style={{ padding: "20px 0", borderBottom: "1px solid var(--line)" }}>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 32, letterSpacing: "-.02em" }}>{s.v}</div>
                    <div className="text-muted text-small">{s.l}</div>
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
            <SectionTag>Current Openings</SectionTag>
            <h2>{openings.length} open positions across departments.</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {openings.map(j => (
              <div key={j.id} className="card card-hover" style={{ padding: "22px 28px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 10, marginBottom: 10, flexWrap: "wrap" }}>
                      <span className={"pill pill-" + (deptColors[j.dept] || "blue")}>{j.dept}</span>
                      <span className={"pill " + (j.type === "Regular" ? "pill-blue" : "pill-navy")}>{j.type}</span>
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--ink-3)", alignSelf: "center" }}>Posted: {j.posted}</span>
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 600, marginBottom: 8 }}>{j.title}</h3>
                    <p style={{ fontSize: 13.5, color: "var(--ink-3)", lineHeight: 1.55 }}><strong>Qualification:</strong> {j.qual}</p>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button className="btn btn-ghost btn-sm"><Icon name="download" size={12} /> JD</button>
                    <button className="btn btn-blue btn-sm">Apply <Icon name="arrow" size={12} className="btn-arrow" /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <SectionTag tone="gold">Application Process</SectionTag>
            <h2>How to apply in four steps.</h2>
          </div>
          <div className="grid-4">
            {[
              { n: "01", h: "Download JD", b: "Download the job description PDF for your desired position from the listing above." },
              { n: "02", h: "Prepare Documents", b: "Resume, copies of certificates, publication list, experience letters and passport photo." },
              { n: "03", h: "Send Application", b: "Email your application to hr@sincet.ac.in with the position ID in the subject line." },
              { n: "04", h: "Shortlist & Interview", b: "Shortlisted candidates will be called for a demo lecture and personal interview at campus." },
            ].map(s => (
              <div key={s.n} className="card card-pad">
                <div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 800, color: "var(--blue)", opacity: .25, lineHeight: 1 }}>{s.n}</div>
                <h3 style={{ fontSize: 18, marginTop: 10, fontWeight: 600 }}>{s.h}</h3>
                <p className="text-muted text-small mt-2">{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div style={{ background: "var(--bg-3)", borderRadius: 20, padding: "40px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
            <div>
              <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>HR Contact</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Icon name="mail" size={15} stroke="var(--blue)" /><span style={{ fontSize: 15 }}>hr@sincet.ac.in</span></div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Icon name="phone" size={15} stroke="var(--blue)" /><span style={{ fontSize: 15 }}>+91 73737 65117</span></div>
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}><Icon name="pin" size={15} stroke="var(--blue)" /><span style={{ fontSize: 15 }}>Velankanni Road, Pappakovil, Nagapattinam — 611 102</span></div>
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <p style={{ color: "var(--ink-3)", fontSize: 14, maxWidth: 320, marginBottom: 16 }}>Walk-in interviews are held on the last Saturday of every month, 10 AM – 2 PM, for shortlisted candidates.</p>
              <button className="btn btn-blue">Email Application <Icon name="arrow" size={13} className="btn-arrow" /></button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { CareersPage });
