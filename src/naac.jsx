/* naac.jsx — NAAC page */

const NAACPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> NAAC</div>
        <h1>NAAC Accredited — B++ Grade</h1>
        <p className="lead">Nationally accredited by the National Assessment and Accreditation Council. Autonomous status granted by UGC and Anna University.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="bento">
          <div className="b b-3 dark">
            <span className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>NAAC Grade</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 80, fontWeight: 800, color: "#fff", letterSpacing: "-.04em", marginTop: 4 }}>B++</div>
            <p style={{ color: "rgba(255,255,255,.6)", fontSize: 13, marginTop: 8 }}>National Assessment and Accreditation Council.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">CGPA Score</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>2.94</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>Out of 4.00 on the NAAC grading scale.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Autonomous Status</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.02em", marginTop: 8 }}>UGC & Anna University</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>Granted autonomous status under UGC Act and Anna University.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Accreditation cycle</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 40, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.02em", marginTop: 8 }}>2nd Cycle</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>Successfully completed 2nd NAAC assessment cycle.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>SSR Criteria Performance</SectionTag>
          <h2>Performance across the seven NAAC criteria.</h2>
        </div>
        <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden" }}>
          {[
            { no: "I", name: "Curricular Aspects", score: "3.10", weight: "150" },
            { no: "II", name: "Teaching-Learning and Evaluation", score: "3.20", weight: "200" },
            { no: "III", name: "Research, Innovations and Extension", score: "2.80", weight: "250" },
            { no: "IV", name: "Infrastructure and Learning Resources", score: "3.00", weight: "100" },
            { no: "V", name: "Student Support and Progression", score: "2.90", weight: "100" },
            { no: "VI", name: "Governance, Leadership and Management", score: "3.00", weight: "100" },
            { no: "VII", name: "Institutional Values and Best Practices", score: "2.80", weight: "100" },
          ].map((c, i, arr) => (
            <div key={c.no} style={{ display: "grid", gridTemplateColumns: "60px 1fr 120px 100px 180px", gap: 16, padding: "18px 28px", borderBottom: i < arr.length - 1 ? "1px solid var(--line)" : 0, alignItems: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 800, color: "var(--blue)" }}>{c.no}</div>
              <div style={{ fontWeight: 500, fontSize: 14.5 }}>{c.name}</div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 18, fontWeight: 700, color: "var(--navy-900)" }}>{c.score}</div>
              <div style={{ fontSize: 12, color: "var(--ink-3)", textAlign: "center" }}>Wt: {c.weight}</div>
              <div style={{ height: 8, background: "var(--bg-3)", borderRadius: 8, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${(parseFloat(c.score) / 4) * 100}%`, background: "var(--blue)", borderRadius: 8 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="grid-2" style={{ gap: 48 }}>
          <div>
            <SectionTag>Accreditation Documents</SectionTag>
            <h2 style={{ marginTop: 14, fontSize: 32 }}>Official certificates & reports.</h2>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { n: "NAAC Accreditation Certificate (2nd Cycle)", size: "1.4 MB" },
                { n: "Self Study Report (SSR)", size: "26 MB" },
                { n: "NAAC Peer Team Visit Report", size: "3.8 MB" },
                { n: "AQAR 2024–25", size: "4.2 MB" },
                { n: "AQAR 2023–24", size: "3.8 MB" },
                { n: "AQAR 2022–23", size: "3.6 MB" },
              ].map(d => (
                <div key={d.n} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "var(--bg-3)", borderRadius: 10 }}>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: 14.5 }}>{d.n}</div>
                    <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>{d.size} · PDF</div>
                  </div>
                  <button className="btn btn-outline btn-sm"><Icon name="download" size={12} /> Download</button>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTag tone="gold">Other Recognitions</SectionTag>
            <h2 style={{ marginTop: 14, fontSize: 32 }}>Additional accreditations & approvals.</h2>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                { h: "NBA Accreditation", b: "National Board of Accreditation — 3 programs accredited.", tag: "Active" },
                { h: "ISO 9001:2015", b: "Quality management system certified by international standards body.", tag: "Certified" },
                { h: "AICTE Approval", b: "Approved by All India Council for Technical Education, New Delhi.", tag: "Annual" },
                { h: "UGC Recognition 2(f)", b: "Recognised under section 2(f) of the UGC Act, 1956.", tag: "Active" },
                { h: "UGC Recognition 12(B)", b: "Recognised under section 12(B) of the UGC Act, 1956.", tag: "Active" },
                { h: "Anna University Affiliation", b: "Affiliated to Anna University, Chennai for all programmes.", tag: "Active" },
              ].map(r => (
                <div key={r.h} style={{ display: "flex", gap: 14, padding: "16px 20px", background: "var(--bg-3)", borderRadius: 10 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                      <div style={{ fontWeight: 600, fontSize: 14.5 }}>{r.h}</div>
                      <span className="pill pill-blue">{r.tag}</span>
                    </div>
                    <div style={{ fontSize: 13, color: "var(--ink-3)" }}>{r.b}</div>
                  </div>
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
          <SectionTag tone="emerald">Peer Team Visit</SectionTag>
          <h2>NAAC Peer Team Visit — Key observations.</h2>
        </div>
        <div className="grid-3">
          {[
            { h: "Strengths", items: ["Strong industry-linked curriculum", "Dedicated placement cell with consistent results", "Active research culture and innovation centre", "Committed and qualified faculty team", "Excellent student support mechanisms"] },
            { h: "Best Practices", items: ["ELITE community bridging industry-academia gap", "Cauvery-region focused research projects", "Mandatory internship in all UG programmes", "Open-source lab for student innovation", "Mentorship programme for first-generation learners"] },
            { h: "Recommendations", items: ["Increase funded research projects", "Expand international collaborations and MoUs", "Strengthen PhD programme across departments", "Enhance e-learning content creation", "Broaden community outreach activities"] },
          ].map(s => (
            <div key={s.h} className="card card-pad">
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 16, color: "var(--navy-900)" }}>{s.h}</h3>
              <ul style={{ paddingLeft: 18, margin: 0 }}>
                {s.items.map(it => (
                  <li key={it} style={{ fontSize: 14, lineHeight: 1.7, color: "var(--ink-2)", marginBottom: 6 }}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { NAACPage });
