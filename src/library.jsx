/* library.jsx — Library page */

const LibraryPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> Library</div>
        <h1>A library built for engineers who build things.</h1>
        <p className="lead">Over 45,000 volumes, 120+ national and international journals, dedicated digital lab, and 24×7 e-resource access — all within the campus.</p>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="bento">
          <div className="b b-3 dark">
            <span className="eyebrow" style={{ color: "rgba(255,255,255,.5)" }}>Total volumes</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 64, fontWeight: 700, color: "#fff", letterSpacing: "-.04em", marginTop: 8 }}>45,000+</div>
            <p style={{ color: "rgba(255,255,255,.6)", fontSize: 13, marginTop: 8 }}>Books across engineering, science, management and humanities.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Journals</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>120+</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>National and international periodicals, print and digital.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">E-Resources</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>3,000+</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>E-books and e-journals via NPTEL, DELNET, Springer.</p>
          </div>
          <div className="b b-3">
            <span className="eyebrow">Seating capacity</span>
            <div style={{ fontFamily: "var(--font-display)", fontSize: 56, fontWeight: 700, color: "var(--navy-900)", letterSpacing: "-.03em", marginTop: 8 }}>350</div>
            <p style={{ color: "var(--ink-3)", fontSize: 13, marginTop: 8 }}>Quiet reading hall, group study rooms, digital terminals.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag>Facilities</SectionTag>
          <h2>Everything a serious student needs under one roof.</h2>
        </div>
        <div className="grid-3">
          {[
            { i: "book", h: "Reading Halls", b: "Two large air-conditioned reading halls with 350 seating capacity and Wi-Fi access throughout." },
            { i: "cpu", h: "Digital Library", b: "40-terminal computer lab for accessing OPAC, DELNET, e-journals, NPTEL lectures and online databases." },
            { i: "users", h: "Group Study Rooms", b: "Four soundproofed group study rooms available for collaborative work, bookable via the library desk." },
            { i: "globe", h: "Internet Zone", b: "Dedicated internet zone for browsing academic resources, research databases and digital repositories." },
            { i: "file", h: "Reprographic Centre", b: "In-house printing, photocopying and scanning facility for students and faculty." },
            { i: "bell", h: "Current Awareness", b: "Display of latest journals, new arrivals, and circulation of relevant articles to departments." },
          ].map(f => (
            <div key={f.h} className="card card-hover card-pad">
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={f.i} size={20} /></div>
              <h3 style={{ fontSize: 17, marginTop: 16, fontWeight: 600 }}>{f.h}</h3>
              <p className="text-muted text-small mt-2">{f.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="section-head">
          <SectionTag tone="gold">Collections</SectionTag>
          <h2>Department-wise collection strength.</h2>
        </div>
        <div style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 16, overflow: "hidden" }}>
          {[
            { dept: "Computer Science & Engineering", books: "6,820", journals: "18", ebooks: "480" },
            { dept: "Electronics & Communication Engineering", books: "5,640", journals: "14", ebooks: "360" },
            { dept: "Electrical & Electronics Engineering", books: "4,920", journals: "12", ebooks: "310" },
            { dept: "Mechanical Engineering", books: "5,380", journals: "16", ebooks: "420" },
            { dept: "Artificial Intelligence & Data Science", books: "3,200", journals: "10", ebooks: "280" },
            { dept: "Information Technology", books: "4,100", journals: "12", ebooks: "310" },
            { dept: "Science & Humanities", books: "8,600", journals: "22", ebooks: "540" },
            { dept: "Management Studies (MBA)", books: "3,840", journals: "10", ebooks: "220" },
            { dept: "Agricultural Engineering", books: "3,500", journals: "8", ebooks: "190" },
          ].map((r, i, arr) => (
            <div key={r.dept} style={{ display: "grid", gridTemplateColumns: "1fr 120px 120px 120px", gap: 16, padding: "16px 28px", borderBottom: i < arr.length - 1 ? "1px solid var(--line)" : 0, alignItems: "center" }}>
              <div style={{ fontWeight: 500, fontSize: 14.5 }}>{r.dept}</div>
              <div style={{ textAlign: "center" }}><div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 600 }}>{r.books}</div><div style={{ fontSize: 11, color: "var(--ink-3)" }}>Books</div></div>
              <div style={{ textAlign: "center" }}><div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 600 }}>{r.journals}</div><div style={{ fontSize: 11, color: "var(--ink-3)" }}>Journals</div></div>
              <div style={{ textAlign: "center" }}><div style={{ fontFamily: "var(--font-mono)", fontSize: 14, fontWeight: 600 }}>{r.ebooks}</div><div style={{ fontSize: 11, color: "var(--ink-3)" }}>E-Books</div></div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
      <div className="container">
        <div className="section-head">
          <SectionTag tone="emerald">Digital Resources</SectionTag>
          <h2>Accessible 24×7 from campus and home.</h2>
        </div>
        <div className="grid-4">
          {[
            { h: "NPTEL", b: "Video lectures from IITs and IISc. Access to 1,000+ courses across all engineering streams." },
            { h: "DELNET", b: "National library network with access to 30+ million records and inter-library loan facility." },
            { h: "Springer Link", b: "Full-text access to Springer journals, books, and conference proceedings." },
            { h: "IEEE Xplore", b: "Digital library for IEEE publications covering electronics, electrical engineering and computing." },
            { h: "OPAC", b: "Online Public Access Catalogue to search the entire library collection from any device." },
            { h: "Shodhganga", b: "Reservoir of Indian theses and dissertations for research reference." },
            { h: "ProQuest", b: "Access to research databases, dissertations and streaming academic video." },
            { h: "NDL India", b: "National Digital Library of India — free access to millions of learning resources." },
          ].map(r => (
            <div key={r.h} className="card card-pad">
              <div style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 700, color: "var(--blue)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 10 }}>Resource</div>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>{r.h}</h3>
              <p className="text-muted text-small mt-2">{r.b}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="grid-2" style={{ gap: 48, alignItems: "center" }}>
          <div>
            <SectionTag>Library Hours & Rules</SectionTag>
            <h2 style={{ marginTop: 14, fontSize: 32 }}>Open every day, term and holidays.</h2>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { day: "Monday – Friday", time: "8:00 AM – 8:00 PM" },
                { day: "Saturday", time: "9:00 AM – 5:00 PM" },
                { day: "Sunday / Holidays", time: "10:00 AM – 4:00 PM" },
                { day: "Digital Lab", time: "8:00 AM – 10:00 PM (all days)" },
              ].map(h => (
                <div key={h.day} style={{ display: "flex", justifyContent: "space-between", padding: "14px 18px", background: "var(--bg-3)", borderRadius: 10 }}>
                  <div style={{ fontWeight: 500, fontSize: 14.5 }}>{h.day}</div>
                  <div style={{ fontFamily: "var(--font-mono)", fontSize: 13.5, color: "var(--ink-2)", fontWeight: 600 }}>{h.time}</div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <SectionTag tone="gold">Borrowing Policy</SectionTag>
            <h2 style={{ marginTop: 14, fontSize: 32 }}>Generous borrowing, minimal hassle.</h2>
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { role: "UG Students", books: "3 books", period: "14 days" },
                { role: "PG Students", books: "4 books", period: "21 days" },
                { role: "Research Scholars", books: "6 books", period: "30 days" },
                { role: "Faculty", books: "8 books", period: "Semester" },
              ].map(p => (
                <div key={p.role} style={{ display: "grid", gridTemplateColumns: "1fr 100px 100px", gap: 12, padding: "14px 18px", background: "var(--bg-3)", borderRadius: 10 }}>
                  <div style={{ fontWeight: 500, fontSize: 14.5 }}>{p.role}</div>
                  <div style={{ textAlign: "center" }}><span className="pill pill-blue">{p.books}</span></div>
                  <div style={{ textAlign: "center" }}><span className="pill pill-blue">{p.period}</span></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </>
);

Object.assign(window, { LibraryPage });
