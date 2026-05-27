/* campus.jsx — Campus Life page */

/* Real video from SINCET YouTube channel (UClxyWryW0akdaqFSQMhG9zg) */
const SINCET_YT_CHANNEL = "https://www.youtube.com/channel/UClxyWryW0akdaqFSQMhG9zg";

const FeaturedVideoCard = ({ ytId, title, category, description }) => {
  const [playing, setPlaying] = useState(false);
  const thumbUrl = `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg`;
  return (
    <div className="card" style={{ overflow: "hidden" }}>
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ width: "100%", aspectRatio: "16/9", border: "none", display: "block" }}
        />
      ) : (
        <div
          style={{ position: "relative", aspectRatio: "16/9", cursor: "pointer", overflow: "hidden", background: "#000" }}
          onClick={() => setPlaying(true)}
          role="button"
          aria-label={"Play: " + title}
        >
          <img
            src={thumbUrl}
            alt={title}
            style={{ width: "100%", height: "100%", objectFit: "cover", opacity: .88, display: "block" }}
            onError={e => { e.currentTarget.style.display = "none"; }}
          />
          <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.28)", display: "grid", placeItems: "center" }}
            onMouseEnter={e => e.currentTarget.style.background = "rgba(0,0,0,.42)"}
            onMouseLeave={e => e.currentTarget.style.background = "rgba(0,0,0,.28)"}
          >
            <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#FF0000", display: "grid", placeItems: "center", boxShadow: "0 6px 32px rgba(0,0,0,.55)" }}>
              <Icon name="play" size={28} stroke="#fff" fill="#fff" />
            </div>
          </div>
        </div>
      )}
      <div style={{ padding: "22px 26px" }}>
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          <span className="pill pill-blue">{category}</span>
          <span className="pill" style={{ background: "#FF0000", color: "#fff", fontSize: 11 }}>YouTube</span>
        </div>
        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{title}</h3>
        <p className="text-muted text-small">{description}</p>
        <a href={`https://www.youtube.com/watch?v=${ytId}`} target="_blank" rel="noopener"
          style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 14, fontSize: 13, color: "var(--blue)", fontWeight: 600 }}>
          Watch on YouTube <Icon name="arrow" size={12} />
        </a>
      </div>
    </div>
  );
};

const ComingSoonCard = ({ category, title, description, tone = "navy" }) => (
  <div className="card" style={{ overflow: "hidden", opacity: .82 }}>
    <div style={{ position: "relative", aspectRatio: "16/9", overflow: "hidden" }}>
      <AIImage label={title} aspect="16/9" tone={tone} style={{ borderRadius: 0, width: "100%", height: "100%" }} />
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.52)", display: "grid", placeItems: "center" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ width: 60, height: 60, borderRadius: "50%", background: "rgba(255,255,255,.18)", border: "2px solid rgba(255,255,255,.4)", display: "grid", placeItems: "center", margin: "0 auto 10px" }}>
            <Icon name="play" size={22} stroke="rgba(255,255,255,.6)" fill="rgba(255,255,255,.6)" />
          </div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,.7)", letterSpacing: ".1em", textTransform: "uppercase" }}>Coming Soon</div>
        </div>
      </div>
    </div>
    <div style={{ padding: "18px 22px" }}>
      <span className="pill pill-blue" style={{ marginBottom: 10, display: "inline-block" }}>{category}</span>
      <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 4, color: "var(--ink-2)" }}>{title}</h3>
      <p className="text-muted text-small">{description}</p>
    </div>
  </div>
);

const COMING_SOON_VIDEOS = [
  { category: "Campus Tour", title: "SINCET Campus — Full Walkthrough", description: "38-acre campus, academic blocks, labs, hostels, sports grounds and green spaces.", tone: "navy" },
  { category: "Hostel", title: "Boys & Girls Hostel Tour", description: "Furnished rooms, RO water, mess, mini-theatre, reading room, gym and 24×7 ambulance.", tone: "blue" },
  { category: "Sports", title: "Sports & Athletics Facilities", description: "400m athletics track, cricket ground, basketball, volleyball, kabaddi and gym.", tone: "emerald" },
  { category: "Academics", title: "Inside SINCET's Labs", description: "60+ labs — CSE hardware bay, ECE VLSI lab, MECH manufacturing floor and more.", tone: "navy" },
  { category: "Dining", title: "Canteen & Food Courts", description: "Multi-cuisine canteen open 8:30 AM – 6 PM, hygienic kitchens, all dietary options.", tone: "light" },
  { category: "Health", title: "Healthcare & Fitness Centre", description: "Fitness centre, physiotherapy clinic, first-aid stations and 24-hour ambulance.", tone: "blue" },
  { category: "Transport", title: "Transport Routes & Buses", description: "Fleet covering Nagapattinam, Thiruvarur, Karaikal and surrounding districts.", tone: "emerald" },
];

const CampusPage = ({ go }) => (
  <>
    <section style={{ position: "relative", minHeight: "90vh", display: "flex", alignItems: "center", overflow: "hidden", background: "var(--navy-900)" }}>
      {/* Full-campus video background */}
      <video autoPlay muted loop playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}>
        <source src="uploads/campus-hero.mp4" type="video/mp4" />
      </video>
      {/* Overlay gradient */}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(17,13,15,.78) 0%, rgba(17,13,15,.42) 55%, rgba(17,13,15,.68) 100%)" }} />
      {/* Subtle grid pattern */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)", backgroundSize: "64px 64px", maskImage: "radial-gradient(80% 80% at 50% 50%, #000 30%, transparent 100%)" }} />
      {/* Content */}
      <div className="container" style={{ position: "relative", zIndex: 1, padding: "140px 0 100px" }}>
        <div className="crumb">Home <span className="arr">›</span> Facilities</div>
        <h1 style={{ fontSize: "clamp(36px, 4.8vw, 68px)", fontWeight: 700, color: "#fff", marginTop: 18, letterSpacing: "-0.03em", maxWidth: 880, textWrap: "balance" }}>
          A campus that feels like a community.
        </h1>
        <p style={{ fontSize: 18, color: "rgba(255,255,255,.72)", marginTop: 18, maxWidth: 600 }}>
          38 acres. Six academic blocks. Four hostels. Twelve sports facilities. Forty student clubs. One vibrant community.
        </p>
        <div style={{ display: "flex", gap: 36, marginTop: 48, flexWrap: "wrap" }}>
          {[{ v: "38", l: "Acre campus" }, { v: "6", l: "Academic blocks" }, { v: "1,200", l: "Hostel beds" }, { v: "40+", l: "Student clubs" }, { v: "12", l: "Sports facilities" }].map(s => (
            <div key={s.l}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 34, fontWeight: 700, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>{s.v}</div>
              <div style={{ fontSize: 12.5, color: "rgba(255,255,255,.55)", marginTop: 6, letterSpacing: ".06em", textTransform: "uppercase" }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Bottom fade into page */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 80, background: "linear-gradient(transparent, var(--bg))" }} />
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag>Life at SINCET</SectionTag>
          <h2>An education that happens outside the classroom, too.</h2>
        </div>
        <div className="bento">
          <div className="b b-4" style={{ padding: 0, overflow: "hidden" }}>
            <AIImage label="Campus quad · student life" aspect="16/9" tone="navy" src="https://sincet.ac.in/images/news_and_events/college.jpg" style={{ borderRadius: 0 }} />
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
          <div className="b b-3"><AIImage label="Hostel · life" aspect="4/3" tone="blue" src="https://sincet.ac.in/images/news_and_events/college_2.jpg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Hostel living</h3><p className="text-muted text-small mt-2">1,200 beds across 4 hostels. AC and non-AC options. RO water, mess with dietary preferences.</p></div>
          <div className="b b-3"><AIImage label="Sports stadium" aspect="4/3" tone="emerald" src="https://sincet.ac.in/images/news_and_events/sports_boys.jpg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Sports</h3><p className="text-muted text-small mt-2">Outdoor & indoor courts, 400m athletics track, gym, swimming pool, esports arena.</p></div>
          <div className="b b-3"><AIImage label="Cafeteria · multicuisine" aspect="4/3" tone="light" src="https://sincet.ac.in/images/news_and_events/college_3.jpg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Cafeteria</h3><p className="text-muted text-small mt-2">Three food courts, multi-cuisine options, vegetarian and Jain-friendly menus.</p></div>
          <div className="b b-3"><AIImage label="Cultural fest" aspect="4/3" tone="navy" src="https://sincet.ac.in/images/news_and_events/pongal1.jpeg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Cultural events</h3><p className="text-muted text-small mt-2">Annual fest Spectrum, Independence Day cultural week, college day, alumni meet.</p></div>
          <div className="b b-3"><AIImage label="Tech symposium" aspect="4/3" tone="blue" src="https://sincet.ac.in/images/news_and_events/techfest.jpeg" style={{ marginBottom: 14 }} /><h3 style={{ fontSize: 18 }}>Technical symposiums</h3><p className="text-muted text-small mt-2">TechSpark hackathon, paper presentations, robotics meets, IEEE chapter events.</p></div>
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
            { tone: "navy", lbl: "Annual sports day", c: "span 2 / span 2", src: "https://sincet.ac.in/images/news_and_events/sports_boys.jpg" },
            { tone: "blue", lbl: "Robotics workshop", c: "span 1 / span 1", src: "https://sincet.ac.in/images/news_and_events/hack1.jpeg" },
            { tone: "emerald", lbl: "Cultural night", c: "span 1 / span 1", src: "https://sincet.ac.in/images/news_and_events/pongal1.jpeg" },
            { tone: "light", lbl: "Convocation 2025", c: "span 2 / span 2", src: "https://sincet.ac.in/images/news_and_events/graduation1.jpeg" },
            { tone: "blue", lbl: "Lab demo · ECE", c: "span 1 / span 1", src: "https://sincet.ac.in/images/news_and_events/ece.jpeg" },
            { tone: "navy", lbl: "Hostel lounge", c: "span 1 / span 1", src: "https://sincet.ac.in/images/news_and_events/college_2.jpg" },
            { tone: "emerald", lbl: "Spectrum fest", c: "span 2 / span 1", src: "https://sincet.ac.in/images/news_and_events/pongal2.jpeg" },
            { tone: "light", lbl: "Library open hours", c: "span 2 / span 1", src: "https://sincet.ac.in/images/news_and_events/college.jpg" },
            { tone: "navy", lbl: "Hackathon final", c: "span 2 / span 1", src: "https://sincet.ac.in/images/news_and_events/hack.jpeg" },
          ].map((it, i) => (
            <div key={i} style={{ gridColumn: it.c.split(" / ")[0].replace("span ", "span "), gridRow: it.c.split(" / ")[1], borderRadius: 16, overflow: "hidden" }}>
              <AIImage label={it.lbl} tone={it.tone} src={it.src} aspect="auto" style={{ width: "100%", height: "100%", borderRadius: 16 }} />
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Facility Videos</SectionTag>
          <h2>See the campus for yourself.</h2>
          <p>Watch our latest video — more facility tours, hostel walkthroughs and lab demos coming soon on our YouTube channel.</p>
        </div>

        {/* Featured real video — full width */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, marginBottom: 28, alignItems: "start" }}>
          <FeaturedVideoCard
            ytId="WqwoiSJNqfs"
            title="Sir Issac Newton College of Engineering and Technology — Students Feedback"
            category="Student Life"
            description="Hear directly from SINCET students about their campus experience, facilities, faculty and career outcomes."
          />
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 20, padding: "12px 8px" }}>
            <div>
              <SectionTag>Official Channel</SectionTag>
              <h3 style={{ fontSize: 26, fontWeight: 700, marginTop: 12, lineHeight: 1.3 }}>More videos arriving on our YouTube channel.</h3>
              <p className="text-muted mt-4" style={{ fontSize: 15, lineHeight: 1.7 }}>
                We are building a library of campus tour videos, facility walkthroughs, student stories, placement celebrations and event highlights. Subscribe to stay updated.
              </p>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <a href={SINCET_YT_CHANNEL} target="_blank" rel="noopener" className="btn btn-primary" style={{ background: "#FF0000", border: "none" }}>
                <Icon name="play" size={14} fill="#fff" stroke="#fff" /> Subscribe on YouTube
              </a>
              <a href={SINCET_YT_CHANNEL} target="_blank" rel="noopener" className="btn btn-outline btn-sm">
                View Channel <Icon name="arrow" size={12} className="btn-arrow" />
              </a>
            </div>
          </div>
        </div>

        {/* Coming soon grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
          {COMING_SOON_VIDEOS.map(v => (
            <ComingSoonCard key={v.category} {...v} />
          ))}
        </div>
      </div>
    </section>

    <section className="section">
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
