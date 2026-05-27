/* elite.jsx — ELITE Community page */

const ELITEPage = ({ go }) => {
  const [domainFilter, setDomainFilter] = useState("all");
  const domainCategories = [
    { cat: "Software", domains: [
      { name: "Full Stack Development", icon: "code" }, { name: "Frontend Development", icon: "layers" },
      { name: "Backend Development", icon: "cpu" }, { name: "App Development", icon: "globe" },
      { name: "AI & Machine Learning", icon: "sparkle" }, { name: "Data Analytics", icon: "chart" },
      { name: "Cloud & DevOps", icon: "cloud" }, { name: "Cybersecurity", icon: "shield" },
    ]},
    { cat: "Creative", domains: [
      { name: "UI/UX Design", icon: "eye" }, { name: "Graphic Design", icon: "layers" },
      { name: "Video Editing", icon: "video" }, { name: "Motion Graphics", icon: "play" },
      { name: "Content Creation", icon: "file" }, { name: "Photography", icon: "camera" },
      { name: "Digital Marketing", icon: "globe" },
    ]},
    { cat: "Hardware", domains: [
      { name: "Robotics", icon: "chip" }, { name: "IoT", icon: "globe" },
      { name: "Embedded Systems", icon: "cpu" }, { name: "Electronics Prototyping", icon: "bolt" },
      { name: "Automation", icon: "wrench" }, { name: "3D Printing", icon: "layers" },
      { name: "Product Design", icon: "target" },
    ]},
    { cat: "Professional", domains: [
      { name: "Communication", icon: "chat" }, { name: "Teamwork", icon: "users" },
      { name: "Leadership", icon: "award" }, { name: "Presentation", icon: "eye" },
      { name: "Problem Solving", icon: "target" }, { name: "Project Management", icon: "briefcase" },
    ]},
  ];

  const projects = [
    { title: "CampusConnect App", domain: "Software", team: "4 members", tools: "React Native, Firebase", problem: "Fragmented campus communication", mentor: "Dr. S. Anitha" },
    { title: "SmartBin IoT System", domain: "Hardware", team: "3 members", tools: "Arduino, LoRa, Python", problem: "Inefficient waste management", mentor: "Dr. M. Rajesh" },
    { title: "SINCET Brand Refresh", domain: "Creative", team: "5 members", tools: "Figma, After Effects", problem: "Outdated college visual identity", mentor: "Prof. K. Revathi" },
    { title: "PlacePrep AI Tutor", domain: "Software", team: "3 members", tools: "Python, GPT API, React", problem: "Inconsistent placement prep", mentor: "Dr. P. Lakshmi" },
    { title: "Solar Tracker v2", domain: "Hardware", team: "4 members", tools: "STM32, PCB Design", problem: "Fixed-panel efficiency loss", mentor: "Dr. V. Sundaram" },
    { title: "Delta Farms Website", domain: "Creative", team: "2 members", tools: "Next.js, Tailwind", problem: "Local farmers need online presence", mentor: "Prof. R. Devi" },
  ];
  const filteredProjects = domainFilter === "all" ? projects : projects.filter(p => p.domain === domainFilter);

  return (
    <>
      {/* Hero */}
      <section style={{ padding: "120px 0 80px", background: "linear-gradient(180deg, var(--navy-900) 0%, #2C2226 100%)", color: "#fff", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(60% 80% at 85% 20%, rgba(139,31,31,.3), transparent 60%), radial-gradient(40% 50% at 15% 80%, rgba(184,134,45,.2), transparent 60%)" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)", backgroundSize: "48px 48px" }} />
        <div className="container" style={{ position: "relative", zIndex: 1 }}>
          <div className="crumb">Home <span className="arr">›</span> ELITE Community</div>
          <div style={{ maxWidth: 800, marginTop: 8 }}>
            <span className="pill" style={{ background: "rgba(184,134,45,.2)", color: "var(--gold-light)", border: "1px solid rgba(184,134,45,.3)" }}>Student Development Initiative</span>
            <h1 style={{ fontSize: "clamp(42px, 5vw, 68px)", fontWeight: 700, color: "#fff", marginTop: 18, letterSpacing: "-.03em" }}>ELITE Community</h1>
            <p style={{ color: "var(--gold-light)", fontSize: 24, fontWeight: 600, fontFamily: "var(--font-display)", marginTop: 8 }}>Learn. Build. Showcase. Grow.</p>
            <p style={{ color: "rgba(255,255,255,.7)", fontSize: 18, marginTop: 16, maxWidth: 640 }}>A student development initiative where learners work on real projects, explore modern domains, build products, and grow through practical experience.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
              <a href="#domains" className="btn btn-gold btn-lg">Explore Domains <Icon name="arrow" size={14} className="btn-arrow" /></a>
              <a href="#projects" className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}>View Projects</a>
              <button className="btn btn-wa btn-lg"><Icon name="sparkle" size={14} /> Join ELITE Community</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 32, marginTop: 48, color: "rgba(255,255,255,.8)", fontSize: 13 }}>
            {[{ n: "25+", l: "Active domains" }, { n: "60+", l: "Projects shipped" }, { n: "400+", l: "Students active" }, { n: "30+", l: "Faculty mentors" }].map(s => (
              <div key={s.l}><b style={{ fontFamily: "var(--font-display)", fontSize: 28, color: "#fff", display: "block", letterSpacing: "-.02em" }}>{s.n}</b>{s.l}</div>
            ))}
          </div>
        </div>
      </section>

      {/* What is ELITE */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 56, alignItems: "center" }}>
            <div>
              <SectionTag tone="gold">What is ELITE Community?</SectionTag>
              <h2 style={{ fontSize: 38, marginTop: 14 }}>Where students become builders.</h2>
              <GoldLine />
              <p style={{ color: "var(--ink-3)", marginTop: 18, fontSize: 16, lineHeight: 1.7 }}>ELITE Community is SINCET's flagship student development ecosystem — a practical learning platform where students don't just study concepts, they build real products, solve real problems, and present real outcomes.</p>
              <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 10 }}>
                {["Practical learning ecosystem", "Real project culture", "Skill-building community", "Product showcase platform", "Peer learning environment", "Industry-style experience"].map(p => (
                  <div key={p} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 15 }}>
                    <div style={{ width: 22, height: 22, borderRadius: "50%", background: "var(--gold-soft)", color: "var(--gold)", display: "grid", placeItems: "center", flexShrink: 0 }}><Icon name="check" size={13} /></div>
                    <span>{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <AIImage label="ELITE Community · students collaborating on projects" aspect="4/5" tone="maroon" src="https://sincet.ac.in/images/news_and_events/elite.jpeg" />
          </div>
        </div>
      </section>

      {/* Why ELITE */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-head center">
            <SectionTag tone="gold">Why ELITE Community?</SectionTag>
            <h2>What makes this different from a classroom.</h2>
            <GoldLine style={{ margin: "14px auto 0" }} />
          </div>
          <div className="grid-4">
            {[
              { icon: "wrench", h: "Learn by doing", b: "No passive lectures. Every skill is applied immediately." },
              { icon: "code", h: "Real projects", b: "Build apps, hardware, brands — not toy assignments." },
              { icon: "briefcase", h: "Build portfolio", b: "Graduate with a portfolio that recruiters notice." },
              { icon: "chat", h: "Communication", b: "Present, write, pitch — professional skills built in." },
              { icon: "users", h: "Teamwork", b: "Cross-domain teams that mirror real industry squads." },
              { icon: "globe", h: "Explore domains", b: "Try 25+ domains before committing to a specialisation." },
              { icon: "target", h: "Placement ready", b: "Projects and skills map directly to interview requirements." },
              { icon: "star", h: "Showcase talent", b: "Demo days and exhibitions to present your best work." },
            ].map((t, i) => (
              <FadeIn key={t.h} delay={i * 50}>
                <div className="card card-hover card-pad">
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: i % 2 === 0 ? "var(--maroon-soft)" : "var(--gold-soft)", color: i % 2 === 0 ? "var(--maroon)" : "var(--gold)", display: "grid", placeItems: "center" }}><Icon name={t.icon} size={20} /></div>
                  <h3 style={{ fontSize: 16, marginTop: 14, fontWeight: 600 }}>{t.h}</h3>
                  <p className="text-muted text-small mt-2">{t.b}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Domains */}
      <section className="section" id="domains" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <SectionTag tone="gold">Domains in ELITE</SectionTag>
            <h2>Choose your path. Build your expertise.</h2>
            <GoldLine />
          </div>
          {domainCategories.map(cat => (
            <div key={cat.cat} style={{ marginBottom: 48 }}>
              <h3 style={{ fontSize: 22, fontWeight: 600, marginBottom: 18 }}>{cat.cat} Domains</h3>
              <div className="grid-4" style={{ gap: 12 }}>
                {cat.domains.map((d, i) => (
                  <div key={d.name} className="card card-hover card-pad" style={{ display: "flex", alignItems: "center", gap: 12, padding: "18px 16px" }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: cat.cat === "Software" ? "var(--maroon-soft)" : cat.cat === "Creative" ? "var(--gold-soft)" : cat.cat === "Hardware" ? "var(--bg-3)" : "var(--cream)", color: cat.cat === "Software" ? "var(--maroon)" : cat.cat === "Creative" ? "var(--gold)" : "var(--ink-2)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                      <Icon name={d.icon} size={18} />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{d.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-head center">
            <SectionTag tone="gold">How it works</SectionTag>
            <h2>From curiosity to career-readiness.</h2>
            <GoldLine style={{ margin: "14px auto 0" }} />
          </div>
          <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 24, padding: "48px 32px" }}>
            <div className="journey">
              <div className="journey-line" />
              {[
                { n: "01", title: "Choose Domain", body: "Pick what excites you" },
                { n: "02", title: "Learn Skills", body: "Guided learning path" },
                { n: "03", title: "Join Team", body: "Cross-domain squads" },
                { n: "04", title: "Build Project", body: "Real problems, real code" },
                { n: "05", title: "Get Feedback", body: "Mentor reviews" },
                { n: "06", title: "Showcase", body: "Demo days & exhibitions" },
                { n: "07", title: "Portfolio", body: "Career-ready artifacts" },
              ].map((s, i) => (
                <div key={s.n} className={"journey-step" + (i < 3 ? " done" : "")}>
                  <div className="dot">{s.n}</div>
                  <h5>{s.title}</h5>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section className="section" id="projects" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 40, gap: 24, flexWrap: "wrap" }}>
            <div>
              <SectionTag tone="gold">Product showcase</SectionTag>
              <h2 style={{ fontSize: 38, marginTop: 14 }}>What ELITE students have built.</h2>
              <GoldLine />
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {["all", "Software", "Hardware", "Creative"].map(f => (
                <button key={f} className={"btn " + (domainFilter === f ? "btn-blue" : "btn-outline") + " btn-sm"} onClick={() => setDomainFilter(f)}>{f === "all" ? "All" : f}</button>
              ))}
            </div>
          </div>
          <div className="grid-3">
            {filteredProjects.map((p, i) => (
              <FadeIn key={p.title} delay={i * 60}>
                <div className="card card-hover card-gold-accent" style={{ overflow: "hidden" }}>
                  <AIImage label={p.title} aspect="16/10" tone={["maroon", "gold", "navy"][i % 3]} src={["https://sincet.ac.in/images/news_and_events/elite1.jpeg","https://sincet.ac.in/images/news_and_events/elite2.jpeg","https://sincet.ac.in/images/news_and_events/elite3.jpeg","https://sincet.ac.in/images/news_and_events/elite4.jpeg","https://sincet.ac.in/images/news_and_events/elite1.jpeg","https://sincet.ac.in/images/news_and_events/elite2.jpeg"][i % 6]} style={{ borderRadius: 0 }} />
                  <div className="card-pad">
                    <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
                      <span className="pill pill-maroon">{p.domain}</span>
                      <span className="pill">{p.team}</span>
                    </div>
                    <h3 style={{ fontSize: 18, fontWeight: 600 }}>{p.title}</h3>
                    <p className="text-muted text-small mt-2"><b>Problem:</b> {p.problem}</p>
                    <p className="text-muted text-small mt-2"><b>Tools:</b> {p.tools}</p>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14, paddingTop: 14, borderTop: "1px solid var(--line)" }}>
                      <span style={{ fontSize: 12, color: "var(--ink-3)" }}>Mentor: {p.mentor}</span>
                      <button className="btn btn-ghost btn-sm">View <Icon name="arrow" size={11} /></button>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Growth Path */}
      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-head center">
            <SectionTag tone="gold">Student growth path</SectionTag>
            <h2>Your journey inside ELITE Community.</h2>
            <GoldLine style={{ margin: "14px auto 0" }} />
          </div>
          <div className="grid-4" style={{ gap: 0 }}>
            {["Beginner", "Learner", "Builder", "Team Lead", "Project Lead", "Portfolio Ready", "Placement Ready"].map((s, i) => (
              <div key={s} style={{ padding: 24, textAlign: "center", position: "relative" }}>
                <div style={{ width: 48, height: 48, borderRadius: "50%", background: i < 3 ? "var(--maroon)" : "var(--bg-3)", color: i < 3 ? "#fff" : "var(--ink-3)", display: "grid", placeItems: "center", margin: "0 auto", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, border: i >= 3 ? "2px solid var(--line-2)" : "none" }}>{i + 1}</div>
                <h5 style={{ fontSize: 14, fontWeight: 600, marginTop: 12 }}>{s}</h5>
                {i < 6 && <div style={{ position: "absolute", top: 46, right: -8, color: "var(--ink-4)", fontSize: 16 }}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mentor System + Events + Achievements */}
      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="grid-3" style={{ gap: 32 }}>
            <div>
              <SectionTag tone="gold">Mentors</SectionTag>
              <h3 style={{ fontSize: 24, marginTop: 12 }}>Guided by the best.</h3>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                {["Faculty mentors with industry experience", "Senior student mentors from each domain", "Industry advisor panel", "Peer review sessions every sprint", "Monthly project review days"].map(m => (
                  <div key={m} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14 }}>
                    <Icon name="check" size={14} stroke="var(--gold)" /><span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionTag>Events</SectionTag>
              <h3 style={{ fontSize: 24, marginTop: 12 }}>Always building.</h3>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                {["Build Days — weekend sprints", "Demo Days — project showcases", "Hackathons — 48hr challenges", "Design Challenges", "Product Showcase Day", "Tech talks & workshops"].map(e => (
                  <div key={e} style={{ display: "flex", gap: 10, alignItems: "center", fontSize: 14 }}>
                    <Icon name="calendar" size={14} stroke="var(--maroon)" /><span>{e}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionTag tone="gold">Achievements</SectionTag>
              <h3 style={{ fontSize: 24, marginTop: 12 }}>The numbers so far.</h3>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 14 }}>
                {[{ n: "60+", l: "Projects completed" }, { n: "400+", l: "Students trained" }, { n: "25+", l: "Domains active" }, { n: "12", l: "Products showcased" }, { n: "8", l: "Events conducted" }].map(s => (
                  <div key={s.l} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 24, color: "var(--maroon)", minWidth: 60, letterSpacing: "-.02em" }}>{s.n}</div>
                    <span style={{ fontSize: 14, color: "var(--ink-3)" }}>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section">
        <div className="container">
          <div style={{ background: "var(--navy-900)", borderRadius: 28, padding: "64px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(50% 80% at 50% 20%, rgba(184,134,45,.15), transparent 60%)" }} />
            <div style={{ position: "relative" }}>
              <SectionTag tone="gold" style={{ background: "rgba(184,134,45,.15)", color: "var(--gold-light)" }}>Join the community</SectionTag>
              <h2 style={{ color: "#fff", fontSize: 44, marginTop: 18, maxWidth: 600, margin: "18px auto 0" }}>Start building your future with ELITE Community.</h2>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
                <button className="btn btn-gold btn-lg"><Icon name="sparkle" size={14} /> Join Now</button>
                <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}>View Projects</button>
                <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}><Icon name="chat" size={14} /> Talk to Mentor</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { ELITEPage });
