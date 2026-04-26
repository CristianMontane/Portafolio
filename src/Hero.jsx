/* Hero — Renaissance "prism" reinterpretation
   Cathedral light + marble chamber + gold dust
*/
import { useEffect, useRef, useMemo } from 'react';

export function Glyph({ name, size = 100 }) {
  // small ornamental SVGs used in hero corners
  const stroke = "currentColor";
  switch (name) {
    case "compass":
      return (
        <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke={stroke} strokeWidth="0.8">
          <circle cx="50" cy="50" r="36" />
          <circle cx="50" cy="50" r="2" fill={stroke} />
          <path d="M50 14 L54 50 L50 86 L46 50 Z" />
          <path d="M14 50 L50 54 L86 50 L50 46 Z" />
          <circle cx="50" cy="50" r="44" strokeDasharray="1 3" />
        </svg>
      );
    case "vitruvian":
      return (
        <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke={stroke} strokeWidth="0.8">
          <circle cx="50" cy="52" r="36" />
          <rect x="18" y="20" width="64" height="64" />
          <path d="M50 16 V88 M16 52 H84 M26 28 L74 76 M74 28 L26 76" />
        </svg>
      );
    case "quill":
      return (
        <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke={stroke} strokeWidth="0.8">
          <path d="M20 80 C 30 50, 60 25, 85 18 C 80 45, 55 70, 25 82 Z" />
          <path d="M20 80 L40 60 M20 80 L48 68 M20 80 L55 72" />
        </svg>
      );
    case "atlas":
      return (
        <svg viewBox="0 0 100 100" width={size} height={size} fill="none" stroke={stroke} strokeWidth="0.8">
          <circle cx="50" cy="50" r="34" />
          <path d="M16 50 H84 M50 16 C 30 35, 30 65, 50 84 C 70 65, 70 35, 50 16" />
          <path d="M22 35 C 40 38, 60 38, 78 35 M22 65 C 40 62, 60 62, 78 65" />
        </svg>
      );
    default:
      return null;
  }
}

export function Hero({ t, motion, particleCount }) {
  const stageRef = useRef(null);

  // Parallax tilt based on cursor
  useEffect(() => {
    if (!motion.includes("3d")) return;
    const stage = stageRef.current;
    if (!stage) return;
    let raf;
    const onMove = (e) => {
      const { innerWidth: w, innerHeight: h } = window;
      const x = (e.clientX / w - 0.5) * 2;
      const y = (e.clientY / h - 0.5) * 2;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        stage.style.setProperty("--tx", `${x}`);
        stage.style.setProperty("--ty", `${y}`);
      });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [motion]);

  // Particles — gold dust
  const dust = useMemo(() => {
    const showParticles = motion.includes("particles");
    const n = showParticles ? particleCount : 0;
    return Array.from({ length: n }, () => ({
      left: Math.random() * 100,
      size: 1 + Math.random() * 3,
      delay: -Math.random() * 18,
      dur: 14 + Math.random() * 14,
      dx: (Math.random() - 0.5) * 200,
    }));
  }, [particleCount, motion]);

  const showRays = motion.includes("rays");
  const showBeam = motion.includes("beam") || showRays;
  const show3D = motion.includes("3d");

  return (
    <section className="hero" id="top">
      <div
        className="hero-stage"
        ref={stageRef}
        style={{
          "--tx": 0,
          "--ty": 0,
        }}
      >
        {/* Marble chamber with depth */}
        {show3D && (
          <div
            className="chamber"
            style={{
              transform:
                "rotateY(calc(var(--tx) * 2deg)) rotateX(calc(var(--ty) * -2deg))",
              transition: "transform 0.6s cubic-bezier(.2,.7,.2,1)",
            }}
          >
            <div className="floor" />
            <div className="arch" />
          </div>
        )}

        {/* Cathedral light beams */}
        {showBeam && (
          <>
            <div className="beam" style={{ "--o": 0.85 }} />
            <div className="beam b2" style={{ "--o": 0.55 }} />
            <div className="beam b3" style={{ "--o": 0.4 }} />
          </>
        )}

        {/* Refraction rays */}
        {showRays && (
          <div className="rays">
            <span /><span /><span /><span /><span /><span /><span />
          </div>
        )}

        {/* Gold dust */}
        <div className="dust">
          {dust.map((d, i) => (
            <i
              key={i}
              style={{
                left: `${d.left}%`,
                width: `${d.size}px`,
                height: `${d.size}px`,
                animationDelay: `${d.delay}s`,
                animationDuration: `${d.dur}s`,
                "--dx": `${d.dx}px`,
              }}
            />
          ))}
        </div>

        {/* Corner ornaments */}
        <div style={cornerOrn("topLeft")}><Glyph name="compass" size={120} /></div>
        <div style={cornerOrn("topRight")}><Glyph name="vitruvian" size={120} /></div>
        <div style={cornerOrn("bottomLeft")}><Glyph name="atlas" size={110} /></div>
        <div style={cornerOrn("bottomRight")}><Glyph name="quill" size={120} /></div>
      </div>

      <div className="hero-copy">
        <div className="greeting">{t.greeting}</div>
        <h1>
          <span className="l1">{t.name1}</span>
          <span className="l2">{t.name2}</span>
        </h1>
        <p className="role">{t.role}</p>
        <div className="cta-row">
          <a className="btn" href="assets/CV_Daniel_Montanez.pdf" target="_blank" rel="noopener">
            {t.cta1} <span className="arrow">↗</span>
          </a>
          <a className="btn ghost" href="#contact">
            {t.cta2} <span className="arrow">→</span>
          </a>
        </div>
      </div>

      <div className="hero-meta">
        <div>{t.meta_left}</div>
        <div className="scroll-cue">{t.meta_right}</div>
      </div>
    </section>
  );
}

const cornerOrnBase = {
  position: "absolute",
  color: "color-mix(in oklab, var(--gold-deep), transparent 55%)",
  zIndex: 1,
  pointerEvents: "none",
  mixBlendMode: "multiply",
  opacity: 0.6,
};
function cornerOrn(pos) {
  const off = "44px";
  switch (pos) {
    case "topLeft":     return { ...cornerOrnBase, top: off, left: off };
    case "topRight":    return { ...cornerOrnBase, top: off, right: off };
    case "bottomLeft":  return { ...cornerOrnBase, bottom: off, left: off };
    case "bottomRight": return { ...cornerOrnBase, bottom: off, right: off };
    default: return cornerOrnBase;
  }
}

