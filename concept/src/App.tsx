import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { chapterAt, contact, figures, logos } from "./content";
import { Bird } from "./ui/Bird";

const Experience = lazy(() => import("./scene/Experience").then((mod) => ({ default: mod.Experience })));

function useMedia(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

function webglAvailable() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function Close() {
  return (
    <section className="close" id="contact">
      <p className="eyebrow">Organisations shown with Kookree</p>
      <h2>Trusted and used by</h2>
      <p className="lede">These organisations are shown with Kookree.</p>
      <ul className="logos">
        {logos.map((logo) => (
          <li key={logo.alt} className={logo.tone === "light" ? "logo light" : "logo"}>
            <img src={logo.src} alt={logo.alt} />
          </li>
        ))}
      </ul>

      <div className="figures">
        {figures.map((figure) => (
          <article key={figure.value}>
            <strong>{figure.value}</strong>
            <h3>{figure.label}</h3>
            <p>{figure.note}</p>
          </article>
        ))}
      </div>
      <p className="attrib">Figures published by Kookree on kookree.ai.</p>

      <div className="contact-card">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Contact us</h2>
          <p>For any enquiry, contact the Kookree team.</p>
          <a className="btn" href={contact.contactUrl}>
            Contact us
          </a>
        </div>
        <address>
          Kookree Pte Ltd
          <br />
          {contact.address}
          <br />
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <br />
          <a href={contact.phoneHref}>{contact.phone}</a>
          <br />
          <a href={contact.linkedin}>LinkedIn</a>
        </address>
      </div>

      <footer>
        <span>© 2024 - 2026 Kookree Pte Ltd</span>
        <span>Concept presentation. Scenes are simulated illustrations.</span>
        <a href="https://kookree.vercel.app/privacy">Privacy policy</a>
        <a href="https://kookree.vercel.app/terms">Terms</a>
      </footer>
    </section>
  );
}

function StaticStory() {
  return (
    <main className="static">
      <header className="top">
        <a className="brand" href="#top">
          <Bird />
          <span>Kookree</span>
        </a>
        <a className="btn" href={contact.contactUrl}>
          Contact us
        </a>
      </header>
      <section className="static-hero" id="top">
        <p className="eyebrow">Sensemaker concept</p>
        <h1>Search and analyse video with just your words.</h1>
        <p>No presets. No limits. The scenes below are simulated illustrations.</p>
      </section>
      <ol className="static-steps">
        <li>
          <h2>Fly into one camera</h2>
          <p>Kookree says Sensemaker works with existing systems, including NVR, XVR, and VMS.</p>
        </li>
        <li>
          <h2>The plain view peels open</h2>
          <p>A simulated illustration shows boxes and labels. It is not a live camera result.</p>
        </li>
        <li>
          <h2>Man with backpack</h2>
          <p>A plain-language query isolates the matching camera from a wall of feeds.</p>
        </li>
        <li>
          <h2>Alerts</h2>
          <p>Kookree says alerts can arrive by email, messaging apps, push notifications, and more.</p>
        </li>
      </ol>
      <Close />
    </main>
  );
}

export default function App() {
  const reduced = useMedia("(prefers-reduced-motion: reduce)");
  const mobile = useMedia("(max-width: 720px)");
  const [ready, setReady] = useState(false);
  const [canGl, setCanGl] = useState(true);
  const progress = useRef(0);
  const storyRef = useRef<HTMLDivElement>(null);
  const [fade, setFade] = useState(1);
  const [copyFade, setCopyFade] = useState(1);
  const [overClose, setOverClose] = useState(false);
  const [progressView, setProgressView] = useState(0);

  useEffect(() => {
    setCanGl(webglAvailable());
    setReady(true);
  }, []);

  useEffect(() => {
    if (reduced || !canGl) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const story = storyRef.current;
        if (!story) return;
        const max = story.offsetHeight - window.innerHeight;
        const next = max <= 0 ? 0 : Math.min(1, Math.max(0, window.scrollY / max));
        progress.current = next;
        setProgressView(next);
        const close = document.getElementById("contact");
        const top = close ? close.getBoundingClientRect().top : window.innerHeight;
        const vh = window.innerHeight;
        setFade(Math.min(1, Math.max(0, (top - vh * 0.18) / (vh * 0.4))));
        setCopyFade(Math.min(1, Math.max(0, (top - vh * 0.58) / (vh * 0.28))));
        setOverClose(top < 88);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced, canGl]);

  if (!ready) return <div className="boot">Kookree</div>;
  if (reduced || !canGl) return <StaticStory />;

  const chapter = chapterAt(progressView);

  return (
    <div className="immersive">
      <header className={overClose ? "top solid" : "top"}>
        <a className="brand" href="#top">
          <Bird />
          <span>Kookree</span>
        </a>
        <p className="concept-flag">Concept · simulated illustration</p>
        <a className="btn" href={contact.contactUrl}>
          Contact us
        </a>
      </header>

      <div className="stage" style={{ opacity: fade }} aria-hidden={fade < 0.05}>
        <Suspense fallback={null}>
          <Experience progress={progress} mobile={mobile} />
        </Suspense>
      </div>

      <div className="copy" style={{ opacity: copyFade, visibility: copyFade < 0.04 ? "hidden" : "visible" }}>
        <p className="eyebrow">{chapter.kicker}</p>
        <h1>{chapter.title}</h1>
        <p>{chapter.line}</p>
        {progressView < 0.04 ? <p className="scroll-cue">Scroll</p> : null}
      </div>

      <div className="rail" aria-hidden="true">
        <span style={{ transform: `scaleY(${Math.max(0.04, progressView)})` }} />
      </div>

      <div className="story" id="top" ref={storyRef} />
      <Close />
    </div>
  );
}
