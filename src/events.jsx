/* events.jsx — Events & News page */

const EventsPage = ({ go }) => {
  const [filter, setFilter] = useState("all");
  const events = [
    { d: "08 JUN", date: "8 June 2026", title: "TechSpark 2026 — Inter-college hackathon", body: "48 hours · ₹3L prize pool · 200+ teams from 40 colleges", tag: "Technical", featured: true },
    { d: "22 JUN", date: "22 June 2026", title: "Industry Connect — Recruiter conclave", body: "Talent showcase + panel discussion with 30+ HR heads", tag: "Placement", featured: true },
    { d: "05 JUL", date: "5 July 2026", title: "Open House — Parents & students", body: "Campus tour, labs walkthrough, faculty Q&A and admissions desk", tag: "Admission", featured: true },
    { d: "12 JUL", date: "12 July 2026", title: "IEEE Workshop — VLSI Design", body: "Hands-on with Cadence & Synopsys tools", tag: "Workshop" },
    { d: "18 JUL", date: "18 July 2026", title: "Alumni Meet 2026", body: "Annual alumni gathering with industry panel", tag: "Cultural" },
    { d: "25 JUL", date: "25 July 2026", title: "EV Innovation Summit", body: "Joint summit with TVS Motors on EV future", tag: "Technical" },
    { d: "12 AUG", date: "12 August 2026", title: "Spectrum 2026 — Cultural fest", body: "3-day annual cultural festival", tag: "Cultural" },
    { d: "20 AUG", date: "20 August 2026", title: "GATE Coaching Launch", body: "Free coaching program for final-year students", tag: "Workshop" },
  ];
  const news = [
    { date: "12 May 2026", h: "SINCET ranked in NIRF top-200 Engineering", body: "Improved 18 positions over the 2025 ranking." },
    { date: "28 Apr 2026", h: "₹38L DST grant for solar-desal project", body: "Civil + Mechanical departments awarded DST funding." },
    { date: "15 Apr 2026", h: "MoU signed with Bosch India", body: "Three-year collaboration on EV systems R&D." },
    { date: "02 Apr 2026", h: "Two patents granted to ECE department", body: "Low-power LoRa medical wearable & energy-harvesting sensors." },
  ];
  const filters = ["all", "Technical", "Cultural", "Workshop", "Admission", "Placement"];
  const filtered = filter === "all" ? events : events.filter(e => e.tag === filter);

  return (
    <>
      <section className="page-hero">
        <video autoPlay muted loop playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.38 }}>
          <source src="uploads/campus-promo.mp4" type="video/mp4" />
        </video>
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Events & News</div>
          <h1>Things happening at SINCET this season.</h1>
          <p className="lead">Hackathons, cultural fests, workshops, recruiter conclaves and open houses. Pick what's relevant.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <SectionTag tone="emerald">Featured · upcoming</SectionTag>
            <h2>The three to mark on your calendar.</h2>
          </div>
          <div className="grid-3">
            {events.filter(e => e.featured).map((e, i) => (
              <div key={e.title} className="card card-hover" style={{ overflow: "hidden" }}>
                <AIImage label={e.title} aspect="16/9" tone={["navy", "blue", "emerald"][i]} src={["https://sincet.ac.in/images/news_and_events/hack1.jpeg","https://sincet.ac.in/images/news_and_events/placement.jpeg","https://sincet.ac.in/images/news_and_events/adm1.jpeg"][i]} style={{ borderRadius: 0 }} />
                <div className="card-pad">
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span className="pill pill-blue">{e.tag}</span>
                    <span style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)" }}>{e.date}</span>
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 600, marginTop: 14 }}>{e.title}</h3>
                  <p className="text-muted text-small mt-2">{e.body}</p>
                  <button className="btn btn-ghost btn-sm mt-4">Event details <Icon name="arrow" size={11} className="btn-arrow" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 32, gap: 24, flexWrap: "wrap" }}>
            <div>
              <SectionTag>All upcoming events</SectionTag>
              <h2 style={{ fontSize: 36, marginTop: 14 }}>The full calendar.</h2>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {filters.map(f => (
                <button key={f} onClick={() => setFilter(f)} className={"btn " + (filter === f ? "btn-primary" : "btn-outline") + " btn-sm"}>{f === "all" ? "All" : f}</button>
              ))}
            </div>
          </div>
          <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 20 }}>
            {filtered.map((e, i) => (
              <div key={e.title} style={{ display: "grid", gridTemplateColumns: "90px 1fr 130px 120px", gap: 24, padding: "22px 28px", borderBottom: i < filtered.length - 1 ? "1px solid var(--line)" : 0, alignItems: "center" }}>
                <div style={{ textAlign: "center", background: "var(--bg-3)", padding: "12px 0", borderRadius: 10 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, letterSpacing: "-.02em", color: "var(--navy-900)", lineHeight: 1 }}>{e.d.split(" ")[0]}</div>
                  <div style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: ".1em", marginTop: 2 }}>{e.d.split(" ")[1]}</div>
                </div>
                <div>
                  <h4 style={{ fontSize: 17, fontWeight: 600 }}>{e.title}</h4>
                  <p className="text-muted text-small mt-2">{e.body}</p>
                </div>
                <span className="pill pill-blue" style={{ justifyContent: "center" }}>{e.tag}</span>
                <button className="btn btn-outline btn-sm">Details <Icon name="arrow" size={11} className="btn-arrow" /></button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <SectionTag tone="gold">News & announcements</SectionTag>
            <h2>What's been happening.</h2>
          </div>
          <div className="grid-2">
            {news.map(n => (
              <div key={n.h} className="card card-pad">
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--ink-3)", letterSpacing: ".06em" }}>{n.date}</div>
                <h4 style={{ fontSize: 19, fontWeight: 600, marginTop: 8 }}>{n.h}</h4>
                <p className="text-muted text-small mt-2">{n.body}</p>
                <button className="btn btn-ghost btn-sm mt-4">Read full <Icon name="arrow" size={11} className="btn-arrow" /></button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <SectionTag>Event categories</SectionTag>
            <h2>Filter by what interests you.</h2>
          </div>
          <div className="grid-4">
            {[
              { i: "code", h: "Technical events", c: 18, b: "Hackathons, workshops, paper presentations" },
              { i: "sparkle", h: "Cultural events", c: 12, b: "Festivals, music, dance, drama" },
              { i: "book", h: "Workshops", c: 24, b: "Hands-on training, certifications" },
              { i: "chat", h: "Seminars", c: 16, b: "Guest lectures, panel discussions" },
            ].map(t => (
              <div key={t.h} className="card card-hover card-pad">
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={t.i} size={20} /></div>
                <h3 style={{ fontSize: 17, marginTop: 16, fontWeight: 600 }}>{t.h}</h3>
                <p className="text-muted text-small mt-2">{t.b}</p>
                <div style={{ fontFamily: "var(--font-display)", color: "var(--blue)", fontWeight: 700, fontSize: 28, marginTop: 12, letterSpacing: "-.02em" }}>{t.c}</div>
                <div style={{ fontSize: 11.5, color: "var(--ink-3)" }}>this year</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { EventsPage });
