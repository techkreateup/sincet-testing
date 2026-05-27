/* infrastructure.jsx — Infrastructure page */

const InfrastructurePage = ({ go }) => {
  const infraItems = [
    { i: "cpu", h: "Smart classrooms", b: "Connected boards, lecture capture, student response systems.", n: "48", l: "rooms", src: "https://sincet.ac.in/images/news_and_events/skill_lab.jpg" },
    { i: "flask", h: "Laboratories", b: "Department-specific labs with industry-standard tooling.", n: "42", l: "labs", src: "https://sincet.ac.in/images/news_and_events/coe.jpg" },
    { i: "book", h: "Central library", b: "60K volumes, 8K e-resources, IEEE & Springer access.", n: "60K", l: "books", src: "https://sincet.ac.in/images/news_and_events/college.jpg" },
    { i: "sparkle", h: "Innovation centre", b: "Maker-space with PCB fab, 3D printing, robotics.", n: "1", l: "hub", src: "https://sincet.ac.in/images/news_and_events/coes.jpg" },
    { i: "code", h: "Computer centres", b: "Open-access labs, 600+ workstations, 24×7.", n: "600+", l: "workstations", src: "https://sincet.ac.in/images/news_and_events/skill_lapss.jpg" },
    { i: "users", h: "Auditorium", b: "1,200-seat air-conditioned auditorium with HD broadcast.", n: "1,200", l: "seats", src: "https://sincet.ac.in/images/news_and_events/opening_ceremony.jpg" },
    { i: "chat", h: "Seminar halls", b: "Six halls of 150 seats, equipped for hybrid sessions.", n: "6", l: "halls", src: "https://sincet.ac.in/images/news_and_events/one-day-workshop.jpg" },
    { i: "award", h: "Sports facilities", b: "Outdoor & indoor courts, 400m track, gym, pool.", n: "12", l: "venues", src: "https://sincet.ac.in/images/news_and_events/sports_boys.jpg" },
    { i: "home", h: "Hostel facilities", b: "4 hostels, 1,200 beds, mess, common rooms.", n: "1,200", l: "beds", src: "https://sincet.ac.in/images/news_and_events/college_2.jpg" },
    { i: "bus", h: "Transportation", b: "30 buses across 40 routes in Nagapattinam district.", n: "40", l: "routes", src: "https://sincet.ac.in/images/news_and_events/college_3.jpg" },
    { i: "leaf", h: "Medical support", b: "On-campus infirmary + tie-up with two city hospitals.", n: "24×7", l: "support", src: "https://sincet.ac.in/images/news_and_events/college_1.jpg" },
    { i: "shield", h: "Safety & security", b: "CCTV across campus, controlled access, women's safety cell.", n: "24×7", l: "watch", src: "https://sincet.ac.in/images/news_and_events/new-shield.jpg" },
  ];

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Infrastructure</div>
          <h1>A campus engineered for engineers.</h1>
          <p className="lead">Smart classrooms. World-class labs. A living, breathing innovation hub. Everything you need to build, learn and grow.</p>
          <div className="page-hero-meta">
            <div className="item"><div className="v">38</div><div className="l">Acre campus</div></div>
            <div className="item"><div className="v">42</div><div className="l">Active labs</div></div>
            <div className="item"><div className="v">6</div><div className="l">Academic blocks</div></div>
            <div className="item"><div className="v">60K</div><div className="l">Library volumes</div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <SectionTag>Campus facilities</SectionTag>
            <h2>Twelve major facilities. Every one open beyond class hours.</h2>
          </div>
          <div className="grid-3">
            {infraItems.map(t => (
              <div key={t.h} className="card card-hover" style={{ overflow: "hidden" }}>
                <AIImage label={t.h} aspect="16/10" tone={["navy", "blue", "emerald", "light"][infraItems.indexOf(t) % 4]} src={t.src} style={{ borderRadius: 0 }} />
                <div className="card-pad">
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <h3 style={{ fontSize: 18, fontWeight: 600 }}>{t.h}</h3>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, color: "var(--blue)", letterSpacing: "-.02em" }}>{t.n}</div>
                      <div style={{ fontSize: 11, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: ".08em" }}>{t.l}</div>
                    </div>
                  </div>
                  <p className="text-muted text-small mt-2">{t.b}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <SectionTag tone="emerald">Digital campus</SectionTag>
            <h2>Wired for the next decade.</h2>
          </div>
          <div className="grid-3">
            {[
              { i: "cpu", h: "Smart classrooms", b: "Lecture capture in every classroom — replay anytime." },
              { i: "globe", h: "Campus-wide Wi-Fi", b: "10 Gbps backbone. Coverage across every block & hostel." },
              { i: "book", h: "Digital learning resources", b: "LMS, e-library, recorded lectures, IEEE & Springer." },
              { i: "calendar", h: "LMS-ready", b: "Assignments, quizzes, attendance — single sign-on." },
              { i: "chart", h: "Attendance & marks portal", b: "Real-time visibility for students and parents." },
              { i: "chat", h: "Parent communication", b: "Mid-sem reports, attendance alerts, parent portal." },
            ].map(t => (
              <div key={t.h} className="card card-pad">
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={t.i} size={20} /></div>
                <h3 style={{ fontSize: 18, marginTop: 16, fontWeight: 600 }}>{t.h}</h3>
                <p className="text-muted text-small mt-2">{t.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { InfrastructurePage });
