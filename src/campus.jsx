/* campus.jsx — Campus Life page */

const CampusPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> Campus Life</div>
        <h1>A campus that feels like a community.</h1>
        <p className="lead">38 acres. Six academic blocks. Four hostels. Twelve sports facilities. Forty student clubs. One vibrant community.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Life at SINCET</SectionTag>
          <h2>An education that happens outside the classroom, too.</h2>
        </div>
        <div className="bento">
          <div className="b b-4" style={{ padding: 0, overflow: "hidden" }}>
            <AIImage label="Campus quad · student life" aspect="16/9" tone="navy" style={{ borderRadius: 0 }} />
            <div style={{ padding: 28 }}>
              <h3 style={{ fontSize: 22 }}>The campus quad</h3>
              <p className="text-muted text-small mt-2">Where most of the campus lives between classes — open lawns, food trucks, study circles, and the famous Wednesday open-mic.</p>
            </div>
          </div>
          <div className="b b-4 dark">
            <span className="pill pill-dark">Featured</span>
            <h3 style={{ fontSize: 24, marginTop: 18, color: "#fff" }}>40 student clubs across four tracks</h3>
            <p style={{ color: "rgba(255,255,255,.7)", marginTop: 12, fontSize: 14 }}>Technical, cultural, sports, social impact — pick what fits, or start your own. Every club has a faculty mentor and a budget.</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 20 }}>
              {["IEEE Student Branch", "Robotics Club", "Coding Club", "Dance Crew", "Photography", "Drama", "Sports League", "Environment Club", "Entrepreneurship Cell", "Music Society", "Debate Society", "Literary Club"].map(c => <span key={c} className="pill pill-dark">{c}</span>)}
            </div>
          </div>
          <div className="b b-3"><AIImage label="Hostel · life" aspect="4/3" tone="blue" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Hostel living</h3><p className="text-muted text-small mt-2">1,200 beds across 4 hostels. AC and non-AC options. RO water, mess with dietary preferences.</p></div>
          <div className="b b-3"><AIImage label="Sports stadium" aspect="4/3" tone="emerald" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Sports</h3><p className="text-muted text-small mt-2">Outdoor & indoor courts, 400m athletics track, gym, swimming pool, esports arena.</p></div>
          <div className="b b-3"><AIImage label="Cafeteria · multicuisine" aspect="4/3" tone="light" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Cafeteria</h3><p className="text-muted text-small mt-2">Three food courts, multi-cuisine options, vegetarian and Jain-friendly menus.</p></div>
          <div className="b b-3"><AIImage label="Cultural fest" aspect="4/3" tone="navy" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Cultural events</h3><p className="text-muted text-small mt-2">Annual fest Spectrum, Independence Day cultural week, college day, alumni meet.</p></div>
          <div className="b b-3"><AIImage label="Tech symposium" aspect="4/3" tone="blue" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Technical symposiums</h3><p className="text-muted text-small mt-2">TechSpark hackathon, paper presentations, robotics meets, IEEE chapter events.</p></div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="emerald">Student wellness</SectionTag>
          <h2>Looking after the people behind the engineers.</h2>
        </div>
        <div className="grid-4">
          {[
            { i: "leaf", h: "On-campus counsellor", b: "Confidential 1:1 sessions, weekly drop-ins." },
            { i: "shield", h: "Anti-ragging cell", b: "Zero-tolerance policy. 24×7 grievance line." },
            { i: "users", h: "Peer mentorship", b: "Senior buddies matched with first-year students." },
            { i: "award", h: "Faculty mentor", b: "Weekly 1:1 with assigned faculty mentor." },
            { i: "bell", h: "Infirmary", b: "On-campus medical room, tie-up with two hospitals." },
            { i: "globe", h: "Equity cell", b: "Gender, caste, religious sensitivity workshops." },
            { i: "chat", h: "Open communication", b: "Anonymous suggestion box, monthly student council." },
            { i: "sparkle", h: "Mental wellness", b: "Mindfulness, yoga and meditation programmes." },
          ].map(t => (
            <div key={t.h} className="card card-hover card-pad">
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center" }}><Icon name={t.i} size={20} /></div>
              <h4 style={{ fontSize: 16, marginTop: 14, fontWeight: 600 }}>{t.h}</h4>
              <p className="text-muted text-small mt-2">{t.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Gallery</SectionTag>
          <h2>Snapshots from the campus.</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gridAutoRows: "180px", gap: 12 }}>
          {[
            { tone: "navy", lbl: "Annual sports day", c: "span 2 / span 2" },
            { tone: "blue", lbl: "Robotics workshop", c: "span 1 / span 1" },
            { tone: "emerald", lbl: "Cultural night", c: "span 1 / span 1" },
            { tone: "light", lbl: "Convocation 2025", c: "span 2 / span 2" },
            { tone: "blue", lbl: "Lab demo · ECE", c: "span 1 / span 1" },
            { tone: "navy", lbl: "Hostel lounge", c: "span 1 / span 1" },
            { tone: "emerald", lbl: "Spectrum fest", c: "span 2 / span 1" },
            { tone: "light", lbl: "Library open hours", c: "span 2 / span 1" },
            { tone: "navy", lbl: "Hackathon final", c: "span 2 / span 1" },
          ].map((it, i) => (
            <div key={i} style={{ gridColumn: it.c.split(" / ")[0].replace("span ", "span "), gridRow: it.c.split(" / ")[1], borderRadius: 16, overflow: "hidden" }}>
              <AIImage label={it.lbl} tone={it.tone} aspect="auto" style={{ width: "100%", height: "100%", borderRadius: 16 }} />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>Student stories</SectionTag>
          <h2>In their own words.</h2>
        </div>
        <div className="grid-3">
          {[
            { n: "Meera S.", r: "Year 3 · ECE", b: "Joined the Robotics Club in Year 1 and led the SIH-winning team last year. SINCET is a place where clubs aren't just a CV line — they get real budgets." },
            { n: "Vivek A.", r: "Year 4 · MECH", b: "I was a first-generation student, scholarship supported. The faculty mentor system kept me on track. Now placed at TVS Motors — moving home with my first salary." },
            { n: "Anisha R.", r: "Year 2 · CSE", b: "The build-first studio changes how you think. I built three projects in my first year that I still show in interviews. No textbook is going to do that." },
          ].map(s => (
            <div key={s.n} className="card card-pad">
              <p style={{ fontSize: 16, lineHeight: 1.65, fontFamily: "var(--font-display)", fontWeight: 500, color: "var(--ink-2)" }}>"{s.b}"</p>
              <div style={{ marginTop: 22, paddingTop: 18, borderTop: "1px solid var(--line)" }}>
                <div style={{ fontWeight: 600, fontSize: 14 }}>{s.n}</div>
                <div style={{ color: "var(--ink-3)", fontSize: 12.5 }}>{s.r}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { CampusPage });
