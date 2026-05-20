/* accessibility.jsx — Accessibility settings panel */

const AccessibilityPanel = ({ settings, setSettings }) => {
  const [open, setOpen] = useState(false);
  const toggle = (key) => setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  const setFontSize = (delta) => {
    setSettings(prev => {
      const next = Math.max(12, Math.min(24, (prev.fontSize || 16) + delta));
      return { ...prev, fontSize: next };
    });
  };
  const resetFont = () => setSettings(prev => ({ ...prev, fontSize: 16 }));

  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = (settings.fontSize || 16) + "px";
    root.classList.toggle("a11y-high-contrast", !!settings.highContrast);
    root.classList.toggle("a11y-reduce-motion", !!settings.reduceMotion);
    root.classList.toggle("a11y-dyslexia", !!settings.dyslexiaFont);
    root.classList.toggle("a11y-spacing", !!settings.textSpacing);
  }, [settings]);

  return (
    <>
      <button className="a11y-btn" onClick={() => setOpen(!open)} aria-label="Accessibility settings" title="Accessibility settings">
        <Icon name="a11y" size={22} />
      </button>
      {open && (
        <div className="a11y-panel" role="dialog" aria-label="Accessibility settings">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 15 }}>Accessibility</div>
              <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 2 }}>Adjust for your needs</div>
            </div>
            <button onClick={() => setOpen(false)} style={{ width: 28, height: 28, borderRadius: 8, background: "var(--bg-3)", display: "grid", placeItems: "center" }} aria-label="Close accessibility panel">✕</button>
          </div>

          <div className="a11y-row">
            <span style={{ fontWeight: 600 }}>Font size</span>
            <div className="a11y-font-btns">
              <button onClick={() => setFontSize(-1)} aria-label="Decrease font size">A−</button>
              <button onClick={resetFont} aria-label="Reset font size" style={{ fontSize: 11 }}>Reset</button>
              <button onClick={() => setFontSize(1)} aria-label="Increase font size">A+</button>
            </div>
          </div>

          <div className="a11y-row">
            <span style={{ fontWeight: 600 }}>High contrast</span>
            <button className={"a11y-toggle " + (settings.highContrast ? "on" : "off")} onClick={() => toggle("highContrast")} aria-label="Toggle high contrast" role="switch" aria-checked={!!settings.highContrast}>
              <span></span>
            </button>
          </div>

          <div className="a11y-row">
            <span style={{ fontWeight: 600 }}>Reduce motion</span>
            <button className={"a11y-toggle " + (settings.reduceMotion ? "on" : "off")} onClick={() => toggle("reduceMotion")} aria-label="Toggle reduce motion" role="switch" aria-checked={!!settings.reduceMotion}>
              <span></span>
            </button>
          </div>

          <div className="a11y-row">
            <span style={{ fontWeight: 600 }}>Dyslexia font</span>
            <button className={"a11y-toggle " + (settings.dyslexiaFont ? "on" : "off")} onClick={() => toggle("dyslexiaFont")} aria-label="Toggle dyslexia-friendly font" role="switch" aria-checked={!!settings.dyslexiaFont}>
              <span></span>
            </button>
          </div>

          <div className="a11y-row">
            <span style={{ fontWeight: 600 }}>Extra text spacing</span>
            <button className={"a11y-toggle " + (settings.textSpacing ? "on" : "off")} onClick={() => toggle("textSpacing")} aria-label="Toggle extra text spacing" role="switch" aria-checked={!!settings.textSpacing}>
              <span></span>
            </button>
          </div>

          <div style={{ marginTop: 12, fontSize: 11, color: "var(--ink-4)", lineHeight: 1.5 }}>
            Keyboard navigation is supported. Press Tab to move between elements. All images include alt text.
          </div>
        </div>
      )}
    </>
  );
};

Object.assign(window, { AccessibilityPanel });
