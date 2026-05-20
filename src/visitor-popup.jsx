/* visitor-popup.jsx — First-visit visitor type selector + Switch View button */

const VisitorPopup = ({ onSelect, onClose }) => {
  const visitors = [
    { key: "student", icon: "user", title: "I am a Student", note: "Departments, projects, campus life, placements" },
    { key: "parent", icon: "shield", title: "I am a Parent", note: "Safety, hostel, academics, placement support" },
    { key: "alumnus", icon: "award", title: "I am an Alumnus", note: "Alumni network, stories, mentorship, events" },
    { key: "recruiter", icon: "briefcase", title: "I am a Recruiter", note: "Talent pool, placement stats, hiring process" },
    { key: "admission", icon: "sparkle", title: "Looking for Admission", note: "Courses, eligibility, apply, scholarships" },
  ];
  return (
    <div className="visitor-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Choose how to explore">
      <div className="visitor-popup" onClick={e => e.stopPropagation()}>
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: "var(--cream)", display: "grid", placeItems: "center", margin: "0 auto 14px", border: "1px solid var(--line)" }}>
            <img src="assets/sincet-logo.png" alt="SINCET" style={{ width: 40, height: 40, objectFit: "contain" }} />
          </div>
        </div>
        <h2>How would you like to explore?</h2>
        <p>Select your role and we'll personalise content for you.</p>
        <div className="visitor-popup-grid">
          {visitors.map(v => (
            <div key={v.key} className="visitor-popup-card" onClick={() => onSelect(v.key)} tabIndex={0}
                 onKeyDown={e => e.key === "Enter" && onSelect(v.key)} role="button" aria-label={v.title}>
              <div className="vp-icon"><Icon name={v.icon} size={22} /></div>
              <h4>{v.title}</h4>
              <p>{v.note}</p>
            </div>
          ))}
          <div className="visitor-popup-card" onClick={onClose} tabIndex={0}
               onKeyDown={e => e.key === "Enter" && onClose()} role="button" aria-label="Skip and explore freely"
               style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div className="vp-icon" style={{ background: "var(--bg-3)", color: "var(--ink-3)" }}><Icon name="globe" size={22} /></div>
            <h4>Just Exploring</h4>
            <p>Browse everything freely</p>
          </div>
        </div>
        <button onClick={onClose} style={{ position: "absolute", top: 18, right: 18, width: 32, height: 32, borderRadius: 8, background: "var(--bg-3)", display: "grid", placeItems: "center", fontSize: 16 }} aria-label="Close">✕</button>
      </div>
    </div>
  );
};

const SwitchViewButton = ({ visitorType, onClick }) => (
  <button className="switch-view-btn" onClick={onClick} aria-label="Switch visitor view">
    <Icon name="users" size={14} />
    {visitorType ? VISITOR_LABELS[visitorType] : "Switch View"}
  </button>
);

Object.assign(window, { VisitorPopup, SwitchViewButton });
