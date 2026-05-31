import { useState, useEffect, useRef } from "react";
import "./App.css";
import ali from "../public/ali.jpg"

/* ─── DATA ─────────────────────────────────────────────────── */
const NAV = ["Home","About","Skills","Projects","Experience","Contact"];

const SKILLS = [
  { label:"Frontend Core", icon:"◈", items:["HTML5","Pure CSS3","JavaScript ES6+","React.js","Hooks","Router"] },
  { label:"State & Data",  icon:"⬡", items:["Zustand","React Query","TanStack","Axios","Formik","React Hook Form"] },
  { label:"Styling & UI",  icon:"◉", items:["Tailwind CSS","Bootstrap","DaisyUI","MaterialUI","Responsive Design","Cross-browser"] },
  { label:"Tools",         icon:"⬟", items:["Git","GitHub","VS Code","Chrome DevTools","Vercel","Netlify"] },
  { label:"AI-Powered",    icon:"✦", items:["ChatGPT","Claude AI","Cursor","GitHub Copilot"] },
];

const PROJECTS = [
  { id:1, title:"E-Commerce Platform",      badge:"Graduation Project", icon:"🛍",
    desc:"A production-grade e-commerce experience — dynamic product filtering, seamless checkout, real-time REST API integration, and global state management. Engineered for scale and speed.",
    stack:["HTML5","CSS3","Bootstrap","JavaScript","Axios"], link:"#" },
  { id:2, title:"Riyadh Paint Master",      badge:"Freelance · KSA",    icon:"🎨",
    desc:"Elevated digital identity for a premium Saudi paint brand. Pixel-perfect UI, buttery-smooth micro-interactions, and lightning-fast load times that convert visitors into clients.",
    stack:["HTML5","CSS3","Bootstrap","JavaScript"], link:"#" },
  { id:3, title:"Sahara E-Waste",           badge:"Freelance · USA",    icon:"♻",
    desc:"Green-tech recycling platform built for the US market. Clean brand language, conversion-optimised layout, and SEO-ready architecture that drives real organic traffic.",
    stack:["HTML5","Bootstrap","JavaScript","SEO"], link:"#" },
  { id:4, title:"Wanit Furniture Transport",badge:"Freelance · Kuwait", icon:"🚚",
    desc:"Logistics-meets-luxury. A service-booking portal for Kuwait's moving industry — intuitive UX, mobile-first design, and instant quote flows that cut drop-off rates dramatically.",
    stack:["HTML5","CSS3","Bootstrap","JavaScript"], link:"#" },
  { id:5, title:"Itqan Al-Aman",            badge:"Freelance · Riyadh", icon:"🏗",
    desc:"Enterprise-scale construction & contracting portal for a major Riyadh firm. Rich multi-section architecture, polished content hierarchy, and a professional brand presence that commands trust.",
    stack:["HTML5","CSS3","Bootstrap","JavaScript"], link:"#" },
  { id:6, title:"Aya-Star Clean",           badge:"Freelance",          icon:"✨",
    desc:"Conversion-focused service booking platform for professional cleaning. Elegant visual language, frictionless booking flows, and 100% mobile responsiveness — built to close deals.",
    stack:["HTML5","CSS3","Bootstrap","JavaScript"], link:"#" },
];

/* ─── HOOKS ─────────────────────────────────────────────────── */
function useInView(t=0.12) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(()=>{
    const o = new IntersectionObserver(([e])=>{ if(e.isIntersecting) setV(true); },{threshold:t});
    if(ref.current) o.observe(ref.current);
    return ()=>o.disconnect();
  },[]);
  return [ref,v];
}

function Reveal({children, delay=0, from="bottom"}) {
  const [ref,v] = useInView();
  const init = from==="left"?"translateX(-40px)":from==="right"?"translateX(40px)":"translateY(40px)";
  return (
    <div ref={ref} style={{
      opacity: v?1:0,
      transform: v?"translate(0)":init,
      transition:`opacity 0.75s cubic-bezier(.22,1,.36,1) ${delay}s, transform 0.75s cubic-bezier(.22,1,.36,1) ${delay}s`
    }}>{children}</div>
  );
}

/* ─── PHOTO AVATAR ──────────────────────────────────────────── */
function AvatarOrb({ src }) {
  return (
    <div style={av.wrap}>
      {/* spinning dashed ring */}
      <svg style={av.spinRing} viewBox="0 0 320 320">
        <circle cx="160" cy="160" r="154" fill="none" stroke="#3b82f6" strokeWidth="1.5"
          strokeDasharray="12 8" strokeLinecap="round"/>
      </svg>
      {/* slower counter-spin ring */}
      <svg style={av.spinRing2} viewBox="0 0 320 320">
        <circle cx="160" cy="160" r="148" fill="none" stroke="rgba(99,102,241,0.5)" strokeWidth="1"
          strokeDasharray="4 18" strokeLinecap="round"/>
      </svg>
      {/* glow ring */}
      <div style={av.glowRing}/>
      {/* photo circle */}
      <div style={av.photoCircle}>
        {src
          ? <img src={src} alt="Ali Mostafa" style={av.photo}/>
          : <div style={av.initials}>A/M</div>
        }
      </div>
      {/* orbit badges */}
      <div style={{...av.badge, top:14, right:30}}>React.js</div>
      <div style={{...av.badge, bottom:22, left:12}}>Cairo 🇪🇬</div>
      <div style={{...av.dot, top:110, right:-6, background:"#06b6d4"}}/>
      <div style={{...av.dot, bottom:80, right:10, background:"#6366f1", width:8, height:8}}/>
    </div>
  );
}
const av = {
  wrap:{ position:"relative", width:320, height:320, flexShrink:0 },
  spinRing:{ position:"absolute", inset:0, width:"100%", height:"100%", animation:"spinCW 14s linear infinite" },
  spinRing2:{ position:"absolute", inset:0, width:"100%", height:"100%", animation:"spinCCW 20s linear infinite" },
  glowRing:{ position:"absolute", inset:20, borderRadius:"50%", boxShadow:"0 0 60px rgba(59,130,246,0.25), inset 0 0 60px rgba(59,130,246,0.08)" },
  photoCircle:{ position:"absolute", inset:26, borderRadius:"50%", overflow:"hidden", background:"#0d1b2e", border:"2px solid rgba(59,130,246,0.4)", display:"flex", alignItems:"center", justifyContent:"center" },
  photo:{ width:"100%", height:"100%", objectFit:"cover", objectPosition:"top" },
  initials:{ fontFamily:"'Clash Display',sans-serif", fontSize:58, fontWeight:700, color:"#3b82f6", letterSpacing:"-0.04em" },
  badge:{ position:"absolute", background:"rgba(10,20,40,0.9)", border:"1px solid rgba(59,130,246,0.35)", color:"#93c5fd", fontSize:11, fontWeight:600, padding:"5px 10px", borderRadius:100, backdropFilter:"blur(10px)", whiteSpace:"nowrap" },
  dot:{ position:"absolute", width:10, height:10, borderRadius:"50%", animation:"pulse 2s ease-in-out infinite" },
};

/* ─── SCROLL PROGRESS ──────────────────────────────────────── */
function ScrollProgress() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const h = () => {
      const el = document.documentElement;
      setW((el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100);
    };
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <div style={{ position:"fixed", top:0, left:0, right:0, height:2, zIndex:200, background:"rgba(255,255,255,0.04)" }}>
      <div style={{ height:"100%", width:`${w}%`, background:"linear-gradient(90deg,#3b82f6,#6366f1,#06b6d4)", transition:"width 0.1s", boxShadow:"0 0 10px rgba(59,130,246,0.8)" }}/>
    </div>
  );
}

/* ─── BG SCENE ──────────────────────────────────────────────── */
function BgScene() {
  return (
    <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", overflow:"hidden" }}>
      {/* grid */}
      <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%" }} xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(59,130,246,0.04)" strokeWidth="0.5"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
      </svg>
      {/* nebula blobs */}
      <div style={{ position:"absolute", width:600, height:600, borderRadius:"50%", top:"-10%", right:"-5%", background:"radial-gradient(circle,rgba(59,130,246,0.07) 0%,transparent 70%)", animation:"nebulaFloat 12s ease-in-out infinite" }}/>
      <div style={{ position:"absolute", width:500, height:500, borderRadius:"50%", bottom:"5%", left:"-8%", background:"radial-gradient(circle,rgba(99,102,241,0.06) 0%,transparent 70%)", animation:"nebulaFloat 16s ease-in-out infinite reverse" }}/>
      <div style={{ position:"absolute", width:400, height:400, borderRadius:"50%", top:"40%", left:"40%", background:"radial-gradient(circle,rgba(6,182,212,0.04) 0%,transparent 70%)", animation:"nebulaFloat 20s ease-in-out infinite 4s" }}/>
      {/* particles */}
      {[...Array(18)].map((_,i) => (
        <div key={i} style={{
          position:"absolute",
          width: 2 + (i%3),
          height: 2 + (i%3),
          borderRadius:"50%",
          background: i%3===0 ? "#3b82f6" : i%3===1 ? "#6366f1" : "#06b6d4",
          left:`${5 + (i*53)%90}%`,
          top:`${10 + (i*37)%80}%`,
          opacity: 0.4 + (i%4)*0.1,
          animation:`drift ${8 + (i%6)*2}s ease-in-out infinite ${i*0.7}s`,
          "--dx": `${-20 + (i%5)*12}px`,
          "--dy": `${-30 + (i%4)*15}px`,
        }}/>
      ))}
    </div>
  );
}

/* ─── MAIN ──────────────────────────────────────────────────── */
export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [activeSection, setActiveSection] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const roles = ["Frontend Developer","React.js Engineer","UI/UX Craftsman","Freelance Builder","Web Architect"];
  const ri = useRef(0), ci = useRef(0), del = useRef(false);

  /* typewriter */
  useEffect(()=>{
    const tick=()=>{
      const r=roles[ri.current];
      if(!del.current){ ci.current++; setTyped(r.slice(0,ci.current));
        if(ci.current===r.length){ del.current=true; setTimeout(tick,2000); return; }
      } else { ci.current--; setTyped(r.slice(0,ci.current));
        if(ci.current===0){ del.current=false; ri.current=(ri.current+1)%roles.length; }
      }
      setTimeout(tick,del.current?38:90);
    };
    const t=setTimeout(tick,800);
    return ()=>clearTimeout(t);
  },[]);

  /* nav active + scrolled */
  useEffect(()=>{
    const handler=()=>{
      setScrolled(window.scrollY > 40);
      const sections=NAV.map(n=>document.getElementById(n.toLowerCase())).filter(Boolean);
      for(const s of sections){ const r=s.getBoundingClientRect(); if(r.top<=120&&r.bottom>120){setActiveSection(s.id.charAt(0).toUpperCase()+s.id.slice(1));break;} }
    };
    window.addEventListener("scroll",handler,{passive:true});
    return ()=>window.removeEventListener("scroll",handler);
  },[]);

  const C = colors;

  return (
    <div style={S.root}>
      <ScrollProgress/>
      <BgScene/>

      {/* ── NAV */}
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div style={S.logo}>
          <span style={{color:"#fff"}}>Ali</span>
          <span style={{color:C.blue}}> Mostafa</span>
          <span style={{color:C.blue,marginLeft:6,fontSize:11,fontWeight:500,letterSpacing:"0.15em",opacity:0.7}}>DEV</span>
        </div>
        <div className="nav-links" style={{display:"flex",gap:"2.25rem"}}>
          {NAV.map(n=>(
            <a key={n} href={`#${n.toLowerCase()}`}
               onClick={()=>setMenuOpen(false)}
               className={`nav-link${activeSection===n ? " active" : ""}`}>
              {n}
            </a>
          ))}
        </div>
        <a href="#contact" className="nav-cta nav-cta-desk">Hire Me</a>
        <button className="hamburger" onClick={()=>setMenuOpen(v=>!v)}>
          <div className="bar" style={menuOpen?{transform:"rotate(45deg) translate(5px,5px)"} : {}}/>
          <div className="bar" style={{opacity:menuOpen?0:1}}/>
          <div className="bar" style={menuOpen?{transform:"rotate(-45deg) translate(5px,-5px)"} : {}}/>
        </button>
      </nav>
      {menuOpen&&(
        <div className="mob-menu">
          {NAV.map(n=>(<a key={n} href={`#${n.toLowerCase()}`} className="mob-link" onClick={()=>setMenuOpen(false)}>{n}</a>))}
          <a href="#contact" className="mob-link" style={{color:"#3b82f6",fontWeight:700}} onClick={()=>setMenuOpen(false)}>Hire Me ✦</a>
        </div>
      )}

      {/* ── HERO */}
      <section id="home" style={S.hero}>
        {/* left */}
        <div className="hero-left" style={S.heroLeft}>
          <Reveal delay={0.05}>
            <div className="hero-badge" style={S.heroBadge}>
              <span style={{display:"inline-block",width:7,height:7,borderRadius:"50%",background:"#22c55e",marginRight:8,animation:"pulse 1.5s ease-in-out infinite"}}/>
              Open to Opportunities · Cairo, Egypt
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 style={S.heroName}>
              <span style={{display:"block",color:"rgba(255,255,255,0.35)",fontSize:"clamp(1rem,2vw,1.2rem)",fontWeight:400,letterSpacing:"0.3em",textTransform:"uppercase",marginBottom:"0.5rem"}}>Hello, I'm</span>
              Ali <span style={{color:C.blue}}>Mostafa</span>
            </h1>
          </Reveal>
          <Reveal delay={0.22}>
            <div style={S.heroRole}>
              <span style={{color:"rgba(255,255,255,0.4)"}}>{'< '}</span>
              <span style={{color:C.blue}}>{typed}</span>
              <span style={{color:C.blue,animation:"blink .75s step-start infinite"}}>|</span>
              <span style={{color:"rgba(255,255,255,0.4)"}}>{' />'}</span>
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <p style={S.heroDesc}>
              I don't just write code — I architect <span style={{color:"#93c5fd"}}>digital experiences</span> that perform at scale.
              Specialising in React.js ecosystems with a relentless eye for detail,
              I've shipped high-converting products across <span style={{color:"#93c5fd"}}>3 continents</span> and built interfaces
              that users actually love to use. From a blank canvas to a live, polished product — I own the full journey.
            </p>
          </Reveal>
          <Reveal delay={0.38}>
            <div className="hero-btns" style={S.heroBtns}>
              <a href="#projects" style={S.btnPri}>View My Work →</a>
              <a href="https://github.com/Alim20-coder" target="_blank" rel="noopener noreferrer" style={S.btnSec}>
                GitHub Profile
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.45}>
            <div className="hero-stats" style={S.stats}>
              {[["6+","Projects"],["3","Countries"],["2026","Graduate"],["100%","Responsive"]].map(([n,l])=>(
                <div key={l} style={S.stat}>
                  <span style={S.statN}>{n}</span>
                  <span style={S.statL}>{l}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        {/* right — avatar */}
        <Reveal delay={0.1} from="right">
          <AvatarOrb src={ali}/>
        </Reveal>
        {/* scroll indicator */}
        <div style={{ position:"absolute",bottom:"2rem",left:"50%",transform:"translateX(-50%)",
          display:"flex",flexDirection:"column",alignItems:"center",gap:6,
          color:"#1e3a5f",fontSize:11,letterSpacing:"0.12em",textTransform:"uppercase",zIndex:2 }}>
          <span style={{ fontSize:18, animation:"scrollBounce 2s ease-in-out infinite" }}>↓</span>
          Scroll
        </div>
      </section>

      {/* ── ABOUT */}
      <section id="about" className="sec" style={S.sec}>
        <Reveal><SectionHead tag="// about_me" title="The Story So Far" /></Reveal>
        <div className="about-grid" style={S.aboutGrid}>
          <Reveal from="left">
            <div style={S.glassCard}>
              <p style={S.body}>
                I'm a <span style={{color:"#93c5fd",fontWeight:600}}>detail-obsessed Frontend Developer</span> who believes that great software is equal parts engineering discipline and design intuition. Based in Cairo, I've spent the last year building production-ready web applications for clients in Saudi Arabia, the USA, and Kuwait — translating complex business needs into elegant, performant interfaces.
              </p>
              <p style={S.body}>
                My toolkit revolves around <span style={{color:"#93c5fd",fontWeight:600}}>React.js</span> — hooks, context, routing, and the full modern ecosystem. I integrate AI productivity tools like Cursor and GitHub Copilot to ship faster without compromising quality. Whether it's a startup's first landing page or an enterprise portal, I bring the same level of craft and commitment.
              </p>
              <p style={S.body}>
                I'm currently pursuing freelance and full-time remote opportunities where I can contribute meaningfully to a product people care about. If you're building something worth using, <span style={{color:"#93c5fd",fontWeight:600}}>let's talk</span>.
              </p>
              <div style={{marginTop:"2rem",display:"flex",flexDirection:"column",gap:"0.75rem"}}>
                {[["📍","Cairo, Egypt"],["📧","alimostafa.xd1278@gmail.com"],["📞","+20 106 360 0983"]].map(([ic,tx])=>(
                  <div key={tx} style={{display:"flex",alignItems:"center",gap:"0.75rem",color:"#64748b",fontSize:14}}>
                    <span style={{fontSize:16}}>{ic}</span><span>{tx}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <div className="strength-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"1rem"}}>
            {[
              {icon:"🚀",title:"Fast Learner",text:"Picks up new frameworks, tools, and paradigms at pace. Shipped Next.js and TypeScript projects within days of first exposure."},
              {icon:"⟨/⟩",title:"Clean Code",text:"SOLID principles, readable component architecture, and semantic markup are non-negotiable. Future maintainers will thank you."},
              {icon:"🧩",title:"Problem Solver",text:"Breaks down complex UI challenges into composable solutions. Finds the elegant path through even the gnarliest requirements."},
              {icon:"🌍",title:"Global Mindset",text:"Delivered projects for Saudi, US, and Kuwaiti clients — understands the cultural nuance of designing for diverse audiences."},
            ].map((s,i)=>(
              <Reveal key={s.title} delay={i*0.08}>
                <div className="strength-card" style={S.strengthCard}>
                  <span style={{fontSize:26,display:"block",marginBottom:"0.6rem"}}>{s.icon}</span>
                  <h4 style={{color:"#fff",fontWeight:700,fontSize:14,marginBottom:"0.5rem"}}>{s.title}</h4>
                  <p style={{color:"#64748b",fontSize:12,lineHeight:1.7}}>{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── SKILLS */}
      <section id="skills" className="sec-dark" style={{...S.sec,...S.secDark}}>
        <Reveal><SectionHead tag="// tech_stack" title="Arsenal of Tools" /></Reveal>
        <div className="skills-grid" style={S.skillsGrid}>
          {SKILLS.map((sk,i)=>(
            <Reveal key={sk.label} delay={i*0.07}>
              <div className="skill-card" style={S.skillCard}>
                <div style={S.skillIconBox}><span style={{color:colors.blue,fontSize:20}}>{sk.icon}</span></div>
                <h3 style={{color:"#fff",fontWeight:700,fontSize:14,marginBottom:"1.15rem",letterSpacing:"0.03em",textAlign:"center"}}>{sk.label}</h3>
                <div style={S.skillTags}>
                  {sk.items.map(it=><span key={it} style={S.skillTag}>{it}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PROJECTS */}
      <section id="projects" className="sec" style={S.sec}>
        <Reveal><SectionHead tag="// selected_work" title="What I've Built" /></Reveal>
        <div style={S.projGrid}>
          {PROJECTS.map((p,i)=>(
            <Reveal key={p.id} delay={i*0.06}>
              <ProjectCard p={p}/>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div style={{textAlign:"center",marginTop:"3rem"}}>
            <a href="https://github.com/Alim20-coder" target="_blank" rel="noopener noreferrer"
               style={{...S.btnPri, padding:"1rem 2.5rem", fontSize:15}}>
              🐙 &nbsp;More Projects on GitHub
            </a>
          </div>
        </Reveal>
      </section>

      {/* ── EXPERIENCE */}
      <section id="experience" className="sec-dark" style={{...S.sec,...S.secDark}}>
        <Reveal><SectionHead tag="// experience" title="My Journey" /></Reveal>
        <div style={S.timeline}>
          <div style={S.tLine}/>
          {[
            {
              title:"Junior Frontend Developer",
              sub:"Remote / Freelance",
              date:"March 2026 – Present",
              icon:"💼",
              points:[
                "Partnered with international clients across KSA, USA, and Kuwait — translating vague product visions into pixel-perfect, high-converting web applications.",
                "Architected complex forms and validation flows using React Hook Form + Formik, reducing user drop-off rates significantly.",
                "Enforced WCAG 2.1 accessibility (A11y) standards and Core Web Vitals optimisation across every deployed site — because performance IS a feature.",
              ]
            },
            {
              title:"Bachelor of Computer Science",
              sub:"Thebes Higher Institute, Maadi · Cairo",
              date:"Graduation: 2026",
              icon:"🎓",
              points:[
                "Information Systems major with a focus on modern web technologies and software engineering.",
                "Capstone: built a full-stack E-Commerce Platform using React.js, Zustand, and REST APIs — graded distinction.",
              ]
            }
          ].map((item,i)=>(
            <Reveal key={item.title} delay={i*0.15}>
              <div style={S.tItem}>
                <div style={S.tDot}><span style={{fontSize:14}}>{item.icon}</span></div>
                <div style={S.tCard}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"0.5rem",marginBottom:"1rem"}}>
                    <div>
                      <h3 style={{color:"#fff",fontWeight:700,fontSize:17,marginBottom:4}}>{item.title}</h3>
                      <p style={{color:colors.blue,fontSize:13}}>{item.sub}</p>
                    </div>
                    <span style={{...S.tag,fontSize:12,padding:"0.35rem 0.85rem"}}>{item.date}</span>
                  </div>
                  <ul style={{paddingLeft:18}}>
                    {item.points.map(pt=><li key={pt} style={{color:"#64748b",fontSize:13.5,lineHeight:1.85,marginBottom:"0.5rem"}}>{pt}</li>)}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CONTACT */}
      <section id="contact" className="sec" style={S.sec}>
        <Reveal><SectionHead tag="// get_in_touch" title="Let's Build Something Great" /></Reveal>
        <div style={S.contactGrid}>
          <Reveal from="left">
            <div className="glass-card" style={S.glassCard}>
              <h3 style={{color:"#fff",fontFamily:"'Clash Display',sans-serif",fontSize:22,fontWeight:700,marginBottom:"1rem"}}>
                Ready to turn your idea into reality?
              </h3>
              <p style={{...S.body, marginBottom:"2rem"}}>
                Whether you need a complete web application from scratch, a performance-optimised rebuild, or a specialist React.js developer to join your team — I'm available and I'd love to hear about your project. Let's make something remarkable.
              </p>
              <div style={{display:"flex",flexDirection:"column",gap:"0.75rem"}}>
                {[
                  {icon:"📧",label:"Email",val:"alimostafa.xd1278@gmail.com",href:"mailto:alimostafa.xd1278@gmail.com"},
                  {icon:"📞",label:"Phone",val:"+20 106 360 0983",href:"tel:+201063600983"},
                  {icon:"🐙",label:"GitHub",val:"github.com/Alim20-coder",href:"https://github.com/Alim20-coder"},
                  {icon:"💼",label:"LinkedIn",val:"ali-mostafa-818108330",href:"https://linkedin.com/in/ali-mostafa-818108330"},
                ].map(({icon,label,val,href})=>(
                  <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="c-link" style={S.cLink}>
                    <span style={{fontSize:20,minWidth:28,textAlign:"center"}}>{icon}</span>
                    <div style={{flex:1}}>
                      <div style={{color:"#475569",fontSize:11,letterSpacing:"0.1em",textTransform:"uppercase",fontWeight:600}}>{label}</div>
                      <div style={{color:"#e2e8f0",fontSize:13,marginTop:2}}>{val}</div>
                    </div>
                    <span style={{color:colors.blue,fontSize:18}}>→</span>
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal from="right">
            <div style={{display:"flex",flexDirection:"column",gap:"1.25rem"}}>
              <div className="glass-card" style={S.glassCard}>
                <h3 style={{color:"#fff",fontWeight:700,fontSize:15,marginBottom:"1.25rem"}}>Languages</h3>
                {[{l:"Arabic",lv:"Native",p:100},{l:"English",lv:"Professional Working",p:85}].map(({l,lv,p})=>(
                  <div key={l} style={{marginBottom:18}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                      <span style={{color:"#e2e8f0",fontWeight:600,fontSize:13}}>{l}</span>
                      <span style={{color:"#475569",fontSize:12}}>{lv}</span>
                    </div>
                    <div style={{height:5,background:"rgba(255,255,255,0.06)",borderRadius:100,overflow:"hidden"}}>
                      <div style={{height:"100%",width:`${p}%`,background:`linear-gradient(90deg,${colors.blue},#06b6d4)`,borderRadius:100}}/>
                    </div>
                  </div>
                ))}
              </div>
              <div style={S.glassCard}>
                <h3 style={{color:"#fff",fontWeight:700,fontSize:15,marginBottom:"1.25rem"}}>Currently Learning</h3>
                <div style={{display:"flex",flexWrap:"wrap",gap:"0.5rem"}}>
                  {["Next.js","TypeScript","Framer Motion","GraphQL","Three.js"].map(t=>(
                    <span key={t} style={{...S.tag,padding:"0.4rem 0.8rem"}}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{...S.glassCard, background:"linear-gradient(135deg,rgba(59,130,246,0.12),rgba(99,102,241,0.08))", border:"1px solid rgba(59,130,246,0.3)"}}>
                <div style={{fontSize:28,marginBottom:"0.75rem"}}>⚡</div>
                <h4 style={{color:"#93c5fd",fontWeight:700,fontSize:15,marginBottom:"0.5rem"}}>Available for Remote Work</h4>
                <p style={{color:"#64748b",fontSize:13,lineHeight:1.7}}>Open to freelance contracts, part-time, and full-time remote roles. Fast response guaranteed.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FOOTER */}
      <footer className="footer" style={S.footer}>
        <div style={{color:"#3b82f6",fontFamily:"'Clash Display',sans-serif",fontSize:18,fontWeight:700,letterSpacing:"-0.02em"}}>
          Ali<span style={{color:"#fff"}}> Mostafa</span>
        </div>
        <p style={{color:"#334155",fontSize:13}}>© 2026 · Crafted with React.js &amp; obsessive attention to detail.</p>
        <div style={{display:"flex",gap:"1rem"}}>
          {[
            {label:"GitHub",href:"https://github.com/Alim20-coder"},
            {label:"LinkedIn",href:"https://linkedin.com/in/ali-mostafa-818108330"},
          ].map(({label,href})=>(
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
               style={{color:"#475569",fontSize:13,textDecoration:"none",transition:"color .2s"}}
               onMouseEnter={e=>e.target.style.color="#3b82f6"}
               onMouseLeave={e=>e.target.style.color="#475569"}>
              {label}
            </a>
          ))}
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap');
        @import url('https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap');
        *{margin:0;padding:0;box-sizing:border-box;}
        html{scroll-behavior:smooth;scroll-padding-top:80px;}
        body{background:#010208;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:#010208;}
        ::-webkit-scrollbar-thumb{background:linear-gradient(#3b82f6,#6366f1);border-radius:2px;}
        @keyframes spinCW{to{transform:rotate(360deg);}}
        @keyframes spinCCW{to{transform:rotate(-360deg);}}
        @keyframes pulse{0%,100%{opacity:1;transform:scale(1);}50%{opacity:0.5;transform:scale(0.85);}}
        @keyframes blink{0%,100%{opacity:1;}50%{opacity:0;}}
        @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-14px);}}
        @keyframes nebulaFloat{0%,100%{transform:translate(0,0) scale(1);opacity:0.35;}50%{transform:translate(30px,-20px) scale(1.08);opacity:0.55;}}
        @keyframes drift{0%{transform:translate(0,0);opacity:0.6;}50%{opacity:1;}100%{transform:translate(var(--dx),var(--dy));opacity:0;}}
        @keyframes scrollBounce{0%,100%{transform:translateY(0);opacity:0.7;}50%{transform:translateY(8px);opacity:0.3;}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-12px);}to{opacity:1;transform:translateY(0);}}
        .skill-card:hover{background:rgba(59,130,246,0.06)!important;border-color:rgba(59,130,246,0.3)!important;transform:translateY(-5px);box-shadow:0 12px 40px rgba(59,130,246,0.1);}
        .strength-card:hover{border-color:rgba(59,130,246,0.25)!important;background:rgba(59,130,246,0.03)!important;transform:translateY(-3px);}
        .glass-card:hover{border-color:rgba(59,130,246,0.2)!important;box-shadow:0 8px 32px rgba(59,130,246,0.07);}
        .c-link:hover{background:rgba(59,130,246,0.06)!important;border-color:rgba(59,130,246,0.3)!important;transform:translateX(4px);}
        .btn-pri:hover,.btn-sec:hover{transform:translateY(-2px);}
        .mob-menu{animation:slideDown 0.25s ease;}
        /* ── TABLET 900px ── */
        @media(max-width:900px){
          .nav-links{display:none!important;}
          .nav-cta-desk{display:none!important;}
          .hamburger{display:flex!important;}
          nav{padding:0.9rem 1.5rem!important;}
        }

        /* ── MOBILE 768px ── */
        @media(max-width:768px){
          /* Hero: stack vertically, centered */
          #home{
            flex-direction:column!important;
            padding:5.5rem 1.25rem 3rem!important;
            text-align:center!important;
            align-items:center!important;
            justify-content:center!important;
            gap:2rem!important;
          }
          /* Hero left full width */
          #home > div:first-of-type{ flex:1 1 100%!important; width:100%!important; }
          /* Hero name smaller */
          #home h1{ font-size:clamp(2.6rem,11vw,3.8rem)!important; }
          /* Badge centered */
          #home > div:first-of-type > div:first-child > div > div:first-child{
            margin-left:auto!important; margin-right:auto!important;
          }
          /* Buttons centered */
          #home [style*="display:\"flex\""][style*="gap:\"1rem\""]{ justify-content:center!important; }
          /* Stats centered */
          #home [style*="display:\"flex\""][style*="gap:\"2.5rem\""]{ justify-content:center!important; }
          /* Avatar smaller */
          #home > div:last-of-type > div[style*="position:\"relative\""]{
            width:200px!important; height:200px!important;
          }

          /* All sections: reduce horizontal padding */
          section{ padding-left:1.25rem!important; padding-right:1.25rem!important; }
          [style*="padding:\"7rem 4rem\""]{padding:4.5rem 1.25rem!important;}
          [style*="padding:\"7rem 4rem\";max"]{padding:4.5rem 1.25rem!important;}

          /* About: 1 column */
          [style*="gridTemplateColumns:\"1fr 1fr\""][style*="alignItems:\"start\""][style*="gap:\"3rem\""],
          .about-grid{ grid-template-columns:1fr!important; gap:1.5rem!important; }

          /* Strength cards: 1 column */
          [style*="gridTemplateColumns:\"1fr 1fr\""][style*="gap:\"1rem\""]{ grid-template-columns:1fr!important; }

          /* Skills: remove side padding */
          [style*="padding:\"0 4rem\""]{ padding:0!important; }
          [style*="minmax(200px,1fr)"]{ grid-template-columns:1fr 1fr!important; }

          /* Projects: 1 column */
          [style*="minmax(320px,1fr)"]{ grid-template-columns:1fr!important; }

          /* Contact: 1 column */
          [style*="gridTemplateColumns:\"1.15fr 1fr\""]{ grid-template-columns:1fr!important; }

          /* Timeline: less indent */
          [style*="paddingLeft:48"]{ padding-left:2.5rem!important; }
          [style*="left:-42"]{ left:-36px!important; }

          /* Footer: column centered */
          footer{ flex-direction:column!important; text-align:center!important;
            padding:2rem 1.25rem!important; align-items:center!important; }
        }

        /* ── SMALL MOBILE 480px ── */
        @media(max-width:480px){
          #home{ padding:4.5rem 1rem 2.5rem!important; }
          #home h1{ font-size:clamp(2rem,13vw,3rem)!important; }
          [style*="minmax(200px,1fr)"]{ grid-template-columns:1fr!important; }
          [style*="minmax(320px,1fr)"]{ grid-template-columns:1fr!important; }
          [style*="padding:\"2.25rem\""]{ padding:1.25rem!important; }
          [style*="padding:\"2rem\""]{ padding:1.25rem!important; }
          [style*="gap:\"2.5rem\""]{ gap:1.25rem!important; }
          [style*="fontSize:32"]{ font-size:26px!important; }
        }
      `}</style>
    </div>
  );
}

/* ── PROJECT CARD */
function ProjectCard({p}) {
  const [hov,setHov] = useState(false);
  return (
    <div
      onMouseEnter={()=>setHov(true)}
      onMouseLeave={()=>setHov(false)}
      style={{
        background: hov?"rgba(59,130,246,0.06)":"rgba(255,255,255,0.02)",
        border:`1px solid ${hov?"rgba(59,130,246,0.4)":"rgba(255,255,255,0.06)"}`,
        borderRadius:20,padding:"2rem",display:"flex",flexDirection:"column",gap:"0.85rem",
        transition:"all 0.35s cubic-bezier(.22,1,.36,1)",
        transform: hov?"translateY(-6px)":"translateY(0)",
        cursor:"default"
      }}
    >
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span style={{fontSize:34}}>{p.icon}</span>
        <span style={{background:"rgba(59,130,246,0.12)",color:"#3b82f6",fontSize:10,fontWeight:700,
          padding:"0.3rem 0.75rem",borderRadius:100,border:"1px solid rgba(59,130,246,0.3)",letterSpacing:"0.08em",
          textTransform:"uppercase"}}>{p.badge}</span>
      </div>
      <h3 style={{color:"#fff",fontFamily:"'Clash Display',sans-serif",fontWeight:700,fontSize:19,letterSpacing:"-0.02em"}}>{p.title}</h3>
      <p style={{color:"#64748b",fontSize:13.5,lineHeight:1.8,flex:1}}>{p.desc}</p>
      <div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem"}}>
        {p.stack.map(t=><span key={t} style={{background:"rgba(255,255,255,0.04)",color:"#94a3b8",
          padding:"0.2rem 0.6rem",borderRadius:6,fontSize:11,border:"1px solid rgba(255,255,255,0.06)"}}>{t}</span>)}
      </div>
      <a href={p.link} style={{display:"flex",alignItems:"center",gap:8,color:"#3b82f6",
        textDecoration:"none",fontSize:13.5,fontWeight:600,marginTop:"0.25rem"}}>
        <span>View Project</span>
        <span style={{transition:"transform 0.2s",transform:hov?"translateX(4px)":"translateX(0)"}}>→</span>
      </a>
    </div>
  );
}

/* ── SECTION HEADER */
function SectionHead({tag,title}) {
  return (
    <div style={{marginBottom:"3.5rem"}}>
      <span style={{color:"#3b82f6",fontSize:12,fontWeight:600,letterSpacing:"0.15em",display:"block",
        marginBottom:"0.75rem",fontFamily:"'Plus Jakarta Sans',monospace"}}>{tag}</span>
      <h2 style={{fontFamily:"'Clash Display',sans-serif",fontSize:"clamp(2rem,4vw,3rem)",
        fontWeight:700,color:"#fff",letterSpacing:"-0.03em",lineHeight:1.1}}>{title}</h2>
    </div>
  );
}

/* ─── COLORS & STYLES ──────────────────────────────────────── */
const colors = { blue:"#3b82f6" };
const BG = "#010208";

const S = {
  root:{ minHeight:"100vh", background:BG, color:"#e2e8f0", fontFamily:"'Plus Jakarta Sans',sans-serif", position:"relative", overflowX:"hidden", cursor:"default" },

  nav:{ position:"sticky",top:0,zIndex:100,display:"flex",alignItems:"center",
    justifyContent:"space-between",padding:"1.1rem 4rem",
    background:"rgba(2,6,15,0.88)",backdropFilter:"blur(24px)",
    borderBottom:"1px solid rgba(255,255,255,0.05)" },
  logo:{ fontFamily:"'Clash Display',sans-serif",fontSize:20,fontWeight:700,letterSpacing:"-0.03em",color:"#3b82f6" },
  navLinks:{ display:"flex",gap:"2.25rem" },
  navLink:{ color:"#475569",textDecoration:"none",fontSize:14,fontWeight:500,
    transition:"color 0.2s",letterSpacing:"0.02em" },
  navActive:{ color:"#3b82f6" },
  navCta:{ background:"#3b82f6",color:"#fff",textDecoration:"none",padding:"0.55rem 1.4rem",
    borderRadius:8,fontSize:13,fontWeight:600,transition:"opacity 0.2s" },
  hamburger:{ display:"none",background:"none",border:"none",cursor:"pointer",
    flexDirection:"column",gap:5,padding:4 },
  bar:{ width:22,height:2,background:"#fff",borderRadius:2,transition:"all 0.3s" },
  mob:{ position:"fixed",top:62,left:0,right:0,background:"rgba(2,6,15,0.97)",
    backdropFilter:"blur(20px)",zIndex:99,display:"flex",flexDirection:"column",
    padding:"1rem 2rem",borderBottom:"1px solid rgba(255,255,255,0.06)" },
  mobLink:{ color:"#64748b",textDecoration:"none",padding:"0.85rem 0",fontSize:15,
    borderBottom:"1px solid rgba(255,255,255,0.04)" },

  hero:{ minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"space-between",
    padding:"7rem 4rem 5rem",maxWidth:1280,margin:"0 auto",gap:"4rem",position:"relative",zIndex:1,
    flexWrap:"wrap" },
  heroLeft:{ flex:"1 1 500px" },
  heroBadge:{ display:"inline-flex",alignItems:"center",background:"rgba(34,197,94,0.08)",
    border:"1px solid rgba(34,197,94,0.2)",color:"#4ade80",padding:"0.45rem 1.1rem",
    borderRadius:100,fontSize:12,marginBottom:"1.75rem",fontWeight:600,letterSpacing:"0.04em" },
  heroName:{ fontFamily:"'Clash Display',sans-serif",fontSize:"clamp(3.2rem,7vw,5.8rem)",
    fontWeight:700,lineHeight:1.0,marginBottom:"1.1rem",color:"#fff",letterSpacing:"-0.04em" },
  heroRole:{ fontSize:"clamp(1rem,2.5vw,1.35rem)",fontWeight:500,marginBottom:"1.75rem",
    minHeight:"2rem",letterSpacing:"0.02em",color:"rgba(255,255,255,0.6)" },
  heroDesc:{ color:"#64748b",fontSize:15.5,lineHeight:1.85,maxWidth:580,marginBottom:"2.5rem" },
  heroBtns:{ display:"flex",gap:"1rem",flexWrap:"wrap",marginBottom:"3rem" },
  btnPri:{ background:"linear-gradient(135deg,#3b82f6,#6366f1)",color:"#fff",textDecoration:"none",padding:"0.9rem 2rem",
    borderRadius:10,fontWeight:700,fontSize:14,transition:"all 0.25s",display:"inline-block",
    letterSpacing:"0.02em",boxShadow:"0 4px 20px rgba(59,130,246,0.35)" },
  btnSec:{ background:"transparent",color:"#3b82f6",textDecoration:"none",padding:"0.9rem 2rem",
    borderRadius:10,fontWeight:700,fontSize:14,border:"1.5px solid rgba(59,130,246,0.4)",
    transition:"all 0.25s",display:"inline-block",letterSpacing:"0.02em" },
  stats:{ display:"flex",gap:"2.5rem",flexWrap:"wrap" },
  stat:{ display:"flex",flexDirection:"column" },
  statN:{ fontFamily:"'Clash Display',sans-serif",fontSize:32,fontWeight:700,color:"#3b82f6",lineHeight:1,letterSpacing:"-0.03em" },
  statL:{ fontSize:11,color:"#334155",letterSpacing:"0.1em",textTransform:"uppercase",marginTop:4 },

  sec:{ padding:"7rem 4rem",maxWidth:1280,margin:"0 auto",position:"relative",zIndex:1 },
  secDark:{ background:"rgba(255,255,255,0.01)",borderRadius:0,maxWidth:"100%",padding:"7rem 4rem",
    borderTop:"1px solid rgba(255,255,255,0.04)",borderBottom:"1px solid rgba(255,255,255,0.04)" },

  glassCard:{ background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",
    borderRadius:20,padding:"2.25rem",height:"100%",
    transition:"border-color 0.3s,transform 0.3s,box-shadow 0.3s" },
  body:{ color:"#64748b",fontSize:15,lineHeight:1.9,marginBottom:"1.25rem" },
  aboutGrid:{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3rem",alignItems:"start" },
  strengthCard:{ background:"rgba(255,255,255,0.015)",border:"1px solid rgba(255,255,255,0.05)",
    borderRadius:16,padding:"1.5rem",transition:"all 0.3s",height:"100%" },

  skillsGrid:{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:"1.25rem",maxWidth:1280,margin:"0 auto",padding:"0 4rem" },
  skillCard:{ background:"rgba(255,255,255,0.015)",border:"1px solid rgba(255,255,255,0.05)",
    borderRadius:18,padding:"1.75rem",transition:"all 0.35s cubic-bezier(.22,1,.36,1)",textAlign:"center" },
  skillIconBox:{ width:44,height:44,background:"rgba(59,130,246,0.1)",borderRadius:12,
    display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 1.1rem" },
  skillTags:{ display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:"0.55rem" },
  skillTag:{ background:"rgba(59,130,246,0.08)",color:"#60a5fa",padding:"0.45rem 0.55rem",
    borderRadius:8,fontSize:11,fontWeight:600,border:"1px solid rgba(59,130,246,0.2)",
    minHeight:34,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center",lineHeight:1.25 },
  tag:{ background:"rgba(59,130,246,0.08)",color:"#60a5fa",padding:"0.25rem 0.65rem",
    borderRadius:6,fontSize:11,fontWeight:500,border:"1px solid rgba(59,130,246,0.2)" },

  projGrid:{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(320px,1fr))",gap:"1.5rem" },

  timeline:{ position:"relative",paddingLeft:48,maxWidth:860 },
  tLine:{ position:"absolute",left:13,top:0,bottom:0,width:2,background:"linear-gradient(to bottom,#3b82f6,transparent)" },
  tItem:{ position:"relative",marginBottom:"3.5rem" },
  tDot:{ position:"absolute",left:-42,top:16,width:30,height:30,borderRadius:"50%",
    background:"rgba(59,130,246,0.15)",border:"2px solid #3b82f6",display:"flex",
    alignItems:"center",justifyContent:"center",boxShadow:"0 0 16px rgba(59,130,246,0.3)" },
  tCard:{ background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.06)",borderRadius:18,padding:"2rem" },

  contactGrid:{ display:"grid",gridTemplateColumns:"1.15fr 1fr",gap:"2.5rem",alignItems:"start" },
  cLink:{ display:"flex",alignItems:"center",gap:"1rem",padding:"1.1rem 1.25rem",
    background:"rgba(255,255,255,0.02)",border:"1px solid rgba(255,255,255,0.05)",
    borderRadius:14,textDecoration:"none",transition:"all 0.25s" },

  footer:{ borderTop:"1px solid rgba(255,255,255,0.05)",padding:"2.5rem 4rem",
    display:"flex",justifyContent:"space-between",alignItems:"center",
    flexWrap:"wrap",gap:"1rem",maxWidth:1280,margin:"0 auto" },
};
