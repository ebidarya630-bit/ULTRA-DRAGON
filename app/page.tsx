import { ArrowDown, ArrowRight, Atom, ChevronRight, Cpu, Gamepad2, Globe2, Menu, Shield, Sparkles, Zap } from "lucide-react";

const highlights = [
  { icon: Gamepad2, title: "Gaming", text: "Original experiences, competitive play, and worlds built for the community." },
  { icon: Cpu, title: "Technology", text: "Practical innovation across AI, software, and emerging digital tools." },
  { icon: Globe2, title: "Community", text: "A place for creators, players, and curious minds to grow together." },
];

const pillars = ["Innovation without limits", "A stronger global community", "Technology with purpose"];

export default function Home() {
  return (
    <main>
      <div className="topline"><span className="pulse" /> INDEPENDENT. INNOVATIVE. UNSTOPPABLE.</div>
      <header className="nav wrap">
        <a className="brand" href="#"><span className="brand-mark">UD</span><span>ULTRA <b>DRAGON</b></span></a>
        <nav><a href="#about">About</a><a href="#universe">Our universe</a><a href="#vision">Vision</a></nav>
        <a className="nav-cta" href="mailto:contact@ultradragon.dev">Join the community <ArrowRight size={15}/></a>
        <button className="mobile-menu" aria-label="Menu"><Menu/></button>
      </header>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span/> THE NEXT ERA STARTS HERE</div>
          <h1>BEYOND<br/><span>LIMITS.</span></h1>
          <p className="tagline">Beyond Gaming. Beyond Technology.<br/>Beyond Limits.</p>
          <p className="intro">We are building a universe where gaming, technology, and community move forward together. Welcome to the next evolution.</p>
          <div className="actions"><a className="primary" href="#universe">Explore our universe <ArrowRight size={17}/></a><a className="secondary" href="#about">Discover ULTRA DRAGON <ChevronRight size={16}/></a></div>
          <div className="hero-meta"><span><i/> BUILT FOR WHAT'S NEXT</span><span>EST. FOR THE FUTURE</span></div>
        </div>
        <div className="dragon-stage" aria-label="Abstract neon dragon emblem">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="core"><div className="core-inner">UD</div></div>
          <div className="ring-label label-top">ULTRA DRAGON · INNOVATION</div>
          <div className="ring-label label-bottom">GAMING / TECHNOLOGY / COMMUNITY</div>
          <div className="spark spark-a"/><div className="spark spark-b"/><div className="spark spark-c"/>
          <div className="stage-caption"><span>01</span> THE DRAGON AWAKENS</div>
        </div>
        <a className="scroll" href="#universe"><ArrowDown size={14}/> SCROLL TO EXPLORE</a>
      </section>

      <section className="ticker"><div>GAMING <b>✳</b> TECHNOLOGY <b>✳</b> COMMUNITY <b>✳</b> INNOVATION <b>✳</b> GAMING <b>✳</b> TECHNOLOGY <b>✳</b> COMMUNITY <b>✳</b></div></section>

      <section className="section wrap" id="universe">
        <div className="section-head"><div><div className="eyebrow"><span/> WHAT DRIVES US</div><h2>ONE UNIVERSE.<br/><em>INFINITE</em> POSSIBILITIES.</h2></div><p>We connect ideas, people, and technology to create experiences that push beyond what exists today.</p></div>
        <div className="cards">{highlights.map(({icon: Icon,title,text},i)=><article className="feature" key={title}><div className="feature-top"><span>0{i+1} / 03</span><Icon size={24}/></div><h3>{title}</h3><p>{text}</p><a href="#about">Explore <ArrowRight size={14}/></a></article>)}</div>
      </section>

      <section className="about-band" id="about"><div className="wrap about-grid"><div><div className="eyebrow"><span/> THE MISSION</div><h2>WE DON'T FOLLOW<br/>THE <em>FUTURE.</em><br/>WE BUILD IT.</h2></div><div className="about-text"><p>ULTRA DRAGON is an independent digital platform at the intersection of gaming, technology, and creativity. Our mission is to make room for bold ideas and bring a global community together.</p>{pillars.map((p,i)=><div className="pillar" key={p}><span>0{i+1}</span>{p}<ArrowRight size={15}/></div>)}</div></div></section>

      <section className="section wrap vision" id="vision"><div className="vision-card"><div className="eyebrow"><span/> THE NEXT CHAPTER</div><Atom className="vision-icon" size={38}/><h2>THE FUTURE IS<br/><em>NOT A LIMIT.</em></h2><p>It is our starting point.</p><a className="primary" href="mailto:contact@ultradragon.dev">Connect with us <ArrowRight size={17}/></a><div className="vision-watermark">UD</div></div></section>

      <footer className="footer wrap"><a className="brand" href="#"><span className="brand-mark">UD</span><span>ULTRA <b>DRAGON</b></span></a><span>© {new Date().getFullYear()} ULTRA DRAGON. ALL RIGHTS RESERVED.</span><span>BEYOND LIMITS <Zap size={13}/></span></footer>
    </main>
  );
}