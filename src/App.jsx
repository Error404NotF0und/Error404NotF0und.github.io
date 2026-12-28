import { useEffect, useRef, useState } from "react";
import havenScreenshot from "../assets/projects/haven-dhaka-gameplay.png";

const typewriterWords = ["life", "motion", "purpose", "meaning"];

const projects = [
  {
    key: "glitch",
    href: "https://github.com/Error404NotF0und/GLITCH",
    category: "Browser game · JavaScript",
    title: "Glitch’s itch.io Adventure",
    description:
      "A digital adventurer parries through indie game land to find seven memory shards.",
    kind: "development",
    shortLabel: "GLITCH",
    heroCategory: "01 / GAME",
  },
  {
    key: "python",
    href: "https://github.com/Error404NotF0und/Python",
    category: "Python · Notebooks",
    title: "Python Projects",
    description:
      "A growing collection of scripts, small projects, and notebook experiments.",
    kind: "terminal",
    terminalTitle: "python",
    prompt: ">>>",
    command: "keep_building",
    shortLabel: "PYTHON",
    heroCategory: "02 / CODE",
  },
  {
    key: "haven",
    href: "https://github.com/thisnamesabbir/Havendhaka2026",
    category: "Godot · GDScript · Game",
    title: "Haven Dhaka 2026",
    description:
      "A lightweight 2D sandboarding adventure with procedural terrain, tricks, and changing biomes.",
    kind: "image",
    shortLabel: "HAVEN DHAKA",
    heroCategory: "03 / GAME",
  },
  {
    key: "voidstrap",
    href: "https://github.com/Error404NotF0und/Voidstrap#android-setup",
    category: "Documentation · Android",
    title: "Voidstrap Android Guide",
    description:
      "Co-authored setup instructions for ADB, wireless debugging, and Shizuku.",
    kind: "terminal",
    terminalTitle: "android setup",
    prompt: "$",
    command: "adb devices",
    shortLabel: "VOIDSTRAP",
    heroCategory: "04 / DOCS",
  },
  {
    key: "website",
    href: "https://github.com/Error404NotF0und/Error404NotF0und.github.io",
    category: "Website · CSS",
    title: "azurenet.me",
    description:
      "My personal corner of the web, made to share projects and experiments.",
    kind: "graph",
    shortLabel: "PORTFOLIO",
    heroCategory: "05 / WEB",
  },
];

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const lerp = (start, end, amount) => start + (end - start) * amount;
const easeInOut = (value) =>
  value < 0.5
    ? 4 * value * value * value
    : 1 - Math.pow(-2 * value + 2, 3) / 2;

function TerminalArt({ project, compact = false }) {
  return (
    <div className={`terminal${compact ? " terminal-compact" : ""}`}>
      <div className="terminal-bar">
        <i />
        <i />
        <i />
        <span>{project.terminalTitle}</span>
      </div>
      <div className="terminal-body">
        <p>
          <b>{project.prompt}</b> {project.command}
        </p>
        {!compact && (
          <>
            <p>
              <b>...</b> <em>make_it_work()</em>
            </p>
            <span className="cursor" />
          </>
        )}
      </div>
    </div>
  );
}

function GraphArt() {
  return (
    <>
      <div className="graph-grid" />
      <svg viewBox="0 0 400 220" role="presentation">
        <path d="M-20 170 C60 170, 70 90, 145 120 S230 200, 280 100 S360 50, 420 70" />
        <path
          className="graph-glow"
          d="M-20 170 C60 170, 70 90, 145 120 S230 200, 280 100 S360 50, 420 70"
        />
      </svg>
    </>
  );
}

function ProjectArt({ project }) {
  if (project.kind === "development") {
    return (
      <div className="project-art art-development" aria-hidden="true">
        <div className="development-overlay">
          <span>GLITCH</span>
          <strong>In development</strong>
        </div>
      </div>
    );
  }

  if (project.kind === "image") {
    return (
      <div className="project-art" aria-hidden="true">
        <img
          className="project-image"
          src={havenScreenshot}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  if (project.kind === "graph") {
    return (
      <div className="project-art art-graph" aria-hidden="true">
        <GraphArt />
      </div>
    );
  }

  return (
    <div className="project-art art-terminal" aria-hidden="true">
      <TerminalArt project={project} />
    </div>
  );
}

function ProjectCard({ project, featured = false, cardRef }) {
  return (
    <a
      className={`project-card${featured ? " featured" : ""}`}
      ref={cardRef}
      href={project.href}
      target="_blank"
      rel="noreferrer"
    >
      <ProjectArt project={project} />
      <div className="project-meta">
        <div>
          <p>{project.category}</p>
          <h3>{project.title}</h3>
          <span className="project-description">{project.description}</span>
        </div>
        <span className="project-arrow" aria-hidden="true">
          ↗
        </span>
      </div>
    </a>
  );
}

function PosterArt({ project }) {
  if (project.kind === "development") {
    return (
      <div className="kinetic-art kinetic-development">
        <span>GLITCH</span>
        <small>IN DEVELOPMENT</small>
      </div>
    );
  }

  if (project.kind === "image") {
    return (
      <div className="kinetic-art kinetic-haven">
        <img src={havenScreenshot} alt="" />
      </div>
    );
  }

  if (project.kind === "graph") {
    return (
      <div className="kinetic-art kinetic-site">
        <span>AZURENET.ME</span>
        <div className="kinetic-site-orbit" />
      </div>
    );
  }

  return (
    <div
      className={`kinetic-art ${
        project.key === "python" ? "kinetic-python" : "kinetic-voidstrap"
      }`}
    >
      <span className="kinetic-number">{project.heroCategory.slice(0, 2)}</span>
      <strong>
        {project.key === "python" ? (
          <>
            small
            <br />
            experiments
          </>
        ) : (
          <>
            ANDROID
            <br />
            SETUP GUIDE
          </>
        )}
      </strong>
      <code>{project.key === "python" ? ">>> keep_building" : "$ adb devices"}</code>
    </div>
  );
}

function TypewriterWord() {
  const [word, setWord] = useState(typewriterWords[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    let wordIndex = 0;
    let characterCount = typewriterWords[0].length;
    let deleting = true;
    let timeoutId;

    const typeNextCharacter = () => {
      const currentWord = typewriterWords[wordIndex];

      if (deleting) {
        characterCount -= 1;
        setWord(currentWord.slice(0, characterCount));
        if (characterCount === 0) {
          wordIndex = (wordIndex + 1) % typewriterWords.length;
          deleting = false;
          timeoutId = window.setTimeout(typeNextCharacter, 300);
          return;
        }
        timeoutId = window.setTimeout(typeNextCharacter, 65);
        return;
      }

      characterCount += 1;
      setWord(currentWord.slice(0, characterCount));
      if (characterCount === currentWord.length) {
        deleting = true;
        timeoutId = window.setTimeout(typeNextCharacter, 1250);
        return;
      }
      timeoutId = window.setTimeout(typeNextCharacter, 105);
    };

    timeoutId = window.setTimeout(typeNextCharacter, 1250);
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <span className="typewriter-word" aria-hidden="true">
      {word}
    </span>
  );
}

function App() {
  const headerRef = useRef(null);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const titleLensRef = useRef(null);
  const copyRef = useRef(null);
  const sideCopyRef = useRef(null);
  const captionRef = useRef(null);
  const rulerThumbRef = useRef(null);
  const posterRefs = useRef([]);
  const projectCardRefs = useRef([]);

  const updateTitleLens = (event) => {
    const lens = titleLensRef.current;
    if (!lens) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const radius = 78;
    const minX = Math.max(0, radius - bounds.left);
    const maxX = Math.max(
      minX,
      Math.min(bounds.width, window.innerWidth - radius - bounds.left),
    );
    const minY = Math.max(0, radius - bounds.top);
    const maxY = Math.max(
      minY,
      Math.min(bounds.height, window.innerHeight - radius - bounds.top),
    );
    event.currentTarget.style.setProperty(
      "--lens-x",
      `${clamp(event.clientX - bounds.left, minX, maxX)}px`,
    );
    event.currentTarget.style.setProperty(
      "--lens-y",
      `${clamp(event.clientY - bounds.top, minY, maxY)}px`,
    );
    lens.classList.add("is-active");
    event.currentTarget.classList.add("is-lensing");
  };

  const hideTitleLens = () => {
    titleLensRef.current?.classList.remove("is-active");
    titleLensRef.current?.parentElement.classList.remove("is-lensing");
  };

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return undefined;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return undefined;

    document.documentElement.classList.add("kinetic-handoff-active");

    const desktopSlots = [
      [-1.12, -0.68],
      [0, -0.68],
      [1.12, -0.68],
      [-0.56, 0.68],
      [0.56, 0.68],
    ];
    const mobileSlots = [
      [-0.62, -1.02],
      [0.62, -1.02],
      [-0.62, 0],
      [0.62, 0],
      [0, 1.02],
    ];
    const flightStart = 0.42;
    let autoScrollActive = false;
    let autoScrollConsumed = false;
    let autoScrollFrame = 0;
    let autoScrollStart = 0;
    let autoScrollTarget = 0;
    let autoScrollStartedAt = 0;
    let previousProgress = null;
    let frame = 0;

    const advanceAutoScroll = (timestamp) => {
      if (!autoScrollActive) return;
      if (!autoScrollStartedAt) autoScrollStartedAt = timestamp;
      const progress = clamp((timestamp - autoScrollStartedAt) / 900, 0, 1);
      window.scrollTo({
        top: lerp(autoScrollStart, autoScrollTarget, easeInOut(progress)),
        behavior: "instant",
      });

      if (progress === 1) {
        autoScrollActive = false;
        autoScrollFrame = 0;
        return;
      }
      autoScrollFrame = window.requestAnimationFrame(advanceAutoScroll);
    };

    const updateScene = () => {
      frame = 0;
      const bounds = track.getBoundingClientRect();
      const stageBounds = stage.getBoundingClientRect();
      const scrollDistance = Math.max(track.offsetHeight - window.innerHeight, 1);
      const progress = clamp(-bounds.top / scrollDistance, 0, 1);
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (
        previousProgress !== null &&
        previousProgress < flightStart &&
        progress >= flightStart &&
        progress > previousProgress &&
        !autoScrollConsumed
      ) {
        autoScrollActive = true;
        autoScrollConsumed = true;
        autoScrollStart = window.scrollY;
        autoScrollTarget = window.scrollY + bounds.bottom - height * 0.25;
        autoScrollStartedAt = 0;
        autoScrollFrame = window.requestAnimationFrame(advanceAutoScroll);
      } else if (progress < flightStart - 0.1 && !autoScrollActive) {
        autoScrollConsumed = false;
      }
      previousProgress = progress;

      const releaseProgress = clamp((height - bounds.bottom) / height, 0, 1);
      const mobile = width < 680;
      const cards = posterRefs.current;
      const cardWidth = mobile
        ? clamp(width * 0.24, 84, 110)
        : clamp(width * 0.14, 128, 178);
      const cardHeight = cardWidth / 0.75;
      const ringRadiusX = width * (mobile ? 0.32 : 0.23);
      const ringRadiusY = height * (mobile ? 0.2 : 0.2);
      const ringCenterX = mobile ? 0 : width * 0.14;
      const gridProgress = easeInOut(clamp(progress / 0.72, 0, 1));
      const dockProgress = easeInOut(clamp(releaseProgress / 0.75, 0, 1));
      const handoff = easeInOut(clamp((releaseProgress - 0.67) / 0.08, 0, 1));
      const slots = mobile ? mobileSlots : desktopSlots;

      cards.forEach((card, index) => {
        if (!card) return;
        const angle =
          (index / cards.length) * Math.PI * 2 + progress * Math.PI * 2.2;
        const ringX = ringCenterX + Math.cos(angle) * ringRadiusX;
        const ringY = Math.sin(angle) * ringRadiusY;
        const ringZ = Math.sin(angle * 1.25) * 185;
        const [slotX, slotY] = slots[index];
        const gridX = slotX * cardWidth * (mobile ? 1.23 : 1.72);
        const gridY = slotY * cardHeight * (mobile ? 1.04 : 1.1);
        let x = lerp(ringX, gridX, gridProgress);
        let y = lerp(ringY, gridY, gridProgress);
        let z = lerp(ringZ, 0, gridProgress);
        let rotateY = lerp(-Math.sin(angle) * 34, 0, gridProgress);
        let rotateZ = lerp(Math.cos(angle) * 11, 0, gridProgress);
        let scale = lerp(
          0.67 + ((ringZ + 185) / 370) * 0.32,
          0.9,
          gridProgress,
        );
        const baseOpacity = lerp(
          0.36 + ((ringZ + 185) / 370) * 0.52,
          1,
          gridProgress,
        );
        const target = projectCardRefs.current[index]?.getBoundingClientRect();

        if (target) {
          const targetX =
            target.left +
            target.width / 2 -
            stageBounds.left -
            stageBounds.width / 2;
          const targetY =
            target.top +
            target.height / 2 -
            stageBounds.top -
            stageBounds.height / 2;
          x = lerp(x, targetX, dockProgress);
          y = lerp(y, targetY, dockProgress);
          z = lerp(z, 0, dockProgress);
          rotateY = lerp(rotateY, 0, dockProgress);
          rotateZ = lerp(rotateZ, 0, dockProgress);
          scale = lerp(scale, 1, dockProgress);
          card.style.width = `${lerp(cardWidth, target.width, dockProgress)}px`;
          card.style.height = `${lerp(cardHeight, target.height, dockProgress)}px`;
        } else {
          card.style.width = "";
          card.style.height = "";
        }

        card.style.transform = `translate3d(${x}px, ${y}px, ${z}px) translate(-50%, -50%) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(${scale})`;
        card.style.opacity = String(baseOpacity * (1 - handoff));
        card.style.zIndex = String(Math.round(z + 300));
      });

      projectCardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.opacity = String(handoff);
        card.style.visibility = handoff > 0.02 ? "visible" : "hidden";
        card.style.pointerEvents = handoff > 0.98 ? "auto" : "none";
      });

      const copyFade = 1 - easeInOut(clamp((progress - 0.08) / 0.3, 0, 1));
      if (copyRef.current) {
        copyRef.current.style.opacity = String(copyFade);
        const baseY = mobile ? "-30%" : "-50%";
        copyRef.current.style.transform = `translate3d(0, calc(${baseY} - ${progress * 28}px), 0)`;
      }
      if (sideCopyRef.current) {
        sideCopyRef.current.style.opacity = String(
          1 - easeInOut(clamp((progress - 0.12) / 0.28, 0, 1)),
        );
      }
      if (captionRef.current) {
        captionRef.current.style.opacity = String(
          1 - easeInOut(clamp(progress / 0.16, 0, 1)),
        );
      }
      if (rulerThumbRef.current) {
        const travel = Math.max(height - 168, 0);
        rulerThumbRef.current.style.transform = `translateY(${progress * travel}px)`;
      }
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScene);
    };
    const interruptAutoScroll = (event) => {
      if (!autoScrollActive) return;
      if (event.type === "wheel" && !event.deltaY) return;
      if (
        event.type === "keydown" &&
        !["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(
          event.key,
        )
      ) {
        return;
      }
      autoScrollActive = false;
      autoScrollConsumed = true;
      window.cancelAnimationFrame(autoScrollFrame);
      autoScrollFrame = 0;
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("wheel", interruptAutoScroll, { passive: true });
    window.addEventListener("touchstart", interruptAutoScroll, { passive: true });
    window.addEventListener("pointerdown", interruptAutoScroll, { passive: true });
    window.addEventListener("keydown", interruptAutoScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(autoScrollFrame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("wheel", interruptAutoScroll);
      window.removeEventListener("touchstart", interruptAutoScroll);
      window.removeEventListener("pointerdown", interruptAutoScroll);
      window.removeEventListener("keydown", interruptAutoScroll);
      document.documentElement.classList.remove("kinetic-handoff-active");
      projectCardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.opacity = "";
        card.style.visibility = "";
        card.style.pointerEvents = "";
        card.style.width = "";
        card.style.height = "";
      });
    };
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return undefined;
    const updateHeader = () =>
      header.classList.toggle("is-scrolled", window.scrollY > 20);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  return (
    <>
      <header className="site-header" ref={headerRef}>
        <a className="brand" href="#top" aria-label="Back to top">
          <span className="brand-mark">E4</span>
          <span>ERROR404</span>
        </a>
        <nav className="nav" aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="mailto:hello@azurenet.me">
            Get in touch
          </a>
        </nav>
      </header>

      <div className="noise" aria-hidden="true" />
      <main id="top">
        <section
          className="hero-track"
          aria-labelledby="hero-title"
          ref={trackRef}
        >
          <div className="hero-stage" ref={stageRef}>
            <div className="hero-copy" ref={copyRef}>
              <p className="eyebrow">
                <span />
                Available for interesting ideas
              </p>
              <h1
                className="hero-title"
                id="hero-title"
                onPointerMove={updateTitleLens}
                onPointerLeave={hideTitleLens}
              >
                <span className="hero-title-base">
                  Building useful things
                  <span className="hero-title-muted">on the internet.</span>
                </span>
                <span
                  className="hero-title-lens"
                  ref={titleLensRef}
                  aria-hidden="true"
                >
                  <span className="hero-title-lens-copy">
                    Building useful things
                    <span className="hero-title-lens-muted">
                      on the internet.
                    </span>
                  </span>
                  <span className="hero-title-glass" />
                </span>
              </h1>
              <p className="hero-intro">
                Developer, experimenter, and occasional rabbit-hole explorer.
                I turn ideas into clean, dependable digital experiences.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  Explore work
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10h11M11 6l4 4-4 4" />
                  </svg>
                </a>
                <a
                  className="button button-ghost"
                  href="https://github.com/Error404NotF0und"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M7 5h8v8M15 5l-9 9" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="hero-side-copy" ref={sideCopyRef} aria-hidden="true">
              <p className="hero-index">A LITTLE BIT OF EVERYTHING / 2026</p>
              <p className="hero-side-title" aria-label="Now give it life">
                Now give it
                <span className="hero-side-line">
                  (<TypewriterWord />)
                </span>
              </p>
            </div>

            <div className="hero-posters" aria-hidden="true">
              {projects.map((project, index) => (
                <div
                  className="kinetic-card"
                  key={project.key}
                  ref={(element) => {
                    posterRefs.current[index] = element;
                  }}
                >
                  <PosterArt project={project} />
                  <div className="kinetic-label">
                    <span>{project.heroCategory}</span>
                    {project.shortLabel}
                  </div>
                </div>
              ))}
            </div>

            <p className="hero-caption" ref={captionRef}>
              Scroll to explore the things I’m making.
            </p>
            <div className="hero-ruler" aria-hidden="true">
              <span className="hero-ruler-thumb" ref={rulerThumbRef} />
            </div>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="section-kicker">Selected work</p>
              <h2 id="work-title">Projects &amp; experiments</h2>
            </div>
            <a
              className="text-link"
              href="https://github.com/Error404NotF0und"
              target="_blank"
              rel="noreferrer"
            >
              View all on GitHub
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.key}
                project={project}
                featured={index === 0}
                cardRef={(element) => {
                  projectCardRefs.current[index] = element;
                }}
              />
            ))}
          </div>
        </section>

        <section className="about" id="about" aria-labelledby="about-title">
          <div className="about-copy">
            <p className="section-kicker">About</p>
            <h2 id="about-title">Curiosity, turned into code.</h2>
          </div>
          <div className="about-detail">
            <p>
              I’m interested in the space where thoughtful design meets useful
              engineering—small details, fast systems, and software that feels
              natural to use.
            </p>
            <a className="text-link" href="mailto:hello@azurenet.me">
              Start a conversation
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <a className="brand" href="#top" aria-label="Back to top">
            <span className="brand-mark">E4</span>
            <span>ERROR404</span>
          </a>
        </div>
        <p>
          Built with intent <span>·</span> <span>{new Date().getFullYear()}</span>
        </p>
        <a
          href="https://github.com/Error404NotF0und"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub profile"
        >
          GitHub ↗
        </a>
      </footer>
    </>
  );
}

export default App;
