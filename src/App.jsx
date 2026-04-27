/* App orchestrator */
import { useState, useEffect, useMemo } from 'react';
import { PORTFOLIO_DATA, PORTFOLIO_LINKS } from './data.js';
import { Hero } from './Hero.jsx';
import { About, Timeline, Projects, Footer } from './Sections.jsx';
import {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRadio,
  TweakSlider,
  TweakToggle,
} from './TweaksPanel.jsx';

function GithubLink({ lang }) {
  const title = lang === "es" ? "Ver mis repositorios en GitHub" : "View my repositories on GitHub";
  return (
    <a
      className="gh-link"
      href="https://github.com/CristianMontane"
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      aria-label={title}>
      <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
        <path d="M12 .5C5.73.5.66 5.57.66 11.84c0 5.01 3.25 9.27 7.76 10.78.57.1.78-.25.78-.55v-1.92c-3.16.69-3.83-1.52-3.83-1.52-.51-1.32-1.26-1.67-1.26-1.67-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.74 2.66 1.24 3.31.94.1-.73.4-1.24.72-1.52-2.52-.29-5.18-1.26-5.18-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.45.11-3.02 0 0 .96-.31 3.13 1.16.91-.25 1.88-.38 2.85-.38.97 0 1.94.13 2.85.38 2.17-1.47 3.13-1.16 3.13-1.16.62 1.57.23 2.73.11 3.02.73.79 1.17 1.8 1.17 3.04 0 4.35-2.66 5.31-5.19 5.59.41.36.77 1.05.77 2.11v3.13c0 .3.21.65.79.54 4.5-1.51 7.74-5.77 7.74-10.78C23.34 5.57 18.27.5 12 .5z" />
      </svg>
    </a>
  );
}

function ModeToggle({ mode, setMode, lang }) {
  const isDark = mode === "dark";
  const title = lang === "es" ?
  isDark ? "Cambiar a modo claro (pergamino)" : "Cambiar a modo oscuro (museo)" :
  isDark ? "Switch to light mode (parchment)" : "Switch to dark mode (museum)";
  return (
    <button
      type="button"
      className="mode-toggle"
      onClick={() => setMode(isDark ? "light" : "dark")}
      title={title}
      aria-label={title}>
      
      {isDark ?
      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3" style={{ stroke: "rgb(215, 160, 31)" }}>
          <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />
        </svg> :

      <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.3">
          <circle cx="12" cy="12" r="3.6" />
          <path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M5.8 5.8l1.4 1.4M16.8 16.8l1.4 1.4M5.8 18.2 7.2 16.8M16.8 7.2l1.4-1.4" strokeLinecap="round" />
        </svg>
      }
    </button>);

}

function TopNav({ lang, setLang, mode, setMode, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["about", "experience", "projects", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {if (e.isIntersecting) setActive(e.target.id);});
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    ids.forEach((id) => {const el = document.getElementById(id);if (el) obs.observe(el);});
    return () => obs.disconnect();
  }, []);

  return (
    <header className={`topnav ${scrolled ? "scrolled" : ""}`}>
      <a href="#top" className="brand">
        <span className="monogram">D</span>
        <span>Daniel Montañez</span>
      </a>
      <nav>
        <a href="#about" className={active === "about" ? "active" : ""}>{t.about}</a>
        <a href="#experience" className={active === "experience" ? "active" : ""}>{t.experience}</a>
        <a href="#projects" className={active === "projects" ? "active" : ""}>{t.projects}</a>
        <a href="#contact" className={active === "contact" ? "active" : ""}>{t.contact}</a>
        <div className="lang-toggle" role="group" aria-label="Language">
          <button className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>ES</button>
          <button className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
        </div>
        <GithubLink lang={lang} />
        <ModeToggle mode={mode} setMode={setMode} lang={lang} />
      </nav>
    </header>);

}

function useReveal(deps) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  });
}

export default function App() {
  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "mode": "dark",
    "darkPalette": "museum",
    "lightPalette": "parchment",
    "motionBeam": true,
    "motionRays": true,
    "motion3D": true,
    "motionParticles": true,
    "particleCount": 180,
    "timelineStyle": "vertical",
    "projectsLayout": "asym",
    "language": "es"
  } /*EDITMODE-END*/;

  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  const lang = t.language === "en" ? "en" : "es";
  const setLang = (l) => setTweak("language", l);
  const setMode = (m) => setTweak("mode", m);

  // Apply palette / variants to <html>
  useEffect(() => {
    const root = document.documentElement;
    const pal = t.mode === "dark" ? t.darkPalette : t.lightPalette;
    root.dataset.palette = pal;
    root.dataset.mode = t.mode;
    root.dataset.timeline = t.timelineStyle;
    root.dataset.projects = t.projectsLayout;
  }, [t.mode, t.darkPalette, t.lightPalette, t.timelineStyle, t.projectsLayout]);

  useReveal();

  const tr = PORTFOLIO_DATA[lang];
  const links = PORTFOLIO_LINKS;

  const motion = useMemo(() => {
    const m = [];
    if (t.motionBeam) m.push("beam");
    if (t.motionRays) m.push("rays");
    if (t.motion3D) m.push("3d");
    if (t.motionParticles) m.push("particles");
    return m;
  }, [t.motionBeam, t.motionRays, t.motion3D, t.motionParticles]);

  const L = (es, en) => lang === "es" ? es : en;

  return (
    <>
      <TopNav lang={lang} setLang={setLang} mode={t.mode} setMode={setMode} t={tr.nav} />
      <Hero t={tr.hero} motion={motion} particleCount={t.particleCount} />
      <About t={tr.about} />
      <Timeline t={tr.experience} />
      <Projects t={tr.projects} />
      <Footer t={tr.footer} links={links} />

      <TweaksPanel title="Tweaks">
        <TweakSection label={L("Idioma", "Language")} />
        <TweakRadio
          label={L("Idioma del sitio", "Site language")}
          value={t.language}
          options={[{ value: "es", label: "ES" }, { value: "en", label: "EN" }]}
          onChange={(v) => setTweak("language", v)} />
        

        <TweakSection label={L("Paleta", "Palette")} />
        <TweakRadio
          label={L("Modo", "Mode")}
          value={t.mode}
          options={[
          { value: "dark", label: L("Oscuro", "Dark") },
          { value: "light", label: L("Claro", "Light") }]
          }
          onChange={(v) => setTweak("mode", v)} />
        
        <TweakRadio
          label={L("Paleta clara", "Light palette")}
          value={t.lightPalette}
          options={[
          { value: "parchment", label: L("Pergamino", "Parchment") },
          { value: "renaissance", label: L("Cálida", "Warm") },
          { value: "marble", label: L("Mármol", "Marble") }]
          }
          onChange={(v) => setTweak("lightPalette", v)} />
        
        <TweakRadio
          label={L("Paleta oscura", "Dark palette")}
          value={t.darkPalette}
          options={[
          { value: "museum", label: L("Museo", "Museum") }]
          }
          onChange={(v) => setTweak("darkPalette", v)} />
        

        <TweakSection label={L("Movimiento del hero", "Hero motion")} />
        <TweakToggle label={L("Haz de luz", "Light beam")} value={t.motionBeam}
        onChange={(v) => setTweak("motionBeam", v)} />
        <TweakToggle label={L("Rayos de refracción", "Refraction rays")} value={t.motionRays}
        onChange={(v) => setTweak("motionRays", v)} />
        <TweakToggle label={L("Profundidad 3D", "3D depth")} value={t.motion3D}
        onChange={(v) => setTweak("motion3D", v)} />
        <TweakToggle label={L("Polvo dorado", "Gold dust")} value={t.motionParticles}
        onChange={(v) => setTweak("motionParticles", v)} />
        <TweakSlider label={L("Densidad de partículas", "Particle density")}
        value={t.particleCount} min={0} max={180} step={5}
        onChange={(v) => setTweak("particleCount", v)} />

        <TweakSection label={L("Composición", "Composition")} />
        <TweakRadio
          label={L("Trayectoria", "Timeline")}
          value={t.timelineStyle}
          options={[
          { value: "vertical", label: L("Vertical", "Vertical") },
          { value: "horizontal", label: L("Pergamino", "Scroll") },
          { value: "book", label: L("Libro", "Book") }]
          }
          onChange={(v) => setTweak("timelineStyle", v)} />
        
        <TweakRadio
          label={L("Galería de obras", "Works gallery")}
          value={t.projectsLayout}
          options={[
          { value: "asym", label: L("Asimétrica", "Asymmetric") },
          { value: "grid", label: L("Cuadrícula", "Grid") },
          { value: "gallery", label: L("Museo", "Museum") },
          { value: "catalog", label: L("Catálogo", "Catalog") }]
          }
          onChange={(v) => setTweak("projectsLayout", v)} />
        
      </TweaksPanel>
    </>);

}

