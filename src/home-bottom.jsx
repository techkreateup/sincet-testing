/* home-bottom.jsx — Infra preview, Clubs preview, ELITE preview, Parent, Recruiter wall, Final CTA */

const InfraPreview = ({ go }) => (
  <section className="section" style={{ background: "var(--cream)" }}>
    <div className="container">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 48, gap: 32, flexWrap: "wrap" }}>
        <div>
          <SectionTag tone="gold">Infrastructure</SectionTag>
          <h2 style={{ fontSize: 42, marginTop: 14, maxWidth: 600 }}>A campus engineered for engineers.</h2>
          <GoldLine />
        </div>
        <button className="btn btn-outline" onClick={() => go("infrastructure")}>Explore infrastructure <Icon name="arrow" size={14} className="btn-arrow" /></button>
      </div>
      <div className="bento">
        <div className="b b-4" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden", background: "var(--navy-900)" }}>
            <video autoPlay muted loop playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}>
              <source src="uploads/campus-hero.mp4" type="video/mp4" />
            </video>
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent 55%, rgba(17,13,15,.45))" }} />
          </div>
          <div style={{ padding: 28 }}>
            <h3 style={{ fontSize: 22 }}>The 38-acre campus</h3>
            <p className="text-muted text-small mt-2">Six academic blocks, two hostel complexes, 42 labs, 60K-volume library, innovation hub, sports complex and a 1,200-seat auditorium.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 18, flexWrap: "wrap" }}>
              <button className="btn btn-ghost btn-sm"><Icon name="play" size={12} /> Campus walkthrough</button>
              <button className="btn btn-ghost btn-sm"><Icon name="video" size={12} /> Lab tour</button>
              <button className="btn btn-ghost btn-sm"><Icon name="eye" size={12} /> 360° preview</button>
            </div>
          </div>
        </div>
        <div className="b b-4">
          <div className="grid-2" style={{ gap: 18 }}>
            {[
              { n: "42", l: "Modern labs", icon: "flask" },
              { n: "60K", l: "Library volumes", icon: "book" },
              { n: "1,200", l: "Hostel beds", icon: "home" },
              { n: "12", l: "Sports facilities", icon: "star" },
            ].map(s => (
              <div key={s.l} style={{ padding: "20px 0", borderBottom: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--gold-soft)", color: "var(--gold)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name={s.icon} size={18} /></div>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 28, letterSpacing: "-.03em" }}>{s.n}</div>
                  <div className="text-muted text-small">{s.l}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="b b-3"><AIImage label="Innovation centre" aspect="4/3" tone="maroon" src="https://sincet.ac.in/images/news_and_events/coe.jpg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Innovation centre</h3><p className="text-muted text-small mt-2">Maker-space with PCB fab, 3D printing, electronics & robotics bays.</p></div>
        <div className="b b-3"><AIImage label="Smart classrooms" aspect="4/3" tone="gold" src="https://sincet.ac.in/images/news_and_events/skill_lab.jpg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Smart classrooms</h3><p className="text-muted text-small mt-2">Connected boards, lecture capture, student-response systems.</p></div>
        <div className="b b-3"><AIImage label="Hostels & cafeteria" aspect="4/3" tone="dark" src="https://sincet.ac.in/images/news_and_events/college_2.jpg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Living spaces</h3><p className="text-muted text-small mt-2">1,200 beds across 4 hostels, mess with dietary options, common rooms.</p></div>
        <div className="b b-3"><AIImage label="Sports complex" aspect="4/3" tone="navy" src="https://sincet.ac.in/images/news_and_events/sports_boys.jpg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Sports complex</h3><p className="text-muted text-small mt-2">Outdoor courts, indoor stadium, gym, athletics track.</p></div>
      </div>
    </div>
  </section>
);

const ClubsPreview = ({ go }) => {
  const clubs = [
    { icon: "code", name: "Coding Club", members: 180, cat: "Technical" },
    { icon: "cpu", name: "Robotics Club", members: 85, cat: "Technical" },
    { icon: "sparkle", name: "AI Club", members: 120, cat: "Technical" },
    { icon: "rocket", name: "Entrepreneurship Cell", members: 65, cat: "Professional" },
    { icon: "camera", name: "Photography Club", members: 90, cat: "Creative" },
    { icon: "star", name: "Sports League", members: 200, cat: "Sports" },
  ];
  return (
    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 48, gap: 24, flexWrap: "wrap" }}>
          <div>
            <SectionTag>Student clubs</SectionTag>
            <h2 style={{ fontSize: 38, marginTop: 14 }}>40 clubs across four tracks</h2>
            <GoldLine />
          </div>
          <button className="btn btn-outline" onClick={() => go("clubs")}>View all clubs <Icon name="arrow" size={13} className="btn-arrow" /></button>
        </div>
        <div className="grid-3" style={{ gap: 14 }}>
          {clubs.map((c, i) => (
            <FadeIn key={c.name} delay={i * 60}>
              <div className="card card-hover card-pad" style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: i % 2 === 0 ? "var(--maroon-soft)" : "var(--gold-soft)", color: i % 2 === 0 ? "var(--maroon)" : "var(--gold)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Icon name={c.icon} size={24} />
                </div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontSize: 16, fontWeight: 600 }}>{c.name}</h4>
                  <div style={{ display: "flex", gap: 10, marginTop: 4, fontSize: 12.5, color: "var(--ink-3)" }}>
                    <span>{c.members} members</span>
                    <span>•</span>
                    <span className="pill" style={{ fontSize: 10, padding: "2px 8px" }}>{c.cat}</span>
                  </div>
                </div>
                <span style={{ color: "var(--maroon)" }}><Icon name="arrow" size={14} /></span>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const ELITEPreview = ({ go }) => (
  <section className="section">
    <div className="container">
      <div style={{ background: "var(--navy-900)", borderRadius: 28, padding: "64px 56px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 100% at 90% 50%, rgba(139,31,31,.35), transparent 70%), radial-gradient(40% 60% at 0% 100%, rgba(184,134,45,.2), transparent 60%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <span className="pill pill-dark" style={{ background: "rgba(184,134,45,.2)", color: "var(--gold-light)", borderColor: "rgba(184,134,45,.3)" }}>Student Initiative</span>
            <h2 style={{ color: "#fff", fontSize: 44, marginTop: 18, maxWidth: 560, letterSpacing: "-.03em" }}>ELITE Community</h2>
            <p style={{ color: "var(--gold-light)", fontSize: 20, fontWeight: 600, marginTop: 8, fontFamily: "var(--font-display)" }}>Learn. Build. Showcase. Grow.</p>
            <p style={{ color: "rgba(255,255,255,.7)", fontSize: 16, marginTop: 16, maxWidth: 500 }}>A student development initiative where learners work on real projects, explore modern domains, build products, and grow through practical experience.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
              <button className="btn btn-gold btn-lg" onClick={() => go("elite")}>Explore ELITE Community <Icon name="arrow" size={14} className="btn-arrow" /></button>
              <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}>View Projects</button>
            </div>
            <div style={{ display: "flex", gap: 28, marginTop: 32, color: "rgba(255,255,255,.8)", fontSize: 13 }}>
              <span><b style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "#fff", display: "block" }}>25+</b> Active domains</span>
              <span><b style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "#fff", display: "block" }}>60+</b> Projects shipped</span>
              <span><b style={{ fontFamily: "var(--font-display)", fontSize: 24, color: "#fff", display: "block" }}>400+</b> Students active</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {["Full Stack Dev", "AI & ML", "UI/UX Design", "Robotics", "Cloud & DevOps", "Content Creation"].map((d, i) => (
              <div key={d} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", borderRadius: 14, padding: "18px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: i % 2 === 0 ? "rgba(139,31,31,.3)" : "rgba(184,134,45,.3)", display: "grid", placeItems: "center" }}>
                  <Icon name={["code", "cpu", "eye", "chip", "cloud", "camera"][i]} size={15} stroke="rgba(255,255,255,.8)" />
                </div>
                <span style={{ color: "#fff", fontSize: 13, fontWeight: 600 }}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ParentConfidenceSection = () => {
  const items = [
    { icon: "shield", title: "Safety & security", body: "24×7 surveillance, controlled access, women's safety cell." },
    { icon: "home", title: "Hostel care", body: "Wardens, RO water, daily housekeeping, separate hostels." },
    { icon: "award", title: "Discipline", body: "Anti-ragging policy, code of conduct, mentor check-ins." },
    { icon: "chart", title: "Academic monitoring", body: "Continuous assessment, parent portal, mid-sem updates." },
    { icon: "briefcase", title: "Placement support", body: "Dedicated training cell from Year 2 onwards." },
    { icon: "users", title: "Faculty mentoring", body: "1:18 ratio, weekly check-ins, open-door policy." },
    { icon: "bus", title: "Transport", body: "Routes across 40+ towns in Nagapattinam district." },
    { icon: "file", title: "Fee clarity", body: "All-inclusive fee, no hidden costs, instalment plans." },
    { icon: "leaf", title: "Student wellness", body: "Counsellor on campus, mental-health support, infirmary." },
  ];
  return (
    <section className="section" style={{ background: "var(--cream)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>For parents</SectionTag>
          <h2>The questions every parent asks — answered with action.</h2>
          <p>Parent confidence is built on transparency.</p>
          <GoldLine />
        </div>
        <div className="grid-3">
          {items.map((it, i) => (
            <FadeIn key={it.title} delay={i * 50}>
              <div className="card card-hover card-pad">
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--gold-soft)", color: "var(--gold)", display: "grid", placeItems: "center" }}><Icon name={it.icon} size={20} /></div>
                  <h3 style={{ fontSize: 17, fontWeight: 600 }}>{it.title}</h3>
                </div>
                <p className="text-muted text-small mt-4">{it.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const RecruiterWallSection = ({ go }) => {
  const companies = ["TCS", "Infosys", "Wipro", "Cognizant", "Zoho", "HCL", "Capgemini", "Mindtree", "L&T", "Bosch", "Hexaware", "Mahindra", "TVS Motors", "Hyundai", "Tech Mahindra", "Accenture", "Mu Sigma", "Freshworks"];
  return (
    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>Recruiter trust wall</SectionTag>
          <h2>Why companies come back to SINCET, every season.</h2>
          <GoldLine />
        </div>
        <div className="grid-3" style={{ marginBottom: 32 }}>
          {[
            { icon: "target", h: "Trained, not coached", b: "Students arrive with portfolios — not just résumés." },
            { icon: "wrench", h: "Practical projects", b: "Six industry briefs delivered across four years." },
            { icon: "chat", h: "Communication skills", b: "Weekly seminars, presentations and writing labs." },
          ].map(t => (
            <div key={t.h} className="card card-hover card-pad">
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--maroon-soft)", color: "var(--maroon)", display: "grid", placeItems: "center" }}><Icon name={t.icon} size={20} /></div>
              <h3 style={{ fontSize: 17, marginTop: 18, fontWeight: 600 }}>{t.h}</h3>
              <p className="text-muted text-small mt-2">{t.b}</p>
            </div>
          ))}
        </div>
        <div className="recruiter-grid">
          {companies.map(n => (
            <div key={n} className="recruiter-cell">
              <CompanyLogo name={n} height={40} showName={true} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 32, alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p className="text-muted text-small">320+ companies recruit from SINCET every season.</p>
          <button className="btn btn-outline" onClick={() => go("recruiters")}>For recruiters <Icon name="arrow" size={13} className="btn-arrow" /></button>
        </div>
        <div style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
          {[
            { name: "NAAC", logo: "https://sincet.ac.in/images/logo/new-log/naac-logo.jpg" },
            { name: "NBA", logo: null },
            { name: "AICTE", logo: null },
            { name: "Anna University", logo: null },
            { name: "NIRF", logo: "https://sincet.ac.in/images/logo/new-log/nirf-logo.jpg" },
            { name: "IQAC", logo: null },
          ].map(b => (
            <div key={b.name} style={{ flex: "1 1 140px", padding: 18, background: "var(--cream)", border: "1px solid var(--line)", borderRadius: 14, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              {b.logo
                ? <img src={b.logo} alt={b.name} style={{ width: 48, height: 48, objectFit: "contain", borderRadius: 8 }} />
                : <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--bg-3)", border: "1px dashed var(--line-2)", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, color: "var(--ink-3)", letterSpacing: ".06em" }}>{b.name.slice(0, 4)}</div>
              }
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--ink-2)" }}>{b.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = ({ go }) => (
  <section className="section">
    <div className="container">
      <div style={{ textAlign: "center", maxWidth: 760, margin: "0 auto" }}>
        <SectionTag tone="gold">2026 Admissions</SectionTag>
        <h2 style={{ fontSize: 60, marginTop: 18, letterSpacing: "-.04em" }}>Your engineering career starts here.</h2>
        <div style={{ width: 80, height: 3, background: "linear-gradient(90deg, var(--maroon), var(--gold))", borderRadius: 2, margin: "18px auto 0" }} />
        <p style={{ fontSize: 18, color: "var(--ink-3)", marginTop: 18 }}>Applications close <strong style={{ color: "var(--navy-900)" }}>15 July 2026</strong>. Reserve your seat across nine engineering programs.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 36, flexWrap: "wrap" }}>
          <button className="btn btn-blue btn-lg" onClick={() => go("admissions")}>Apply now <Icon name="arrow" size={14} className="btn-arrow" /></button>
          <button className="btn btn-outline btn-lg"><Icon name="download" size={14} /> Download brochure</button>
          <button className="btn btn-wa btn-lg"><Icon name="wa" size={14} /> WhatsApp admissions</button>
        </div>
      </div>
    </div>
  </section>
);

Object.assign(window, { InfraPreview, ClubsPreview, ELITEPreview, ParentConfidenceSection, RecruiterWallSection, FinalCTA });
