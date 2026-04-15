import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────
   COLOUR TOKENS (deep-ink Islamic gold theme)
───────────────────────────────────────────── */
const T = {
  ink: "#0d0c0a",
  ivory: "#f5f0e8",
  cream: "#ede6d6",
  gold: "#c9a84c",
  goldL: "#e8c96f",
  goldD: "#8a6a1f",
  marble: "#e8e0d0",
  shadow: "rgba(201,168,76,0.18)",
  glass: "rgba(245,240,232,0.06)",
};

/* ─────────────────────────────────────────────
   GLOBAL STYLES
───────────────────────────────────────────── */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=Cinzel:wght@400;600;700&family=Noto+Serif+Bengali:wght@300;400;600;700&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --ink: ${T.ink};
      --ivory: ${T.ivory};
      --cream: ${T.cream};
      --gold: ${T.gold};
      --goldL: ${T.goldL};
      --goldD: ${T.goldD};
      --marble: ${T.marble};
    }

    html { scroll-behavior: smooth; }

    body {
      background: var(--ink);
      color: var(--ivory);
      font-family: 'Cormorant Garamond', Georgia, serif;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 5px; }
    ::-webkit-scrollbar-track { background: var(--ink); }
    ::-webkit-scrollbar-thumb { background: var(--goldD); border-radius: 3px; }

    ::selection { background: var(--goldD); color: var(--ivory); }

    .auline {
      position: relative;
      text-decoration: none;
      color: var(--gold);
    }
    .auline::after {
      content: '';
      position: absolute;
      bottom: -2px; left: 0;
      width: 0; height: 1px;
      background: var(--gold);
      transition: width .4s ease;
    }
    .auline:hover::after { width: 100%; }

    .fade-in {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity .8s ease, transform .8s ease;
    }
    .fade-in.visible {
      opacity: 1;
      transform: translateY(0);
    }

    .stagger > * { transition-delay: calc(var(--i, 0) * 120ms); }

    .sec-title {
      font-family: 'Cinzel', serif;
      font-size: clamp(1.1rem, 2.5vw, 1.6rem);
      letter-spacing: .22em;
      text-transform: uppercase;
      color: var(--gold);
    }

    .divider {
      width: 80px;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
      margin: 1rem auto;
    }

    .card-hover {
      transition: transform .35s ease, box-shadow .35s ease;
    }
    .card-hover:hover {
      transform: translateY(-5px);
      box-shadow: 0 20px 48px rgba(201,168,76,0.14);
    }

    .bn { font-family: 'Noto Serif Bengali', serif; }

    @keyframes scroll-left {
      from { transform: translateX(0); }
      to { transform: translateX(-50%); }
    }

    .bg-grid {
      background-image:
        linear-gradient(rgba(201,168,76,.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(201,168,76,.04) 1px, transparent 1px);
      background-size: 60px 60px;
    }

    @keyframes pulse-glow {
      0%,100% { opacity: .4; transform: scale(1); }
      50% { opacity: .7; transform: scale(1.08); }
    }

    .tab-active {
      color: var(--gold) !important;
      border-bottom: 1px solid var(--gold);
    }

    .quote-mark {
      font-size: 6rem;
      line-height: 0;
      vertical-align: -.35em;
      color: var(--goldD);
      font-family: 'Cinzel', serif;
    }

    .nav-link {
      font-family: 'Cinzel', serif;
      font-size: .68rem;
      letter-spacing: .18em;
      text-transform: uppercase;
      color: var(--marble);
      text-decoration: none;
      transition: color .25s;
      cursor: pointer;
    }
    .nav-link:hover { color: var(--gold); }

    .geo-border {
      border: 1px solid rgba(201,168,76,.25);
    }

    @keyframes shimmer {
      0% { background-position: -200% center; }
      100% { background-position: 200% center; }
    }
    .shimmer-text {
      background: linear-gradient(90deg, var(--goldD) 0%, var(--goldL) 40%, var(--goldD) 60%, var(--goldL) 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      animation: shimmer 4s linear infinite;
    }

    @media (max-width: 768px) {
      .sec-title { font-size: clamp(.9rem, 2vw, 1.3rem); }
      .nav-link { font-size: .55rem; gap: 1rem; }
    }
  `}</style>
);

/* ─────────────────────────────────────────────
   SVG: Islamic Geometric Medallion
───────────────────────────────────────────── */
const IslamicMedallion = ({ size = 320, opacity = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 320 320" fill="none"
    style={{ opacity, display: "block" }}>
    <circle cx="160" cy="160" r="155" stroke="#c9a84c" strokeWidth=".6" strokeDasharray="4 6" />
    <circle cx="160" cy="160" r="142" stroke="#c9a84c" strokeWidth=".4" />
    {[0,45,90,135,180,225,270,315].map((deg, i) => {
      const r = Math.PI * deg / 180;
      const x1 = 160 + 130 * Math.cos(r);
      const y1 = 160 + 130 * Math.sin(r);
      return <line key={i} x1="160" y1="160" x2={x1} y2={y1}
        stroke="#c9a84c" strokeWidth=".7" opacity=".5" />;
    })}
    {[0,60,120,180,240,300].map((deg, i) => {
      const r = Math.PI * deg / 180;
      const x = 160 + 88 * Math.cos(r);
      const y = 160 + 88 * Math.sin(r);
      return <circle key={i} cx={x} cy={y} r="12"
        stroke="#c9a84c" strokeWidth=".5" fill="none" opacity=".6" />;
    })}
    {[0,30,60,90,120,150,180,210,240,270,300,330].map((deg, i) => {
      const r = Math.PI * deg / 180;
      const x1 = 160 + 60 * Math.cos(r);
      const y1 = 160 + 60 * Math.sin(r);
      const x2 = 160 + 90 * Math.cos(r + Math.PI/12);
      const y2 = 160 + 90 * Math.sin(r + Math.PI/12);
      return <path key={i} d={`M160,160 Q${x2},${y2} ${x1},${y1}`}
        stroke="#c9a84c" strokeWidth=".6" fill="none" opacity=".55" />;
    })}
    <circle cx="160" cy="160" r="28" stroke="#c9a84c" strokeWidth=".8" fill="none" />
    <circle cx="160" cy="160" r="14" stroke="#c9a84c" strokeWidth=".6"
      fill="rgba(201,168,76,.06)" />
    <circle cx="160" cy="160" r="4" fill="#c9a84c" opacity=".7" />
  </svg>
);

/* ─────────────────────────────────────────────
   SVG: Arabesques corner motif
───────────────────────────────────────────── */
const CornerMotif = ({ flip = false }) => (
  <svg width="90" height="90" viewBox="0 0 90 90" fill="none"
    style={{ transform: flip ? "scale(-1,1)" : "none" }}>
    <path d="M5,85 Q5,5 85,5" stroke="#c9a84c" strokeWidth=".7" fill="none" strokeDasharray="3 5" />
    <path d="M15,85 Q15,15 85,15" stroke="#c9a84c" strokeWidth=".4" fill="none" />
    <circle cx="5" cy="85" r="3" stroke="#c9a84c" strokeWidth=".7" fill="none" />
    <circle cx="85" cy="5" r="3" stroke="#c9a84c" strokeWidth=".7" fill="none" />
    {[20,35,50,65].map((t, i) => {
      const x = 5 + (80*t/100); const y = 85 - (80*t/100);
      return <circle key={i} cx={x} cy={y} r="1.8" fill="#c9a84c" opacity={0.4 + i*0.12} />;
    })}
  </svg>
);

/* ─────────────────────────────────────────────
   HOOK: IntersectionObserver fade-in
───────────────────────────────────────────── */
function useFadeIn() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
    }, { threshold: 0.12 });
    els.forEach(el => obs.observe(el));
    return () => obs.disconnect();
  });
}

/* ─────────────────────────────────────────────
   NAV
───────────────────────────────────────────── */
const Nav = ({ active, setActive }: { active: string; setActive: (s: string) => void }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const links = ["Home","About","Works","Research","Wisdom","Contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "1.1rem 3rem",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: scrolled ? "rgba(13,12,10,.92)" : "transparent",
      backdropFilter: scrolled ? "blur(14px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,168,76,.12)" : "none",
      transition: "all .4s ease",
      flexWrap: "wrap",
      gap: "1rem",
    }}>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <span style={{ fontFamily: "'Cinzel', serif", fontSize: ".85rem",
          color: T.gold, letterSpacing: ".18em" }}>DR. MD. SOWKOT</span>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: ".7rem",
          color: T.marble, letterSpacing: ".28em", opacity: .7 }}>HOSSAIN</span>
      </div>

      <div style={{ display: "flex", gap: "2.4rem", alignItems: "center", flexWrap: "wrap" }}>
        {links.map(l => (
          <span key={l} className="nav-link"
            style={{ borderBottom: active === l ? `1px solid ${T.gold}` : "1px solid transparent",
              color: active === l ? T.gold : undefined, paddingBottom: "2px" }}
            onClick={() => {
              setActive(l);
              const el = document.getElementById(l.toLowerCase());
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}>{l}</span>
        ))}
      </div>
    </nav>
  );
};

/* ─────────────────────────────────────────────
   HERO
───────────────────────────────────────────── */
const Hero = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setLoaded(true); }, []);

  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      position: "relative", padding: "0 2rem", paddingTop: "80px",
    }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", right: "-10%", top: "10%", opacity: .05 }}>
          <IslamicMedallion size={600} />
        </div>
      </div>

      <div style={{ maxWidth: 1100, width: "100%", margin: "0 auto" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem",
          alignItems: "center", position: "relative", zIndex: 10,
        }}>
          {/* Left: Text */}
          <div className="fade-in">
            <p style={{ fontFamily: "'Cinzel', serif", fontSize: ".7rem",
              letterSpacing: ".22em", color: T.gold, marginBottom: "1rem" }}>
              JAHANGIRNAGAR UNIVERSITY
            </p>

            <h1 style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", marginBottom: "1.5rem", lineHeight: 1.1 }}>
              Dr. Md. Sowkot Hossain
            </h1>

            <p className="bn" style={{ fontSize: "1.15rem", marginBottom: "2rem", color: T.marble }}>
              ড. মো. সওকত হোসেন
            </p>

            <div className="divider" />

            <p className="bn" style={{ maxWidth: 680, fontSize: "1.05rem", lineHeight: 1.8, color: T.marble, marginBottom: "2rem" }}>
              দর্শন কোনো মতবাদ নয়—এটি মানুষের আত্মাকে শুদ্ধ করার একটি দীর্ঘ অনুশীলন।
            </p>

            <p className="bn" style={{ fontSize: "0.95rem", lineHeight: 1.7, color: T.goldD, fontStyle: "italic", marginBottom: "2rem" }}>
              "Philosophy is not to own truth, but to live in devotion to wisdom."
            </p>

            <a href="#about" style={{
              display: "inline-block",
              fontFamily: "'Cinzel', serif", fontSize: ".72rem",
              letterSpacing: ".18em", textDecoration: "none",
              padding: ".9rem 2.5rem",
              background: T.gold, color: T.ink, fontWeight: 700,
              transition: "all .3s",
              cursor: "pointer",
            }}
              onMouseEnter={e => {
                const target = e.target as HTMLAnchorElement;
                target.style.background = T.goldL;
                target.style.transform = "translateY(-2px)";
                target.style.boxShadow = `0 8px 28px rgba(201,168,76,.3)`;
              }}
              onMouseLeave={e => {
                const target = e.target as HTMLAnchorElement;
                target.style.background = T.gold;
                target.style.transform = "none";
                target.style.boxShadow = "none";
              }}>
              EXPLORE
            </a>
          </div>

          {/* Right: Portrait */}
          <div className="fade-in" style={{
            display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "center",
          }}>
            <div style={{
              width: 280, height: 340,
              background: `linear-gradient(135deg, #1a1814 0%, #2a2218 50%, #1a1814 100%)`,
              position: "relative", overflow: "hidden",
              border: `1px solid rgba(201,168,76,.2)`,
            }}>
              <div style={{
                position: "absolute", inset: 0,
                backgroundImage: `
                  radial-gradient(ellipse 120px 140px at 50% 38%, rgba(201,168,76,.07) 0%, transparent 70%),
                  radial-gradient(ellipse 200px 80px at 50% 100%, rgba(201,168,76,.05) 0%, transparent 60%)
                `,
              }} />
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                padding: "1.2rem", background: "linear-gradient(transparent, rgba(13,12,10,.9))",
                textAlign: "center",
              }}>
                <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".62rem",
                  letterSpacing: ".2em", color: T.gold }}>
                  PROFESSOR OF PHILOSOPHY
                </div>
                <div style={{ fontFamily: "'Noto Serif Bengali', serif", fontSize: ".85rem",
                  color: T.marble, marginTop: ".3rem", opacity: .8 }}>
                  জাহাঙ্গীরনগর বিশ্ববিদ্যালয়
                </div>
              </div>
              <div style={{ position: "absolute", top: "30%", left: "50%",
                transform: "translate(-50%,-50%)", opacity: .08, pointerEvents: "none" }}>
                <IslamicMedallion size={200} />
              </div>
            </div>

            {/* Stats row */}
            <div style={{
              display: "grid", gridTemplateColumns: "repeat(3,1fr)",
              gap: "1px", background: "rgba(201,168,76,.2)",
              border: "1px solid rgba(201,168,76,.2)",
              width: "100%",
            }}>
              {[
                { n: "25+", l: "Books\nPublished" },
                { n: "23+", l: "Research\nArticles" },
                { n: "11+", l: "Theses\nSupervised" },
              ].map(({ n, l }) => (
                <div key={n} style={{
                  padding: "1.2rem .8rem", textAlign: "center",
                  background: "rgba(13,12,10,.7)",
                }}>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.8rem",
                    color: T.gold, lineHeight: 1 }}>{n}</div>
                  <div style={{ fontSize: ".65rem", color: T.marble, opacity: .7,
                    letterSpacing: ".1em", marginTop: ".4rem",
                    whiteSpace: "pre-line", lineHeight: 1.4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: "2.5rem", left: "50%",
          transform: "translateX(-50%)",
          display: "flex", flexDirection: "column", alignItems: "center", gap: ".5rem",
          opacity: loaded ? .6 : 0, transition: "opacity 1s ease 1.5s",
        }}>
          <span style={{ fontFamily: "'Cinzel', serif", fontSize: ".55rem",
            letterSpacing: ".28em", color: T.marble }}>SCROLL</span>
          <div style={{
            width: 1, height: 40,
            background: `linear-gradient(${T.gold}, transparent)`,
            animation: "pulse-glow 2s ease-in-out infinite",
          }} />
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   REFLECTION CORRIDOR (NEW)
───────────────────────────────────────────── */
const ReflectionCorridor = () => (
  <section style={{
    padding: "6rem 2rem",
    background: "linear-gradient(180deg, transparent 0%, rgba(201,168,76,.02) 100%)",
    textAlign: "center",
  }}>
    <div style={{ maxWidth: 900, margin: "0 auto" }}>
      <div className="fade-in">
        <p className="bn" style={{
          fontSize: "clamp(1.1rem, 2.5vw, 1.45rem)",
          lineHeight: 2,
          color: T.marble,
          marginBottom: "2.5rem",
          fontStyle: "italic",
        }}>
          মানুষ জ্ঞান চায়,<br />
          কিন্তু তার চেয়েও বেশি চায়<br />
          বেঁচে থাকার অর্থ।
        </p>

        <p className="bn" style={{
          fontSize: "clamp(1rem, 2vw, 1.25rem)",
          lineHeight: 1.9,
          color: T.goldD,
          marginBottom: "2.5rem",
          fontStyle: "italic",
        }}>
          দর্শন সেই প্রশ্নের নীরব সঙ্গী,<br />
          যার কোনো দ্রুত উত্তর নেই।
        </p>

        <div className="divider" />

        <p style={{
          fontSize: "clamp(.95rem, 1.8vw, 1.1rem)",
          lineHeight: 1.8,
          color: T.marble,
          opacity: .8,
          fontStyle: "italic",
        }}>
          Philosophy does not rush to answer.<br />
          It teaches us how to remain sincere<br />
          in the presence of unanswered questions.
        </p>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   TEACHER'S ETHOS
───────────────────────────────────────────── */
const TeachersEthos = () => (
  <section style={{ padding: "8rem 2rem", position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: "-8%", top: "50%",
        transform: "translateY(-50%)", opacity: .05 }}>
        <IslamicMedallion size={500} />
      </div>
    </div>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div className="fade-in" style={{ textAlign: "center", marginBottom: "4rem" }}>
        <h2 className="sec-title">Teacher's Ethos</h2>
        <div className="divider" />
        <div className="bn" style={{ fontSize: "1.1rem", color: T.goldD, marginTop: ".5rem" }}>
          শিক্ষকের নৈতিক দর্শন
        </div>
      </div>

      <div className="fade-in" style={{
        display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem",
        maxWidth: 1000, margin: "0 auto",
      }}>
        {[
          "একজন শিক্ষক শুধুমাত্র জ্ঞান হস্তান্তর করেন না—তিনি শিক্ষার্থীর মনের ভিতর একটি নৈতিক কম্পাস স্থাপন করেন।",
          "আমার কাছে শিক্ষা মানে প্রশ্ন করতে শেখানো, উত্তর জোর করে চাপিয়ে দেওয়া নয়।",
          "শ্রেণিকক্ষ আমার কাছে ক্ষমতার জায়গা নয়—এটি সংলাপ, বিনয় ও সহশিক্ষার একটি পবিত্র পরিসর।",
          "একজন শিক্ষকের প্রকৃত সাফল্য তখনই আসে যখন শিষ্য নিজের চিন্তায় শিক্ষককে অতিক্রম করতে পারে।",
        ].map((text, i) => (
          <div key={i} className="fade-in" style={{
            padding: "2rem",
            border: `1px solid rgba(201,168,76,.15)`,
            background: "rgba(201,168,76,.03)",
          }}>
            <p className="bn" style={{
              fontSize: "1rem",
              lineHeight: 1.8,
              color: T.marble,
            }}>
              {text}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   ABOUT
───────────────────────────────────────────── */
const About = () => (
  <section id="about" style={{ padding: "8rem 2rem", position: "relative" }}>
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: "-8%", top: "50%",
        transform: "translateY(-50%)", opacity: .05 }}>
        <IslamicMedallion size={500} />
      </div>
    </div>

    <div style={{ maxWidth: 1100, margin: "0 auto" }}>
      <div className="fade-in" style={{ textAlign: "center", marginBottom: "4rem" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center",
          gap: "1.5rem", marginBottom: "1rem" }}>
          <div style={{ width: 60, height: 1, background: `linear-gradient(90deg,transparent,${T.gold})` }} />
          <CornerMotif /><CornerMotif flip />
          <div style={{ width: 60, height: 1, background: `linear-gradient(90deg,${T.gold},transparent)` }} />
        </div>
        <h2 className="sec-title">The Scholar</h2>
        <div className="divider" />
        <div className="bn" style={{ fontSize: "1.1rem", color: T.goldD, marginTop: ".5rem" }}>
          পণ্ডিত পরিচিতি
        </div>
      </div>

      <div className="fade-in" style={{
        display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "5rem", alignItems: "start",
      }}>
        {/* Biography */}
        <div>
          <p style={{ fontSize: "clamp(1.05rem, 1.5vw, 1.2rem)", lineHeight: 1.95,
            color: T.marble, marginBottom: "1.8rem" }}>
            <strong style={{ color: T.gold }}>Dr. Md. Sowkot Hossain</strong> is a Professor
            of Philosophy at Jahangirnagar University, where his scholarship bridges the
            ancient and the modern — from Platonic idealism to Islamic aesthetics,
            from classical logic to the philosophy of literature.
          </p>
          <p style={{ fontSize: "1.05rem", lineHeight: 1.9, color: T.marble, marginBottom: "1.8rem" }}>
            Born on April 18, 1970, in the village of Maghia, Bagerhat, Bangladesh,
            he completed his B.A. and M.A. at the University of Dhaka before earning
            his M.Phil. (2006) and Ph.D. (2009) from Jahangirnagar University.
          </p>
          <p style={{ fontSize: "1.05rem", lineHeight: 1.9, color: T.marble }}>
            His four-volume history of Western philosophy and individual studies of
            Plato, Aristotle, Kant, Hume, Al-Farabi, Al-Ghazali, and Ibn Rushd
            establish him as one of Bangladesh's foremost philosophical voices.
          </p>

          <div style={{ marginTop: "2.5rem" }}>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".68rem",
              letterSpacing: ".2em", color: T.gold, marginBottom: "1rem" }}>
              RESEARCH INTERESTS
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: ".6rem" }}>
              {["Aesthetics", "Platonic Philosophy", "Religious Ethics",
                "Philosophy of Literature", "Islamic Philosophy",
                "History of Western Philosophy", "Theology"].map(tag => (
                <span key={tag} style={{
                  padding: ".35rem .9rem",
                  border: `1px solid rgba(201,168,76,.3)`,
                  fontSize: ".78rem", color: T.marble,
                  fontFamily: "'Cinzel', serif", letterSpacing: ".1em",
                  background: "rgba(201,168,76,.04)",
                }}>{tag}</span>
              ))}
            </div>
          </div>
        </div>

        {/* CV Highlights */}
        <div className="geo-border" style={{ padding: "2.5rem", background: "rgba(201,168,76,.03)" }}>
          <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".68rem",
            letterSpacing: ".2em", color: T.gold, marginBottom: "1.8rem" }}>
            CURRICULUM VITAE
          </div>

          {[
            { l: "Position", v: "Professor, Dept. of Philosophy" },
            { l: "Institution", v: "Jahangirnagar University" },
            { l: "Ph.D.", v: "Jahangirnagar University, 2009" },
            { l: "M.Phil.", v: "Jahangirnagar University, 2006" },
            { l: "M.A.", v: "University of Dhaka, 1992" },
            { l: "B.A. (Hons.)", v: "University of Dhaka, 1991" },
            { l: "Born", v: "18 April 1970 · Bagerhat, Bangladesh" },
            { l: "Email", v: "sowkot.hossain@juniv.edu" },
          ].map(({ l, v }) => (
            <div key={l} style={{
              display: "grid", gridTemplateColumns: "110px 1fr",
              gap: "1rem", padding: ".75rem 0",
              borderBottom: "1px solid rgba(201,168,76,.1)",
              fontSize: ".9rem",
            }}>
              <span style={{ color: T.goldD, fontFamily: "'Cinzel', serif",
                fontSize: ".65rem", letterSpacing: ".1em", paddingTop: "2px" }}>{l}</span>
              <span style={{ color: T.marble, lineHeight: 1.5 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   WORKS (Books)
───────────────────────────────────────────── */
const bookData = [
  { en: "Translation of Plato's Dialogue: Ion", bn: "প্লেটোর সংলাপ: আয়ন", pub: "Oitiho", yr: 2025, cat: "Translation" },
  { en: "Philosophy of Literature: East & West", bn: "সাহিত্যদর্শন: প্রচ্য ও প্রতীচ্য", pub: "Jatiya Sahitya Prokash", yr: 2021, cat: "Aesthetics" },
  { en: "The Philosophy of Consolation", bn: "দর্শনের সান্তনা", pub: "Jatiya Sahitya Prokash", yr: 2022, cat: "Philosophy" },
  { en: "Aesthetics (Nandanatattva)", bn: "নন্দনতত্ত্ব", pub: "Tithi Publication", yr: 2017, cat: "Aesthetics" },
  { en: "History of Western Philosophy", bn: "পাশ্চাত্য দর্শনের ইতিহাস", pub: "Tithi Publication", yr: 2005, cat: "History" },
  { en: "Muslim Philosophy: Al-Farabi, Al-Ghazali & Ibn Rushd", bn: "মুসলীম দর্শন", pub: "Tithi Publication", yr: 2013, cat: "Islamic" },
  { en: "Plato's Theory of Love (Symposium)", bn: "প্লেটোর প্রেমতত্ত্ব", pub: "Tithi Publication", yr: 2007, cat: "Translation" },
  { en: "Classical Greek Philosophy: Plato & Aristotle", bn: "চিরায়ক গ্রীকদর্শন", pub: "Tithi Publication", yr: 2013, cat: "History" },
  { en: "Bertrand Russell's Philosophy", bn: "বার্ট্রান্ড রাসেলের দর্শন", pub: "Books Fair", yr: 2015, cat: "Philosophy" },
  { en: "G.E. Moore's Philosophy", bn: "জর্জ এডওয়ার্ড ম্যুরের দর্শন", pub: "Books Fair", yr: 2017, cat: "Philosophy" },
  { en: "Classical Muslim Philosophers (co-author)", bn: "চিরায়ত মুসলীম দার্শনিকবৃন্দ", pub: "Jatiya Sahitya Prokash", yr: 2023, cat: "Islamic" },
  { en: "Logic for Higher Secondary — Deduction", bn: "উচ্চ মাধ্যমিক যুক্তিবিদ্যা: অবরোহ", pub: "Akshorpatra [NCTB]", yr: 2015, cat: "Textbook" },
];

const catColors: Record<string, string> = {
  "Aesthetics": "#7a5f2a",
  "Islamic": "#5a6e3a",
  "History": "#3a5a6e",
  "Translation": "#6e3a5a",
  "Philosophy": "#4a5a3a",
  "Textbook": "#6e5a3a",
};

const Works = () => {
  const [filter, setFilter] = useState("All");
  const cats = ["All", "Aesthetics", "Islamic", "History", "Translation", "Philosophy", "Textbook"];
  const shown = filter === "All" ? bookData : bookData.filter(b => b.cat === filter);

  return (
    <section id="works" style={{
      padding: "8rem 2rem",
      background: "linear-gradient(180deg, transparent 0%, rgba(201,168,76,.025) 50%, transparent 100%)",
    }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="fade-in" style={{ textAlign: "center", marginBottom: "3rem" }}>
          <h2 className="sec-title">Published Works</h2>
          <div className="divider" />
          <div className="bn" style={{ fontSize: "1.05rem", color: T.goldD, marginTop: ".5rem" }}>
            প্রকাশিত গ্রন্থ
          </div>
        </div>

        <div className="fade-in" style={{
          display: "flex", gap: ".8rem", flexWrap: "wrap",
          justifyContent: "center", marginBottom: "3rem",
        }}>
          {cats.map(c => (
            <button key={c} onClick={() => setFilter(c)} style={{
              fontFamily: "'Cinzel', serif", fontSize: ".62rem",
              letterSpacing: ".14em",
              padding: ".4rem 1rem",
              background: filter === c ? T.gold : "transparent",
              color: filter === c ? T.ink : T.marble,
              border: `1px solid ${filter === c ? T.gold : "rgba(201,168,76,.3)"}`,
              cursor: "pointer", transition: "all .25s",
            }}>{c}</button>
          ))}
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px,1fr))",
          gap: "1.5rem",
        }}>
          {shown.map((book, i) => (
            <div key={book.en} className="card-hover fade-in geo-border" style={{
              padding: "1.8rem", background: "rgba(201,168,76,.03)",
              position: "relative", overflow: "hidden",
            }}>
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0, height: "2px",
                background: `linear-gradient(90deg, ${catColors[book.cat] || T.goldD}, transparent)`,
              }} />

              <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".58rem",
                letterSpacing: ".2em", color: catColors[book.cat] || T.goldD,
                marginBottom: ".8rem" }}>{book.cat.toUpperCase()}</div>

              <div className="bn" style={{ fontSize: "1rem", color: T.gold,
                lineHeight: 1.5, marginBottom: ".5rem" }}>{book.bn}</div>

              <div style={{ fontSize: ".88rem", color: T.marble, lineHeight: 1.55,
                marginBottom: "1rem", fontStyle: "italic" }}>{book.en}</div>

              <div style={{ display: "flex", justifyContent: "space-between",
                fontSize: ".72rem", color: T.marble, opacity: .55,
                fontFamily: "'Cinzel', serif", letterSpacing: ".1em" }}>
                <span>{book.pub}</span>
                <span>{book.yr}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   RESEARCH
───────────────────────────────────────────── */
const articles = [
  { title: "Leadership, Courage, and Wisdom: An Ethical Discourse in the Light of Plato's Thought", journal: "Centre for Moral Development, University of Dhaka", yr: 2025 },
  { title: "Rethinking Rhetoric and Ethics in Contemporary Classroom Teaching", journal: "Centre for Moral Development, University of Dhaka", yr: 2026 },
  { title: "Aesthetic Existentialism of Rabindranath", journal: "Copula, Dept. of Philosophy, JU", yr: 2016 },
  { title: "Nietzsche's Aesthetic Existentialism", journal: "Copula, Jahangirnagar University", yr: 2018 },
  { title: "Leo Tolstoy's Philosophy of Art: An Aesthetic Analysis", journal: "Copula, Jahangirnagar University", yr: 2017 },
  { title: "Iqbal's Khudi Theory", journal: "Copula, Jahangirnagar University", yr: 2009 },
];

const seminars = [
  { title: "Leadership, Courage, and Wisdom: An Ethical Discourse in the Light of Plato's Thought", venue: "Centre for Moral Development, University of Dhaka", date: "30 May 2025" },
  { title: "Rethinking Rhetoric and Ethics in Contemporary Classroom Teaching", venue: "Centre for Moral Development, University of Dhaka", date: "27 January 2026" },
  { title: "Aesthetic Mysticism: Islamic Perspective", venue: "Jahangirnagar University", date: "2024" },
];

const Research = () => {
  const [tab, setTab] = useState("articles");

  return (
    <section id="research" style={{ padding: "8rem 2rem" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div className="fade-in" style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <h2 className="sec-title">Research & Publications</h2>
          <div className="divider" />
          <div className="bn" style={{ fontSize: "1.05rem", color: T.goldD, marginTop: ".5rem" }}>
            গবেষণা ও প্রকাশনা
          </div>
        </div>

        <div className="fade-in" style={{
          display: "flex", gap: "2rem", borderBottom: `1px solid rgba(201,168,76,.2)`,
          marginBottom: "2.5rem", paddingBottom: "0", flexWrap: "wrap",
        }}>
          {["articles", "seminars"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{
              fontFamily: "'Cinzel', serif", fontSize: ".68rem",
              letterSpacing: ".18em", textTransform: "uppercase",
              background: "transparent", border: "none", cursor: "pointer",
              color: tab === t ? T.gold : T.marble,
              borderBottom: tab === t ? `2px solid ${T.gold}` : "2px solid transparent",
              paddingBottom: "1rem", transition: "all .3s",
            }}>
              {t === "articles" ? "Journal Articles" : "Seminars"}
            </button>
          ))}
        </div>

        <div className="fade-in">
          {tab === "articles" ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "1px",
              background: `rgba(201,168,76,.12)` }}>
              {articles.map((a, i) => (
                <div key={i} style={{
                  display: "grid", gridTemplateColumns: "auto 1fr auto",
                  gap: "1.5rem", alignItems: "start",
                  padding: "1.4rem 1.8rem",
                  background: T.ink,
                  transition: "background .25s",
                }}
                  onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "rgba(201,168,76,.04)"}
                  onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = T.ink}
                >
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.1rem",
                    color: T.goldD, paddingTop: "2px", minWidth: "28px",
                    textAlign: "right" }}>{String(i + 1).padStart(2, "0")}.</div>
                  <div>
                    <div style={{ fontSize: ".95rem", color: T.marble, lineHeight: 1.6,
                      marginBottom: ".3rem" }}>{a.title}</div>
                    <div style={{ fontSize: ".75rem", color: T.goldD, fontStyle: "italic",
                      opacity: .8 }}>{a.journal}</div>
                  </div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".72rem",
                    color: T.goldD, whiteSpace: "nowrap" }}>{a.yr}</div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.2rem" }}>
              {seminars.map((s, i) => (
                <div key={i} style={{
                  padding: "1.8rem", background: "rgba(201,168,76,.03)",
                }}>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".6rem",
                    letterSpacing: ".2em", color: T.gold, marginBottom: ".8rem" }}>
                    {s.date}
                  </div>
                  <div style={{ fontSize: ".95rem", color: T.marble, lineHeight: 1.65,
                    marginBottom: ".8rem" }}>{s.title}</div>
                  <div style={{ fontSize: ".75rem", color: T.goldD, opacity: .7,
                    fontStyle: "italic" }}>{s.venue}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

/* ─────────────────────────────────────────────
   WISDOM WALL
───────────────────────────────────────────── */
const wisdomQuotes = [
  { en: "The unexamined life is not worth living.", src: "— Plato / Socrates" },
  { en: "Beauty is truth, truth beauty.", src: "— Keats" },
  { en: "The highest form of knowledge is empathy.", src: "— Aristotle" },
  { bn: "সত্যের পথে চলা কঠিন, কিন্তু সুন্দর।", src: "— ড. সওকত হোসেন" },
  { en: "Wisdom begins in wonder.", src: "— Socrates" },
  { bn: "দর্শন হলো সত্যের প্রেম।", src: "— প্লেটো" },
];

const WisdomWall = () => (
  <section id="wisdom" style={{
    padding: "6rem 2rem",
    background: "linear-gradient(180deg,rgba(201,168,76,.04) 0%,transparent 100%)",
    overflow: "hidden",
    position: "relative",
  }}>
    <div style={{ textAlign: "center", marginBottom: "3rem" }}>
      <div className="fade-in">
        <h2 className="sec-title">Wisdom Wall</h2>
        <div className="divider" />
        <div className="bn" style={{ fontSize: "1.05rem", color: T.goldD, marginTop: ".5rem" }}>
          প্রজ্ঞার দেয়াল
        </div>
      </div>
    </div>

    <div style={{ overflow: "hidden", marginBottom: "1.5rem", maxWidth: 1100, margin: "0 auto" }}>
      <div style={{
        display: "flex", gap: "3rem", width: "max-content",
        animation: "scroll-left 40s linear infinite",
      }}>
        {[...wisdomQuotes, ...wisdomQuotes].map((q, i) => (
          <div key={i} style={{
            minWidth: "340px", padding: "1.8rem 2rem",
            border: `1px solid rgba(201,168,76,.2)`,
            background: "rgba(201,168,76,.03)",
            flexShrink: 0,
          }}>
            <div style={{ fontSize: "1.05rem", lineHeight: 1.75,
              color: T.marble, marginBottom: ".8rem",
              fontFamily: q.bn ? "'Noto Serif Bengali', serif" : undefined,
              fontStyle: q.en ? "italic" : undefined,
            }}>{q.en || q.bn}</div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".62rem",
              letterSpacing: ".14em", color: T.goldD }}>{q.src}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="fade-in" style={{
      maxWidth: 800, margin: "4rem auto 0", padding: "0 2rem",
      textAlign: "center",
    }}>
      <div style={{ fontSize: "5rem", lineHeight: .8, color: T.goldD,
        fontFamily: "'Cormorant Garamond', serif", marginBottom: ".5rem" }}>"</div>
      <blockquote style={{
        fontSize: "clamp(1.2rem, 2vw, 1.55rem)",
        lineHeight: 1.8,
        color: T.marble,
        fontStyle: "italic",
        marginBottom: "1.5rem",
      }}>
        Philosophy is not the possession of truth, but the love of wisdom — a perpetual
        journey across the landscapes of reason and faith.
      </blockquote>
      <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".68rem",
        letterSpacing: ".22em", color: T.gold }}>
        — DR. MD. SOWKOT HOSSAIN
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   CONTACT
───────────────────────────────────────────── */
const Contact = () => (
  <section id="contact" style={{
    padding: "8rem 2rem",
    background: "linear-gradient(180deg, transparent 0%, rgba(201,168,76,.03) 100%)",
  }}>
    <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
      <div className="fade-in" style={{ marginBottom: "3.5rem" }}>
        <div style={{ display: "inline-block", marginBottom: "1.5rem" }}>
          <IslamicMedallion size={80} opacity={0.5} />
        </div>
        <h2 className="sec-title">Connect</h2>
        <div className="divider" />
        <div className="bn" style={{ fontSize: "1.05rem", color: T.goldD, marginTop: ".5rem" }}>
          যোগাযোগ
        </div>
      </div>

      <div className="fade-in geo-border" style={{
        padding: "4rem 2rem", background: "rgba(201,168,76,.03)",
        position: "relative", overflow: "hidden",
      }}>
        <div style={{ position: "absolute", top: 0, left: 0, opacity: .4 }}><CornerMotif /></div>
        <div style={{ position: "absolute", top: 0, right: 0, opacity: .4 }}><CornerMotif flip /></div>

        <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.1rem",
          letterSpacing: ".15em", color: T.ivory, marginBottom: ".5rem", position: "relative", zIndex: 1 }}>
          DR. MD. SOWKOT HOSSAIN
        </div>
        <div className="bn" style={{ fontSize: "1.1rem", color: T.goldD, marginBottom: "2.5rem", position: "relative", zIndex: 1 }}>
          ড. মো. সওকত হোসেন
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2rem",
          marginBottom: "2.5rem", textAlign: "left", position: "relative", zIndex: 1 }}>
          {[
            { l: "Academic Position", v: "Professor, Department of Philosophy" },
            { l: "Institution", v: "Jahangirnagar University, Savar, Dhaka-1342" },
            { l: "Email", v: "sowkot.hossain@juniv.edu" },
            { l: "Phone", v: "+88 0171-5046170" },
          ].map(({ l, v }) => (
            <div key={l} style={{
              padding: "1.2rem",
              border: "1px solid rgba(201,168,76,.15)",
              background: "rgba(13,12,10,.4)",
            }}>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".58rem",
                letterSpacing: ".18em", color: T.goldD, marginBottom: ".5rem" }}>{l}</div>
              <div style={{ fontSize: ".9rem", color: T.marble, lineHeight: 1.5 }}>{v}</div>
            </div>
          ))}
        </div>

        <a href="mailto:sowkot.hossain@juniv.edu" style={{
          display: "inline-block",
          fontFamily: "'Cinzel', serif", fontSize: ".72rem",
          letterSpacing: ".18em", textDecoration: "none",
          padding: ".9rem 2.5rem",
          background: T.gold, color: T.ink, fontWeight: 700,
          transition: "all .3s",
          position: "relative", zIndex: 1,
          cursor: "pointer",
        }}
          onMouseEnter={e => {
            const target = e.target as HTMLAnchorElement;
            target.style.background = T.goldL;
            target.style.transform = "translateY(-2px)";
            target.style.boxShadow = `0 8px 28px rgba(201,168,76,.3)`;
          }}
          onMouseLeave={e => {
            const target = e.target as HTMLAnchorElement;
            target.style.background = T.gold;
            target.style.transform = "none";
            target.style.boxShadow = "none";
          }}>
          SEND AN EMAIL
        </a>
      </div>
    </div>
  </section>
);

/* ─────────────────────────────────────────────
   FOOTER
───────────────────────────────────────────── */
const Footer = () => (
  <footer style={{
    padding: "3rem 2rem",
    borderTop: "1px solid rgba(201,168,76,.15)",
    display: "flex", justifyContent: "space-between", alignItems: "center",
    flexWrap: "wrap", gap: "1rem",
    textAlign: "center",
  }}>
    <div style={{ fontFamily: "'Cinzel', serif", fontSize: ".62rem",
      letterSpacing: ".18em", color: T.goldD, opacity: .7 }}>
      © 2025 DR. MD. SOWKOT HOSSAIN · JAHANGIRNAGAR UNIVERSITY
    </div>
    <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", justifyContent: "center" }}>
      {["Department of Philosophy", "Jahangirnagar University"].map(l => (
        <span key={l} style={{ fontFamily: "'Cinzel', serif", fontSize: ".58rem",
          letterSpacing: ".12em", color: T.marble, opacity: .4 }}>{l}</span>
      ))}
    </div>
    <div style={{ opacity: .3 }}>
      <IslamicMedallion size={36} />
    </div>
  </footer>
);

/* ─────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────── */
export default function App() {
  const [active, setActive] = useState("Home");
  useFadeIn();

  useEffect(() => {
    document.title = "Dr. Md. Sowkot Hossain — Philosophy Portfolio";
  }, []);

  return (
    <>
      <GlobalStyle />
      <Nav active={active} setActive={setActive} />
      <main>
        <Hero />
        <ReflectionCorridor />
        <TeachersEthos />
        <About />
        <Works />
        <Research />
        <WisdomWall />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
