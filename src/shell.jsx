/* shell.jsx — Topbar, Navbar, Footer, FloatingCTA (v2 · maroon/gold + visitor mode) */

const NAV_ITEMS = [
{ key: "home", label: "Home" },
{ key: "about", label: "About" },
{ key: "academics", label: "Academics" },
{ key: "departments", label: "Departments", mega: true },
{ key: "admissions", label: "Admissions" },
{ key: "placements", label: "Placements" },
{ key: "campus", label: "Campus Life" },
{ key: "elite", label: "ELITE", highlight: true },
{ key: "events", label: "Events" },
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
          {["About", "Academics", "Departments", "Admissions", "Placements", "Research"].map((x) =>
        <a key={x} href="#" onClick={(e) => {e.preventDefault();go(x.toLowerCase());}}>{x}</a>
        )}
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
          <a href="#" onClick={(e) => {e.preventDefault();go("elite");}}>ELITE Community</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("clubs");}}>Clubs</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("alumni");}}>Alumni Network</a>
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
          <a href="#" onClick={(e) => {e.preventDefault();go("policies");}}>IQAC</a>
          <a href="#" onClick={(e) => {e.preventDefault();go("policies");}}>NIRF / NAAC</a>
        </div>
      </div>
    </div>
  </footer>;


const FloatingCTA = ({ go }) =>
<div className="float-cta">
    <a href="#" className="fab wa" title="WhatsApp" aria-label="WhatsApp enquiry"><Icon name="wa" size={22} /></a>
    <a href="#" className="fab call" title="Call" aria-label="Call admissions"><Icon name="phone" size={20} /></a>
    <a href="#" className="fab apply" title="Apply" aria-label="Apply now" onClick={(e) => {e.preventDefault();go("admissions");}}><Icon name="sparkle" size={20} /></a>
  </div>;


Object.assign(window, { Topbar, Navbar, Footer, FloatingCTA, DEPARTMENTS, NAV_ITEMS, VISITOR_LABELS });