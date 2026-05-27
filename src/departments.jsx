/* departments.jsx — Departments list page + Department detail page */

const DEPARTMENT_DATA = {
  cse: {
    name: "Computer Science Engineering",
    short: "CSE", img: "https://sincet.ac.in/images/news_and_events/dcse.jpeg",
    tagline: "Where ideas become software, software becomes products, and graduates become engineers companies fight to hire.",
    hod: "Dr. S. Anitha · M.Tech, PhD (Anna University)",
    seats: 120, founded: 2009, faculty: 28, accred: "NBA Accredited · Tier 1",
    about: "The flagship CSE program at SINCET combines deep computer-science fundamentals with a build-first studio model. Every cohort ships at least four production-grade projects before graduation and earns at least three industry-tool certifications.",
    courses: ["Data structures & algorithms", "Operating systems", "Database systems", "Computer networks", "Object-oriented design", "AI & machine learning", "Cloud computing", "Cybersecurity", "Web technologies", "Distributed systems", "Compiler design", "Software engineering"],
    skills: ["Full-stack development", "AI & Machine Learning", "Cloud computing", "Cybersecurity", "Data analytics", "Mobile development", "DevOps", "System design"],
    labs: ["AI/ML research lab", "Cloud-native sandbox", "Cybersecurity range", "Software studio (200 workstations)", "Mobile development lab", "High-performance computing cluster"],
    careers: [
      { icon: "code", title: "Software Engineer", pkg: "₹4.5–18 LPA" },
      { icon: "cpu", title: "AI / ML Engineer", pkg: "₹6–24 LPA" },
      { icon: "cloud", title: "Cloud Engineer", pkg: "₹5–16 LPA" },
      { icon: "shield", title: "Cybersecurity Analyst", pkg: "₹5–14 LPA" },
    ],
    recruiters: ["TCS", "Infosys", "Wipro", "Zoho", "Freshworks", "Mu Sigma", "Accenture", "Cognizant", "Capgemini", "HCL"],
  },
  aids: {
    name: "AI & Data Science",
    short: "AI&DS", img: "https://sincet.ac.in/images/news_and_events/datascience.jpeg",
    tagline: "The youngest, fastest-growing department — applied AI, data engineering, and the modelling skills companies pay a premium for.",
    hod: "Dr. P. Lakshmi · M.E., PhD (IIIT Hyderabad)",
    seats: 60, founded: 2022, faculty: 14, accred: "AICTE Approved",
    about: "AI & Data Science is SINCET's newest engineering program. Built from the ground up around the modern AI stack — Python, PyTorch, MLOps, applied modelling — with a curriculum reviewed every year by an industry advisory board.",
    courses: ["Python for data science", "Linear algebra & probability", "Machine learning", "Deep learning", "NLP & LLMs", "MLOps & deployment", "Big data systems", "Computer vision", "Reinforcement learning", "Applied statistics", "Data engineering", "Responsible AI"],
    skills: ["Machine learning", "Deep learning", "Data engineering", "MLOps", "Statistical analysis", "Computer vision", "NLP & LLMs", "Data visualisation"],
    labs: ["AI research lab (GPU cluster)", "Data engineering lab", "Computer vision studio", "Applied AI sandbox"],
    careers: [
      { icon: "cpu", title: "Data Scientist", pkg: "₹6–22 LPA" },
      { icon: "chart", title: "Data Analyst", pkg: "₹4–11 LPA" },
      { icon: "sparkle", title: "AI Research Assistant", pkg: "₹6–18 LPA" },
      { icon: "globe", title: "MLOps Engineer", pkg: "₹5–16 LPA" },
    ],
    recruiters: ["Mu Sigma", "Fractal", "ZS Associates", "Tiger Analytics", "TCS Research", "Infosys", "Zoho"],
  },
  it: {
    name: "Information Technology",
    short: "IT", img: "https://sincet.ac.in/images/news_and_events/it.jpeg",
    tagline: "The application-and-systems engineering department — full-stack, devops, security and the practical side of computing.",
    hod: "Dr. K. Sundararajan · M.Tech, PhD",
    seats: 60, founded: 2010, faculty: 16, accred: "NBA Accredited",
    about: "Information Technology at SINCET focuses on the application side of computing — full-stack development, networks, DevOps, information security and applied systems. The program is highly placement-aligned with consistent 98%+ placement.",
    courses: ["Web technologies", "Mobile development", "DevOps & cloud", "Information security", "Computer networks", "Database systems", "Software project management", "System design", "API design", "Distributed systems", "ITIL & service mgmt", "Penetration testing"],
    skills: ["Full-stack development", "DevOps", "Cybersecurity", "Network engineering", "System administration", "Cloud platforms", "API development", "Database design"],
    labs: ["Software studio", "Networks lab", "Cybersecurity range", "DevOps sandbox", "Mobile development lab"],
    careers: [
      { icon: "code", title: "Full-stack Developer", pkg: "₹4–16 LPA" },
      { icon: "cloud", title: "DevOps Engineer", pkg: "₹5–16 LPA" },
      { icon: "shield", title: "Security Analyst", pkg: "₹4.5–13 LPA" },
      { icon: "layers", title: "Systems Engineer", pkg: "₹4–11 LPA" },
    ],
    recruiters: ["Infosys", "Wipro", "TCS", "Cognizant", "HCL", "Tech Mahindra", "Hexaware"],
  },
  ece: {
    name: "Electronics & Communication",
    short: "ECE", img: "https://sincet.ac.in/images/news_and_events/ece.jpeg",
    tagline: "Where hardware meets software — embedded systems, VLSI, IoT, wireless networks and the silicon revolution.",
    hod: "Dr. M. Rajesh · M.E., PhD (IIT Madras)",
    seats: 60, founded: 2009, faculty: 18, accred: "NBA Accredited · Tier 1",
    about: "ECE at SINCET is among the oldest departments — with deep strengths in embedded systems, VLSI design, IoT and signal processing. The department's VLSI lab is partnered with Cadence and Synopsys.",
    courses: ["Digital electronics", "Analog circuit design", "VLSI design", "Embedded systems", "Microprocessors", "Signal processing", "Communication systems", "Antenna theory", "Wireless networks", "IoT systems", "DSP applications", "FPGA design"],
    skills: ["Embedded systems", "VLSI design", "IoT", "PCB design", "Signal processing", "Wireless communication", "FPGA programming", "RF design"],
    labs: ["VLSI design lab (Cadence)", "Embedded systems lab", "IoT prototyping lab", "Signal processing lab", "RF & microwave lab", "PCB fabrication"],
    careers: [
      { icon: "chip", title: "Embedded Engineer", pkg: "₹4–12 LPA" },
      { icon: "cpu", title: "VLSI Design Engineer", pkg: "₹6–22 LPA" },
      { icon: "globe", title: "IoT Engineer", pkg: "₹4.5–12 LPA" },
      { icon: "layers", title: "Network Engineer", pkg: "₹4–11 LPA" },
    ],
    recruiters: ["Bosch", "TI", "Tessolve", "Sandisk", "Renesas", "Mphasis", "Tech Mahindra"],
  },
  eee: {
    name: "Electrical & Electronics",
    short: "EEE", img: "https://sincet.ac.in/images/news_and_events/deee.jpeg",
    tagline: "Powering the EV, renewables and automation industries — from grid systems to battery management.",
    hod: "Dr. V. Sundaram · M.E., PhD",
    seats: 60, founded: 2009, faculty: 14, accred: "AICTE Approved",
    about: "EEE at SINCET focuses on the electrical systems that power modern industry — power electronics, EV systems, renewables and industrial automation. The department runs an EV research cell in partnership with TVS Motors.",
    courses: ["Circuit theory", "Electrical machines", "Power systems", "Power electronics", "Control systems", "EV technology", "Renewable energy", "Smart grid", "Industrial automation", "Drives & control", "Battery management", "Energy management"],
    skills: ["Power systems", "EV technology", "Renewable energy", "Industrial automation", "PLC & SCADA", "Battery management", "Drives & motors", "Smart grid"],
    labs: ["Power electronics lab", "EV research cell", "Renewable energy lab", "Industrial automation lab", "Power systems simulator"],
    careers: [
      { icon: "bolt", title: "Power Engineer", pkg: "₹3.5–10 LPA" },
      { icon: "cpu", title: "EV Systems Engineer", pkg: "₹5–14 LPA" },
      { icon: "chip", title: "Automation Engineer", pkg: "₹4–11 LPA" },
      { icon: "leaf", title: "Renewables Engineer", pkg: "₹4.5–12 LPA" },
    ],
    recruiters: ["TVS Motors", "Hyundai", "L&T", "Mahindra", "ABB", "Siemens", "BHEL"],
  },
  mech: {
    name: "Mechanical Engineering",
    short: "MECH", img: "https://sincet.ac.in/images/news_and_events/mechanical.jpeg",
    tagline: "Designing, building and manufacturing — from EV drivetrains to robotic assembly lines.",
    hod: "Dr. R. Sivakumar · M.E., PhD",
    seats: 60, founded: 2009, faculty: 18, accred: "NBA Accredited",
    about: "Mechanical Engineering at SINCET combines classical mechanical fundamentals with modern industry focus — EV systems, advanced manufacturing, robotics and design for additive manufacturing.",
    courses: ["Engineering mechanics", "Thermodynamics", "Machine design", "Manufacturing processes", "CAD/CAM", "Robotics", "EV systems", "Additive manufacturing", "Industrial engineering", "Fluid mechanics", "Mechatronics", "Industry 4.0"],
    skills: ["CAD design", "Manufacturing", "Robotics", "EV systems", "3D printing", "Industrial automation", "Quality engineering", "Industry 4.0"],
    labs: ["CAD/CAM lab", "Robotics & automation lab", "EV research lab", "3D printing & rapid prototyping", "CNC workshop", "Materials testing lab"],
    careers: [
      { icon: "wrench", title: "Design Engineer", pkg: "₹3.5–10 LPA" },
      { icon: "cpu", title: "Manufacturing Engineer", pkg: "₹3.5–9 LPA" },
      { icon: "bolt", title: "EV Engineer", pkg: "₹5–14 LPA" },
      { icon: "chip", title: "Automation Engineer", pkg: "₹4–12 LPA" },
    ],
    recruiters: ["TVS Motors", "Hyundai", "Mahindra", "L&T", "Bosch", "Royal Enfield", "Ashok Leyland"],
  },
  civil: {
    name: "Civil Engineering",
    short: "CIVIL", img: "https://sincet.ac.in/images/news_and_events/info.jpeg",
    tagline: "Building the cities and infrastructure of the next century — smart structures, sustainable design, green construction.",
    hod: "Dr. T. Devanand · M.E., PhD",
    seats: 60, founded: 2010, faculty: 12, accred: "AICTE Approved",
    about: "Civil Engineering at SINCET prepares engineers for the next phase of urban infrastructure — smart cities, sustainable construction, BIM-driven design and earthquake-resistant structures.",
    courses: ["Structural analysis", "Concrete technology", "Geotechnical engineering", "Transportation engineering", "Environmental engineering", "Surveying", "BIM & GIS", "Smart cities", "Construction management", "Hydraulics", "Earthquake engineering", "Sustainable design"],
    skills: ["Structural design", "BIM (Revit)", "AutoCAD", "GIS mapping", "Construction management", "Surveying", "Project planning", "Sustainable design"],
    labs: ["Structural engineering lab", "Geotechnical lab", "BIM & GIS studio", "Materials testing", "Hydraulics & fluid mechanics", "Surveying field equipment"],
    careers: [
      { icon: "building", title: "Structural Engineer", pkg: "₹3.5–9 LPA" },
      { icon: "wrench", title: "Construction Manager", pkg: "₹3.5–8 LPA" },
      { icon: "globe", title: "Smart Cities Engineer", pkg: "₹4.5–11 LPA" },
      { icon: "leaf", title: "Environmental Engineer", pkg: "₹4–10 LPA" },
    ],
    recruiters: ["L&T", "Larsen & Toubro Construction", "Shapoorji Pallonji", "Tata Projects", "Mahindra Construction"],
  },
  sh: {
    name: "Science & Humanities",
    short: "S&H", img: "https://sincet.ac.in/images/news_and_events/college.jpg",
    tagline: "The foundation that holds every engineering program together — mathematics, sciences, communication and language.",
    hod: "Dr. K. Mahalakshmi · M.Sc, PhD",
    seats: 0, founded: 2009, faculty: 32, accred: "—",
    about: "Science & Humanities is the foundational department for all first-year engineering students. We teach the mathematics, physics, chemistry, communication and professional skills that every engineering specialisation builds on.",
    courses: ["Engineering mathematics", "Engineering physics", "Engineering chemistry", "Technical English", "Communication skills", "Environmental science", "Professional ethics", "Business communication", "Critical thinking", "Aptitude & reasoning"],
    skills: ["Applied mathematics", "Physics fundamentals", "Communication", "Professional ethics", "Critical thinking", "Aptitude"],
    labs: ["Physics lab", "Chemistry lab", "Language lab", "Communication studio"],
    careers: [],
    recruiters: [],
  },
  mba: {
    name: "Management Studies",
    short: "MBA", img: "https://sincet.ac.in/images/news_and_events/mba.jpeg",
    tagline: "An MBA built for engineers — analytics, technology management and the business of innovation.",
    hod: "Dr. A. Rajendran · MBA, PhD",
    seats: 60, founded: 2015, faculty: 12, accred: "AICTE Approved",
    about: "The MBA program at SINCET is built for engineers who want to lead — combining classic management education with modern technology, analytics and entrepreneurship tracks.",
    courses: ["Marketing management", "Financial management", "Operations management", "Strategic management", "Business analytics", "Human resources", "Entrepreneurship", "Digital marketing", "Supply chain", "Organizational behavior", "Business law", "Innovation management"],
    skills: ["Business analytics", "Strategic thinking", "Financial modelling", "Marketing", "Operations", "Leadership", "Communication", "Entrepreneurship"],
    labs: ["Business analytics lab", "Bloomberg terminal", "Innovation hub", "Case-study studio"],
    careers: [
      { icon: "chart", title: "Business Analyst", pkg: "₹5–14 LPA" },
      { icon: "briefcase", title: "Operations Manager", pkg: "₹5–12 LPA" },
      { icon: "sparkle", title: "Product Manager", pkg: "₹8–22 LPA" },
      { icon: "globe", title: "Marketing Manager", pkg: "₹5–14 LPA" },
    ],
    recruiters: ["TCS", "Infosys", "Deloitte", "EY", "KPMG", "Zoho"],
  },
};

const DepartmentsListPage = ({ go }) => (
  <>
    <section className="page-hero">
      <div className="container">
        <div className="crumb">Home <span className="arr">›</span> Departments</div>
        <h1>Nine departments. One commitment to outcomes.</h1>
        <p className="lead">Explore SINCET's engineering, science and management programs — each with its own labs, faculty and recruiter network.</p>
        <div className="page-hero-meta">
          <div className="item"><div className="v">9</div><div className="l">Specialised departments</div></div>
          <div className="item"><div className="v">180+</div><div className="l">Full-time faculty</div></div>
          <div className="item"><div className="v">42</div><div className="l">Active labs</div></div>
          <div className="item"><div className="v">1,440</div><div className="l">Annual intake</div></div>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div className="dept-grid">
          {DEPARTMENTS.map((d, i) => {
            const data = DEPARTMENT_DATA[d.key];
            return (
              <a key={d.key} href="#" className="dept-card" onClick={(e) => { e.preventDefault(); go("department:" + d.key); }}>
                <div className="img">
                  <div className="img-tag">{d.short}</div>
                  {data.img && <img src={data.img} alt={d.name} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.7 }} />}
                </div>
                <div className="body">
                  <h3>{d.name}</h3>
                  <p className="desc">{d.desc}</p>
                  <div className="meta">
                    <span><b>{data.seats || "—"}</b> seats</span>
                    <span>•</span>
                    <span><b>{data.faculty}</b> faculty</span>
                    <span style={{ marginLeft: "auto", color: "var(--blue)", fontWeight: 700 }}>View <Icon name="arrow" size={12} /></span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  </>
);

const DepartmentDetailPage = ({ deptKey, go }) => {
  const d = DEPARTMENT_DATA[deptKey] || DEPARTMENT_DATA.cse;
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="crumb">
            Home <span className="arr">›</span>
            <a href="#" onClick={(e) => { e.preventDefault(); go("departments"); }} style={{ marginLeft: 6, color: "rgba(255,255,255,.85)" }}>Departments</a>
            <span className="arr">›</span> {d.short}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 56, alignItems: "end", marginTop: 8 }}>
            <div>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ background: "var(--blue)", color: "#fff", padding: "5px 12px", borderRadius: 999, fontSize: 12, fontWeight: 700, letterSpacing: ".08em" }}>{d.short}</span>
                <span style={{ color: "rgba(255,255,255,.6)", fontSize: 13 }}>{d.accred}</span>
              </div>
              <h1>{d.name}</h1>
              <p className="lead">{d.tagline}</p>
              <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
                <button className="btn btn-blue btn-lg">Enquire about this course <Icon name="arrow" size={14} className="btn-arrow" /></button>
                <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}><Icon name="download" size={14} /> Download syllabus</button>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { v: d.seats || "—", l: "Annual intake" },
                { v: d.faculty, l: "Faculty" },
                { v: d.labs.length, l: "Labs & facilities" },
                { v: d.founded, l: "Established" },
              ].map(s => (
                <div key={s.l} style={{ background: "rgba(255,255,255,.06)", border: "1px solid rgba(255,255,255,.1)", padding: 22, borderRadius: 16 }}>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 700, color: "#fff", letterSpacing: "-.02em" }}>{s.v}</div>
                  <div style={{ fontSize: 12.5, color: "rgba(255,255,255,.6)", marginTop: 4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 56, alignItems: "start" }}>
            <div>
              <SectionTag>About the department</SectionTag>
              <h2 style={{ fontSize: 36, marginTop: 14 }}>{d.about.split(".")[0]}.</h2>
              <p style={{ color: "var(--ink-3)", marginTop: 18, fontSize: 16, lineHeight: 1.7 }}>{d.about}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 28, padding: 18, background: "var(--bg-3)", borderRadius: 14 }}>
                <div style={{ width: 52, height: 52, borderRadius: "50%", background: "var(--navy-900)", color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 700 }}>HoD</div>
                <div>
                  <div style={{ fontSize: 12.5, color: "var(--ink-3)", fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase" }}>Head of Department</div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 17, marginTop: 2 }}>{d.hod}</div>
                </div>
              </div>
            </div>
            <AIImage label={d.name + " · Department visual"} aspect="4/5" tone={["navy", "blue", "emerald", "light"][deptKey.charCodeAt(0) % 4]} src={d.img} />
          </div>
        </div>
      </section>

      {d.careers.length > 0 && (
        <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
          <div className="container">
            <div className="section-head">
              <SectionTag tone="emerald">Career paths</SectionTag>
              <h2>Where {d.short} graduates go.</h2>
            </div>
            <div className="grid-4">
              {d.careers.map(c => (
                <div key={c.title} className="card card-hover card-pad">
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: "var(--blue-soft)", color: "var(--blue)", display: "grid", placeItems: "center" }}><Icon name={c.icon} size={20} /></div>
                  <h4 style={{ fontSize: 17, marginTop: 16, fontWeight: 600 }}>{c.title}</h4>
                  <div style={{ fontFamily: "var(--font-display)", color: "var(--emerald)", fontWeight: 700, marginTop: 8, fontSize: 14 }}>{c.pkg}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ gap: 48, alignItems: "start" }}>
            <div>
              <SectionTag>Courses offered</SectionTag>
              <h3 style={{ fontSize: 28, marginTop: 14 }}>The curriculum.</h3>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 22 }}>
                {d.courses.map(c => <span key={c} className="pill pill-blue" style={{ padding: "8px 14px", fontSize: 13 }}>{c}</span>)}
              </div>
            </div>
            <div>
              <SectionTag tone="emerald">Skills you will learn</SectionTag>
              <h3 style={{ fontSize: 28, marginTop: 14 }}>What you walk out knowing.</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 22 }}>
                {d.skills.map(s => (
                  <div key={s} className="card card-pad" style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 24, height: 24, borderRadius: 6, background: "var(--emerald-soft)", color: "var(--emerald)", display: "grid", placeItems: "center" }}><Icon name="check" size={13} /></div>
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "#fff", borderTop: "1px solid var(--line)" }}>
        <div className="container">
          <div className="section-head">
            <SectionTag tone="gold">Labs & facilities</SectionTag>
            <h2>Where the work happens.</h2>
          </div>
          <div className="grid-3">
            {d.labs.map((lab, i) => (
              <div key={lab} className="card card-hover" style={{ overflow: "hidden" }}>
                <AIImage label={lab} aspect="16/10" tone={["navy", "blue", "emerald", "light"][i % 4]} src={["https://sincet.ac.in/images/news_and_events/coe.jpg","https://sincet.ac.in/images/news_and_events/skill_lab.jpg","https://sincet.ac.in/images/news_and_events/coes.jpg","https://sincet.ac.in/images/news_and_events/skill_lapss.jpg","https://sincet.ac.in/images/news_and_events/ece.jpeg","https://sincet.ac.in/images/news_and_events/ece2.jpeg"][i % 6]} style={{ borderRadius: 0 }} />
                <div className="card-pad">
                  <h4 style={{ fontSize: 17, fontWeight: 600 }}>{lab}</h4>
                  <p className="text-muted text-small mt-2">Equipped with industry-standard tooling and dedicated lab assistants. Open beyond class hours.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {d.recruiters.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head">
              <SectionTag>Recruiters</SectionTag>
              <h2>Who hires from {d.short}.</h2>
            </div>
            <div className="recruiter-grid">
              {d.recruiters.map(r => <div key={r} className="recruiter-cell">{r}</div>)}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div style={{ background: "var(--navy-900)", color: "#fff", borderRadius: 24, padding: "56px 48px", display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 48, alignItems: "center" }}>
            <div>
              <h2 style={{ color: "#fff", fontSize: 36, maxWidth: 500 }}>Interested in {d.name}?</h2>
              <p style={{ color: "rgba(255,255,255,.7)", marginTop: 14, fontSize: 16 }}>Speak to the department, get the full syllabus, or visit the labs in person.</p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <button className="btn btn-blue btn-lg">Enquire about this course <Icon name="arrow" size={14} className="btn-arrow" /></button>
              <button className="btn btn-outline btn-lg" style={{ background: "rgba(255,255,255,.06)", color: "#fff", borderColor: "rgba(255,255,255,.15)" }}><Icon name="download" size={14} /> Download syllabus</button>
              <button className="btn btn-wa btn-lg"><Icon name="wa" size={14} /> WhatsApp the department</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

Object.assign(window, { DepartmentsListPage, DepartmentDetailPage, DEPARTMENT_DATA });
