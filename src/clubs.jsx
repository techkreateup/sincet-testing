/* clubs.jsx — Clubs listing page */

const ClubsPage = ({ go }) => {
  const [filter, setFilter] = useState("all");
  const clubs = [
    { name: "Coding Club", icon: "code", cat: "Technical", members: 180, desc: "Competitive programming, DSA practice, code challenges, and hackathon prep.", src: "https://sincet.ac.in/images/news_and_events/skill_lapss.jpg" },
    { name: "Robotics Club", icon: "cpu", cat: "Technical", members: 85, desc: "Robot design, embedded programming, autonomous systems and competitions.", src: "https://sincet.ac.in/images/news_and_events/hack1.jpeg" },
    { name: "AI Club", icon: "sparkle", cat: "Technical", members: 120, desc: "ML workshops, Kaggle teams, applied AI projects and research discussions.", src: "https://sincet.ac.in/images/news_and_events/ai.jpeg" },
    { name: "Design Club", icon: "eye", cat: "Technical", members: 60, desc: "UI/UX design, prototyping, design thinking workshops and portfolio reviews.", src: "https://sincet.ac.in/images/news_and_events/domain.jpeg" },
    { name: "Innovation Club", icon: "bolt", cat: "Technical", members: 45, desc: "Ideation, prototyping, patent filing support and startup incubation.", src: "https://sincet.ac.in/images/news_and_events/coe.jpg" },
    { name: "IEEE Student Branch", icon: "globe", cat: "Technical", members: 150, desc: "Technical paper presentations, guest lectures, national competitions.", src: "https://sincet.ac.in/images/news_and_events/techfest.jpeg" },
    { name: "Entrepreneurship Cell", icon: "rocket", cat: "Professional", members: 65, desc: "Business plan competitions, startup mentoring, investor pitches.", src: "https://sincet.ac.in/images/news_and_events/expo-newton.jpg" },
    { name: "Media Club", icon: "video", cat: "Creative", members: 70, desc: "College magazine, social media, content creation and campus journalism.", src: "https://sincet.ac.in/images/news_and_events/vibe.jpeg" },
    { name: "Photography Club", icon: "camera", cat: "Creative", members: 90, desc: "Photo walks, workshops, exhibition curation and event documentation.", src: "https://sincet.ac.in/images/news_and_events/vibe1.jpeg" },
    { name: "Cultural Club", icon: "star", cat: "Cultural", members: 200, desc: "Dance, music, drama, art — organises Spectrum fest and cultural week.", src: "https://sincet.ac.in/images/news_and_events/pongal1.jpeg" },
    { name: "Sports League", icon: "trophy", cat: "Sports", members: 200, desc: "Inter-college tournaments, fitness programmes, sports day coordination.", src: "https://sincet.ac.in/images/news_and_events/sports_boys.jpg" },
    { name: "NSS / Social Service", icon: "leaf", cat: "Social", members: 110, desc: "Community drives, blood donation, village adoption and awareness camps.", src: "https://sincet.ac.in/images/news_and_events/awarness.jpeg" },
  ];
  const cats = ["all", "Technical", "Creative", "Cultural", "Sports", "Professional", "Social"];
  const filtered = filter === "all" ? clubs : clubs.filter(c => c.cat === filter);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">Home <span className="arr">›</span> Clubs</div>
          <h1>40 clubs. Four tracks. One vibrant community.</h1>
          <p className="lead">Technical, creative, cultural and sports — pick your track, join a team, lead a project.</p>
          <div className="page-hero-meta">
            <div className="item"><div className="v">40</div><div className="l">Active clubs</div></div>
            <div className="item"><div className="v">1,800+</div><div className="l">Student memberships</div></div>
            <div className="item"><div className="v">4</div><div className="l">Club tracks</div></div>
            <div className="item"><div className="v">60+</div><div className="l">Events per year</div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", marginBottom: 32, gap: 24, flexWrap: "wrap" }}>
            <div>
              <SectionTag>All clubs</SectionTag>
              <h2 style={{ fontSize: 36, marginTop: 14 }}>Find your community.</h2>
              <GoldLine />
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {cats.map(c => (
                <button key={c} className={"btn " + (filter === c ? "btn-blue" : "btn-outline") + " btn-sm"} onClick={() => setFilter(c)}>{c === "all" ? "All" : c}</button>
              ))}
            </div>
          </div>

          <div className="grid-3">
            {filtered.map((c, i) => (
              <FadeIn key={c.name} delay={i * 50}>
                <div className="card card-hover" style={{ overflow: "hidden" }}>
                  <AIImage label={c.name + " · activity"} aspect="16/10" tone={["maroon", "gold", "navy", "dark"][i % 4]} src={c.src} style={{ borderRadius: 0 }} />
                  <div className="card-pad">
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: i % 2 === 0 ? "var(--maroon-soft)" : "var(--gold-soft)", color: i % 2 === 0 ? "var(--maroon)" : "var(--gold)", display: "grid", placeItems: "center" }}>
                        <Icon name={c.icon} size={20} />
                      </div>
                      <div>
                        <h3 style={{ fontSize: 18, fontWeight: 600 }}>{c.name}</h3>
                        <div style={{ display: "flex", gap: 8, fontSize: 12, color: "var(--ink-3)", marginTop: 2 }}>
                          <span>{c.members} members</span>
                          <span>•</span>
                          <span className="pill" style={{ fontSize: 10, padding: "2px 8px" }}>{c.cat}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted text-small">{c.desc}</p>
                    <button className="btn btn-ghost btn-sm mt-4">Learn more <Icon name="arrow" size={11} className="btn-arrow" /></button>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--cream)" }}>
        <div className="container">
          <div className="section-head center">
            <SectionTag tone="gold">Upcoming club events</SectionTag>
            <h2>What's happening in clubs this month.</h2>
            <GoldLine style={{ margin: "14px auto 0" }} />
          </div>
          <div className="grid-4">
            {[
              { d: "28 MAY", h: "Code Sprint · Coding Club", b: "3-hour algorithmic challenge", cat: "Technical" },
              { d: "02 JUN", h: "Robo Wars · Robotics Club", b: "Inter-department bot battle", cat: "Technical" },
              { d: "08 JUN", h: "Photo Walk · Photography", b: "Campus heritage documentation", cat: "Creative" },
              { d: "15 JUN", h: "Startup Pitch · E-Cell", b: "Student business plan presentations", cat: "Professional" },
            ].map((e, i) => (
              <div key={e.h} className="card card-hover card-pad">
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: ".1em", color: "var(--maroon)" }}>{e.d}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 10 }}>{e.h}</h3>
                <p className="text-muted text-small mt-2">{e.b}</p>
                <span className="pill pill-maroon mt-4" style={{ fontSize: 10 }}>{e.cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div style={{ background: "var(--navy-900)", borderRadius: 24, padding: "56px 48px", textAlign: "center", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(50% 80% at 50% 100%, rgba(184,134,45,.15), transparent 60%)" }} />
            <div style={{ position: "relative" }}>
              <h2 style={{ color: "#fff", fontSize: 36 }}>Ready to join a club?</h2>
              <p style={{ color: "rgba(255,255,255,.7)", marginTop: 12, fontSize: 16 }}>Every club is open to all students. No auditions, no gatekeeping — just show up and build.</p>
              <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 28, flexWrap: "wrap" }}>
                <button className="btn btn-gold btn-lg">Join a Club <Icon name="arrow" size={14} className="btn-arrow" /></button>
                <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}>View all events</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { ClubsPage });
