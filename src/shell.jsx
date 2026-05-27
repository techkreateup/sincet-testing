/* shell.jsx — Topbar, Navbar, Footer, FloatingCTA (v2 · maroon/gold + visitor mode) */

const NAV_ITEMS = [
{ key: "home", label: "Home" },
{ key: "about", label: "About" },
{ key: "departments", label: "Departments", mega: true },
{ key: "library", label: "Library" },
{ key: "admissions", label: "Admissions" },
{ key: "placements", label: "Placements" },
{ key: "campus", label: "Facilities" },
{ key: "research", label: "Research" },
{ key: "iqac", label: "IQAC" },
{ key: "naac", label: "NAAC" },
{ key: "careers", label: "Careers" },
{ key: "coe", label: "COE" },
{ key: "elite", label: "ELITE", highlight: true },
{ key: "alumni", label: "Alumni" },
{ key: "contact", label: "Contact" }];


const DEPARTMENTS = [
{ key: "cse", short: "CSE", name: "Computer Science Engineering", desc: "Software, AI, full-stack, cloud, security" },
{ key: "aids", short: "AI&DS", name: "AI & Data Science", desc: "ML, deep learning, analytics, applied AI" },
{ key: "it", short: "IT", name: "Information Technology", desc: "Systems, networks, web, devops" },
{ key: "ece", short: "ECE", name: "Electronics & Communication", desc: "Embedded, VLSI, IoT, wireless" },
{ key: "eee", short: "EEE", name: "Electrical & Electronics", desc: "Power, EV systems, automation" },
{ key: "mech", short: "MECH", name: "Mechanical Engineering", desc: "Design, manufacturing, robotics, EV" },
{ key: "civil", short: "CIVIL", name: "Civil Engineering", desc: "Structures, construction, smart cities" },
{ key: "sh", short: "S&H", name: "Science & Humanities", desc: "Foundation sciences, communication" },
{ key: "mba", short: "MBA", name: "Management Studies", desc: "Business, analytics, leadership" }];


const VISITOR_LABELS = {
  student: "Student",
  parent: "Parent",
  alumnus: "Alumnus",
  recruiter: "Recruiter",
  admission: "Admission"
};

const Topbar = () =>
<div className="topbar">
    <div className="topbar-inner">
      <div className="topbar-left">
        <span><span className="dot" /> Admissions 2026 — Apply by July 15</span>
        <span style={{ opacity: .55 }}>•</span>
        <span>NAAC A+ · NBA Accredited · Anna University Affiliated</span>
      </div>
      <div className="topbar-right">
        <a href="#"><Icon name="phone" size={13} /> +91 4365 235 555</a>
        <a href="#"><Icon name="mail" size={13} /> admissions@sincet.ac.in</a>
        <a href="https://sirissacnewtoneducationalinstitutions.in/cms/authentication" target="_blank" rel="noopener" style={{ color: "#e0d87c" }}><Icon name="award" size={13} /> ERP Login</a>
        <a href="#" style={{ color: "#9ce0b3" }}><Icon name="wa" size={13} /> WhatsApp</a>
      </div>
    </div>
  </div>;


const Brand = ({ go }) =>
<a href="#" className="brand" onClick={(e) => {e.preventDefault();go("home");}}>
    <div className="brand-logo">
      <img src="assets/sincet-logo.png" alt="SINCET" />
    </div>
    <div className="brand-text">
      <strong>SINCET</strong>
      <small>Engineering · Innovation</small>
    </div>
  </a>;


const Navbar = ({ page, go, visitorType }) => {
  const [megaOpen, setMegaOpen] = useState(false);
  return (
    <nav className="nav" role="navigation" aria-label="Main navigation">
      <div className="nav-inner">
        <Brand go={go} />
        <div className="nav-links">
          {NAV_ITEMS.map((item) =>
          <div key={item.key} style={{ position: "relative" }}
          onMouseEnter={() => item.mega && setMegaOpen(true)}
          onMouseLeave={() => item.mega && setMegaOpen(false)}>
              <a href="#" className={"nav-link" + (page === item.key ? " active" : "")}
            style={item.highlight ? { color: "var(--maroon)", fontWeight: 700 } : {}}
            onClick={(e) => {e.preventDefault();go(item.key);}}>
                {item.label}
                {item.mega && <Icon name="arrowDown" size={11} />}
              </a>
              {item.mega &&
            <div className={"mega" + (megaOpen ? " open" : "")}>
                  <div className="mega-side">
                    <h4>Find your engineering path</h4>
                    <p>Nine specialised departments. Industry-aligned curriculum. Strong placements.</p>
                    <button className="btn btn-blue btn-sm" style={{ marginTop: 18 }} onClick={(e) => {e.preventDefault();go("departments");setMegaOpen(false);}}>
                      Explore all departments <Icon name="arrow" size={13} className="btn-arrow" />
                    </button>
                  </div>
                  <div className="mega-cols">
                    {DEPARTMENTS.map((d) =>
                <a key={d.key} href="#" className="mega-link" onClick={(e) => {e.preventDefault();go("department:" + d.key);setMegaOpen(false);}}>
                        <strong>{d.name}</strong>
                        <span>{d.desc}</span>
                      </a>
                )}
                  </div>
                </div>
            }
            </div>
          )}
        </div>
        <div className="nav-cta" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {visitorType && <span className="visitor-badge">{VISITOR_LABELS[visitorType]}</span>}
          <button className="btn btn-outline btn-sm" onClick={() => go("admissions")}><Icon name="download" size={13} /> Brochure</button>
          <button className="btn btn-blue btn-sm" onClick={() => go("admissions")}>Apply Now <Icon name="arrow" size={13} className="btn-arrow" /></button>
        </div>
      </div>
    </nav>);

};

const Footer = ({ go }) =>
<footer className="footer" role="contentinfo" style={{ backgroundColor: "rgb(21, 26, 71)" }}>
    <div className="container">
      <div className="footer-grid">
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "#fff", display: "grid", placeItems: "center", overflow: "hidden" }}>
              <img src="assets/sincet-logo.png" alt="SINCET" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "#fff", fontSize: 17 }}>SINCET</div>
              <div style={{ fontSize: 11, letterSpacing: ".14em", textTransform: "uppercase", color: "rgba(255,255,255,.5)" }}>Est. 2009 · Tamil Nadu</div>
            </div>
          </div>
          <p style={{ fontSize: 13.5, color: "#9a8f9f", lineHeight: 1.7, marginTop: 18, maxWidth: 340 }}>
            Sir Issac Newton College of Engineering and Technology — building career-ready engineers with industry-aligned curriculum, smart learning spaces and a placement-driven culture.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 22 }}>
            {["instagram", "linkedin", "youtube", "twitter"].map((n) =>
          <a key={n} href="#" style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,.06)", display: "grid", placeItems: "center", color: "#cfc6d0" }}><Icon name={n} size={15} /></a>
          )}
          </div>
        </div>
        <div>
          <h5>Explore</h5>
          {["About", "Library", "Admissions", "Placements", "Research", "Careers"].map((x) =>
        <a key={x} href="#" onClick={(e) => {e.preventDefault();go(x.toLowerCase());}}>{x}</a>
        )}
          <a href="#" onClick={(e) => {e.preventDefault();go("gallery");}}>Gallery</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("nirf");}}>NIRF</a>
        </div>
        <div>
          <h5>Departments</h5>
          {DEPARTMENTS.slice(0, 6).map((d) =>
        <a key={d.key} href="#" onClick={(e) => {e.preventDefault();go("department:" + d.key);}}>{d.name}</a>
        )}
        </div>
        <div>
          <h5>Quick Access</h5>
          <a href="#" onClick={(e) => {e.preventDefault();go("downloads");}}>Downloads</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("notice");}}>Notice Board</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("iqac");}}>IQAC</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("naac");}}>NAAC</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("coe");}}>COE / Exams</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("gallery");}}>Gallery</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("contact");}}>Contact</a>
        </div>
        <div>
          <h5>Get updates</h5>
          <p style={{ fontSize: 13, color: "#9a8f9f" }}>Monthly news on admissions, placements & campus events.</p>
          <form className="newsletter" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="you@email.com" aria-label="Email for newsletter" />
            <button type="submit">Subscribe</button>
          </form>
          <div style={{ marginTop: 20, padding: "14px 0", borderTop: "1px solid rgba(255,255,255,.08)", color: "#9a8f9f", fontSize: 13 }}>
            <div style={{ display: "flex", alignItems: "start", gap: 10 }}>
              <Icon name="pin" size={14} />
              <span>Pappakovil, Nagapattinam<br />Tamil Nadu — 611 102</span>
            </div>
          </div>
          <div style={{ marginTop: 14, display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["NAAC", "NBA", "AICTE", "Anna University", "NIRF"].map((b) =>
          <div key={b} style={{ padding: "6px 10px", background: "rgba(255,255,255,.06)", borderRadius: 6, fontSize: 10, fontWeight: 700, letterSpacing: ".08em", color: "rgba(255,255,255,.5)" }}>{b}</div>
          )}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div>© 2026 Sir Issac Newton College of Engineering and Technology · All rights reserved</div>
        <div style={{ display: "flex", gap: 18 }}>
          <a href="#" onClick={(e) => {e.preventDefault();go("policies");}}>Privacy</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("policies");}}>Terms</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("policies");}}>Anti-Ragging</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("iqac");}}>IQAC</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("nirf");}}>NIRF</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("naac");}}>NAAC</a>
        </div>
      </div>
    </div>
  </footer>;


const FloatingCTA = ({ go }) =>
<div className="float-cta">
    <a href="#" className="fab wa" title="WhatsApp" aria-label="WhatsApp enquiry">
      <svg width="22" height="22" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
        <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-1.173.166-.695.166-1.29.116-1.416-.049-.124-.183-.198-.38-.297z"/>
      </svg>
    </a>
    <a href="#" className="fab call" title="Call" aria-label="Call admissions"><Icon name="phone" size={20} /></a>
    <a href="#" className="fab apply" title="Apply" aria-label="Apply now" onClick={(e) => {e.preventDefault();go("admissions");}}><Icon name="sparkle" size={20} /></a>
  </div>;

const ANNOUNCEMENTS = [
  { text: "Autonomous Status Conferred by UGC and Anna University.", isNew: true },
  { text: "Project Work Viva-Voce Examination: 27.05.2026 for all U.G. and P.G. programmes (for CSE: 27.05.2026 and 29.05.2026)", isNew: true },
  { text: "End Semester Practical Examinations: 29.05.2026 to 04.06.2026", isNew: true },
  { text: "End Semester Theory Examinations: 5.6.2026 to 6.7.2026", isNew: true },
];

const AnnouncementBanner = ({ go }) => {
  const [closed, setClosed] = useState(false);
  if (closed) return null;
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];
  return (
    <div className="announce-bar" role="marquee" aria-label="Announcements">
      <div className="announce-label">
        <Icon name="bell" size={13} />
        <span>ANNOUNCEMENTS</span>
      </div>
      <div className="announce-track-wrap">
        <div className="announce-track">
          {items.map((a, i) => (
            <span key={i} className="announce-item">
              {a.isNew && <span className="announce-new">NEW</span>}
              {a.text}
              <span className="announce-sep">◆</span>
            </span>
          ))}
        </div>
      </div>
      <button className="announce-close" aria-label="Close announcements" onClick={() => setClosed(true)}>
        <Icon name="x" size={13} />
      </button>
    </div>
  );
};

Object.assign(window, { Topbar, Navbar, Footer, FloatingCTA, AnnouncementBanner, DEPARTMENTS, NAV_ITEMS, VISITOR_LABELS });