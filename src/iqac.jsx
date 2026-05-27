/* iqac.jsx — IQAC page */

const IQACPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> IQAC</div>
        <h1>Internal Quality Assurance Cell</h1>
        <p className="lead">Driving continuous quality improvement in teaching, learning, research and governance — aligned with NAAC and UGC standards.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="grid-2" style={{ gap: 48, alignItems: "start" }}>
          <div>
            <SectionTag>About IQAC</SectionTag>
            <h2 style={{ marginTop: 14, fontSize: 32 }}>Quality as a culture, not a compliance.</h2>
            <p className="text-muted mt-4" style={{ fontSize: 15.5, lineHeight: 1.75 }}>
              The Internal Quality Assurance Cell (IQAC) at SINCET was established as a post-accreditation quality sustenance measure. Its primary aim is to develop a system for conscious, consistent and catalytic improvement in the overall performance of the institution.
            </p>
            <p className="text-muted mt-4" style={{ fontSize: 15.5, lineHeight: 1.75 }}>
              IQAC channelises all efforts and measures of the institution towards promoting its holistic academic excellence. It acts as a nodal centre for all quality-related activities.
            </p>
          </div>
          <div>
            <div style={{ background: "var(--bg-3)", borderRadius: 16, padding: 28 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Vision & Mission</h3>
              <div style={{ marginBottom: 20 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--blue)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Vision</div>
                <p style={{ fontSize: 14.5, lineHeight: 1.65, color: "var(--ink-2)" }}>To establish state-of-the-art engineering education with high quality in technical, professional and research skills.</p>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: "var(--blue)", letterSpacing: ".1em", textTransform: "uppercase", marginBottom: 8 }}>Mission</div>
                <ul style={{ fontSize: 14.5, lineHeight: 1.8, color: "var(--ink-2)", paddingLeft: 18 }}>
                  <li>Upgrade teaching faculty continuously</li>
                  <li>Establish encouraging learning environments</li>
                  <li>Provide world-class infrastructure</li>
                  <li>Create national and international linkages</li>
                  <li>Develop student character through professional ethics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Functions</SectionTag>
          <h2>What IQAC does every academic year.</h2>
        </div>
        <div className="grid-4">
          {[
            { i: "target", h: "Quality Benchmarks", b: "Establishing quality benchmarks and parameters for various academic and administrative activities." },
            { i: "users", h: "Learner-Centric Environment", b: "Facilitating the creation of a learner-centric environment conducive to quality education." },
            { i: "chart", h: "Feedback Analysis", b: "Collecting and analysing feedback from students, parents, alumni and industry stakeholders." },
            { i: "bell", h: "Quality Circles", b: "Organising inter and intra-institutional workshops, seminars on quality-related themes." },
            { i: "file", h: "AQAR Submission", b: "Preparing and submitting Annual Quality Assurance Reports (AQAR) to NAAC every year." },
            { i: "award", h: "Academic Audit", b: "Conducting periodic academic and administrative audits at department and institutional level." },
            { i: "globe", h: "Best Practices", b: "Documentation and communication of best practices and quality innovations across departments." },
            { i: "sparkle", h: "Outcome Monitoring", b: "Monitoring implementation of approved action plans for the realisation of stated goals." },
          ].map(f => (
            <div key={f.h} className="card card-hover card-pad">
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center" }}><Icon name={f.i} size={20} /></div>
              <h3 style={{ fontSize: 15, marginTop: 14, fontWeight: 600 }}>{f.h}</h3>
              <p className="text-muted text-small mt-2">{f.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Composition</SectionTag>
          <h2>IQAC Members</h2>
        </div>
        <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden" }}>
          {[
            { role: "Chairperson", name: "Principal, SINCET", designation: "Professor & Head of Institution" },
            { role: "Management Representative", name: "Management Nominee", designation: "Newton Educational Trust" },
            { role: "Senior Administrative Officer", name: "Administrative Wing", designation: "Finance, Registry & Administration" },
            { role: "Departmental Heads (×4)", name: "HODs — CSE, ECE, MECH, EEE", designation: "Department Representatives" },
            { role: "Faculty Representatives (×2)", name: "Senior Faculty", designation: "Academic Activities Coordinators" },
            { role: "Student Nominee", name: "Student Representative", designation: "University Rank / SGA President" },
            { role: "Alumni Nominee", name: "Alumni Representative", designation: "Nominated by Alumni Association" },
            { role: "Parent Nominee", name: "Parent Representative", designation: "Nominated by PTA Executive" },
            { role: "Employer Nominee", name: "Industry Representative", designation: "Local Industry Partner" },
            { role: "Industrialist Nominee", name: "Industry Expert", designation: "Domain Expert from Industry" },
            { role: "IQAC Coordinator", name: "Coordinator, IQAC", designation: "Senior Faculty — Academic Planning" },
          ].map((m, i, arr) => (
            <div key={m.role} style={{ display: "grid", gridTemplateColumns: "260px 1fr 1fr", gap: 16, padding: "16px 28px", borderBottom: i < arr.length - 1 ? "1px solid var(--line)" : 0, alignItems: "center" }}>
              <span className="pill pill-blue" style={{ justifyContent: "flex-start" }}>{m.role}</span>
              <div style={{ fontWeight: 500, fontSize: 14.5 }}>{m.name}</div>
              <div style={{ fontSize: 13, color: "var(--ink-3)" }}>{m.designation}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="emerald">Documents & Reports</SectionTag>
          <h2>IQAC Meeting Minutes & AQAR Reports</h2>
        </div>
        <div className="grid-2" style={{ gap: 48 }}>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 18 }}>AQAR Reports</h3>
            <div style={{ background: "var(--bg-3)", borderRadius: 14, overflow: "hidden" }}>
              {[
                { year: "AQAR 2024–25", status: "Submitted", date: "Sep 2025" },
                { year: "AQAR 2023–24", status: "Submitted", date: "Sep 2024" },
                { year: "AQAR 2022–23", status: "Submitted", date: "Sep 2023" },
                { year: "AQAR 2021–22", status: "Submitted", date: "Sep 2022" },
                { year: "AQAR 2020–21", status: "Submitted", date: "Sep 2021" },
              ].map((r, i, arr) => (
                <div key={r.year} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 20px", borderBottom: i < arr.length - 1 ? "1px solid var(--line-2)" : 0 }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14.5 }}>{r.year}</div>
                    <div style={{ fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>{r.date}</div>
                  </div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span className="pill pill-blue">{r.status}</span>
                    <button className="btn btn-ghost btn-sm"><Icon name="download" size={12} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 18 }}>Compliance Documents</h3>
            <div style={{ background: "var(--bg-3)", borderRadius: 14, overflow: "hidden" }}>
              {[
                { n: "AISHE Certificate 2024–25", t: "PDF" },
                { n: "RTI Information", t: "PDF" },
                { n: "Self Declaration with NOC", t: "PDF" },
                { n: "Anna University Affiliation Order", t: "PDF" },
                { n: "AICTE Approval 2025–26", t: "PDF" },
                { n: "National Academic Depository (NAD)", t: "PDF" },
                { n: "UGC Recognition 2(f)", t: "PDF" },
                { n: "UGC Recognition 12(B)", t: "PDF" },
                { n: "International MoU List", t: "PDF" },
              ].map((d, i, arr) => (
                <div key={d.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 20px", borderBottom: i < arr.length - 1 ? "1px solid var(--line-2)" : 0 }}>
                  <div style={{ fontWeight: 500, fontSize: 14 }}>{d.n}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)" }}>{d.t}</span>
                    <button className="btn btn-ghost btn-sm"><Icon name="download" size={12} /></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div style={{ background: "var(--navy-900)", borderRadius: 20, padding: "48px 56px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24 }}>
          <div>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 700, color: "#fff", marginBottom: 10 }}>Quality Policy</div>
            <p style={{ color: "rgba(255,255,255,.7)", fontSize: 15, maxWidth: 560, lineHeight: 1.65 }}>
              SINCET is committed to providing quality education to cater to the challenging needs of society in general and industry in particular by achieving excellence through continuous improvement in teaching, learning, research and governance.
            </p>
          </div>
          <button className="btn btn-blue" onClick={() => go("downloads")}><Icon name="download" size={14} /> Download Quality Policy</button>
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { IQACPage });
