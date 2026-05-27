/* app.jsx — Router + Visitor popup + Accessibility + Tweaks + Mount (v2) */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accentTheme": "sincet",
  "fontPair": "sora-jakarta",
  "density": "comfortable",
  "showFloatingCTA": true,
  "marqueeSpeed": 38
}/*EDITMODE-END*/;

const FONT_PAIRS = {
  "sora-jakarta": { display: "'Sora', system-ui, sans-serif", body: "'Plus Jakarta Sans', system-ui, sans-serif" },
  "manrope-inter": { display: "'Manrope', system-ui, sans-serif", body: "'Manrope', system-ui, sans-serif" },
  "jakarta-jakarta": { display: "'Plus Jakarta Sans', system-ui, sans-serif", body: "'Plus Jakarta Sans', system-ui, sans-serif" },
  "sora-sora": { display: "'Sora', system-ui, sans-serif", body: "'Sora', system-ui, sans-serif" },
};

const TweaksPanel = ({ tweaks, setTweaks, onClose }) => {
  const setKey = (k, v) => {
    setTweaks(prev => ({ ...prev, [k]: v }));
    try { window.parent.postMessage({ type: '__edit_mode_set_keys', edits: { [k]: v } }, '*'); } catch (e) {}
  };
  return (
    <div style={{ position: "fixed", bottom: 96, right: 24, width: 320, background: "#fff", border: "1px solid var(--line)", borderRadius: 18, boxShadow: "var(--shadow-3)", padding: 22, zIndex: 200, fontSize: 13 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
        <div>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16 }}>Tweaks</div>
          <div style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase", marginTop: 2 }}>Live · design variations</div>
        </div>
        <button onClick={onClose} style={{ width: 28, height: 28, borderRadius: 8, background: "var(--bg-3)", display: "grid", placeItems: "center" }}>✕</button>
      </div>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 8 }}>Typography</div>
        <select value={tweaks.fontPair} onChange={e => setKey("fontPair", e.target.value)} style={{ width: "100%", padding: "8px 10px", borderRadius: 8, border: "1px solid var(--line)", fontFamily: "var(--font-body)", fontSize: 13 }}>
          <option value="sora-jakarta">Sora + Plus Jakarta Sans</option>
          <option value="manrope-inter">Manrope (single)</option>
          <option value="jakarta-jakarta">Plus Jakarta Sans (single)</option>
          <option value="sora-sora">Sora (single)</option>
        </select>
      </div>
      <div style={{ marginBottom: 18 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--ink-3)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: 8 }}>Density</div>
        <div style={{ display: "flex", background: "var(--bg-3)", borderRadius: 8, padding: 3 }}>
          {["compact", "comfortable", "spacious"].map(d => (
            <button key={d} onClick={() => setKey("density", d)} style={{ flex: 1, padding: "7px 10px", borderRadius: 6, background: tweaks.density === d ? "#fff" : "transparent", boxShadow: tweaks.density === d ? "0 1px 3px rgba(0,0,0,.1)" : "none", fontSize: 12, fontWeight: 600, textTransform: "capitalize" }}>{d}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 600 }}>Floating CTAs</div>
        <button onClick={() => setKey("showFloatingCTA", !tweaks.showFloatingCTA)} style={{ width: 38, height: 22, borderRadius: 12, background: tweaks.showFloatingCTA ? "var(--maroon)" : "var(--line-2)", position: "relative", padding: 0 }}>
          <div style={{ width: 16, height: 16, borderRadius: "50%", background: "#fff", position: "absolute", top: 3, left: tweaks.showFloatingCTA ? 19 : 3, transition: "left .15s" }} />
        </button>
      </div>
    </div>
  );
};

const App = () => {
  const [route, setRoute] = useState("home");
  const [editMode, setEditMode] = useState(false);
  const [tweaks, setTweaks] = useState(TWEAK_DEFAULTS);
  const mainRef = useRef(null);

  // Visitor type system
  const [visitorType, setVisitorType] = useState(() => {
    try { return localStorage.getItem("sincet_visitor") || null; } catch(e) { return null; }
  });
  const [showVisitorPopup, setShowVisitorPopup] = useState(() => {
    try { return !localStorage.getItem("sincet_visitor_seen"); } catch(e) { return true; }
  });

  const selectVisitorType = (type) => {
    setVisitorType(type);
    setShowVisitorPopup(false);
    try { localStorage.setItem("sincet_visitor", type); localStorage.setItem("sincet_visitor_seen", "1"); } catch(e) {}
  };
  const dismissPopup = () => {
    setShowVisitorPopup(false);
    try { localStorage.setItem("sincet_visitor_seen", "1"); } catch(e) {}
  };

  // Accessibility settings
  const [a11ySettings, setA11ySettings] = useState(() => {
    try { return JSON.parse(localStorage.getItem("sincet_a11y") || "{}"); } catch(e) { return {}; }
  });
  useEffect(() => {
    try { localStorage.setItem("sincet_a11y", JSON.stringify(a11ySettings)); } catch(e) {}
  }, [a11ySettings]);

  const go = (r) => { setRoute(r); window.scrollTo({ top: 0, behavior: "instant" }); };

  // Edit mode
  useEffect(() => {
    const handler = (e) => {
      if (e.data?.type === '__activate_edit_mode') setEditMode(true);
      if (e.data?.type === '__deactivate_edit_mode') setEditMode(false);
    };
    window.addEventListener('message', handler);
    try { window.parent.postMessage({ type: '__edit_mode_available' }, '*'); } catch (err) {}
    return () => window.removeEventListener('message', handler);
  }, []);

  // Apply tweaks
  useEffect(() => {
    const root = document.documentElement;
    const fonts = FONT_PAIRS[tweaks.fontPair] || FONT_PAIRS["sora-jakarta"];
    root.style.setProperty("--font-display", fonts.display);
    root.style.setProperty("--font-body", fonts.body);
    const densities = { compact: "60px", comfortable: "100px", spacious: "140px" };
    document.querySelectorAll(".section:not(.section-sm)").forEach(s => {
      s.style.paddingTop = densities[tweaks.density];
      s.style.paddingBottom = densities[tweaks.density];
    });
  }, [tweaks]);

  // Routing
  let page;
  if (route.startsWith("department:")) {
    page = <DepartmentDetailPage deptKey={route.split(":")[1]} go={go} />;
  } else {
    switch (route) {
      case "home": page = <HomePage go={go} visitorType={visitorType} />; break;
      case "about": page = <AboutPage go={go} />; break;
      case "academics": page = <AcademicsPage go={go} />; break;
      case "departments": page = <DepartmentsListPage go={go} />; break;
      case "library": page = <LibraryPage go={go} />; break;
      case "admissions": page = <AdmissionsPage go={go} />; break;
      case "placements": page = <PlacementsPage go={go} />; break;
      case "recruiters": page = <RecruitersPage go={go} />; break;
      case "campus": page = <CampusPage go={go} />; break;
      case "infrastructure": page = <InfrastructurePage go={go} />; break;
      case "research": page = <ResearchPage go={go} />; break;
      case "iqac": page = <IQACPage go={go} />; break;
      case "naac": page = <NAACPage go={go} />; break;
      case "careers": page = <CareersPage go={go} />; break;
      case "coe": page = <COEPage go={go} />; break;
      case "gallery": page = <GalleryPage go={go} />; break;
      case "nirf": page = <NIRFPage go={go} />; break;
      case "events": page = <EventsPage go={go} />; break;
      case "alumni": page = <AlumniPage go={go} />; break;
      case "contact": page = <ContactPage go={go} />; break;
      case "downloads": page = <DownloadsPage go={go} />; break;
      case "notice": page = <NoticePage go={go} />; break;
      case "policies": page = <PoliciesPage go={go} />; break;
      case "elite": page = <ELITEPage go={go} />; break;
      case "clubs": page = <ClubsPage go={go} />; break;
      default: page = <HomePage go={go} visitorType={visitorType} />;
    }
  }

  const navKey = route.startsWith("department:") ? "departments" : route;

  return (
    <div className="app" ref={mainRef}>
      <div className="site-header">
        <Topbar />
        <Navbar page={navKey} go={go} visitorType={visitorType} />
        <AnnouncementBanner go={go} />
      </div>
      <main data-screen-label={route}>{page}</main>
      <Footer go={go} />

      {tweaks.showFloatingCTA && <FloatingCTA go={go} />}
      <AccessibilityPanel settings={a11ySettings} setSettings={setA11ySettings} />
      {visitorType && (
        <SwitchViewButton visitorType={visitorType} onClick={() => setShowVisitorPopup(true)} />
      )}

      {showVisitorPopup && (
        <VisitorPopup onSelect={selectVisitorType} onClose={dismissPopup} />
      )}

      {editMode && (
        <TweaksPanel tweaks={tweaks} setTweaks={setTweaks}
          onClose={() => { setEditMode(false); try { window.parent.postMessage({ type: '__edit_mode_dismissed' }, '*'); } catch (e) {} }} />
      )}
    </div>
  );
};

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
