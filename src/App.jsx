import React, { useEffect, useRef, useState, useId } from 'react';
import './styles.css';
import companyLogo from '../main logo.png';
import digitalPreview from '../media/web-development/images/web-development-light-small.webp';
import digitalImage from '../media/web-development/images/web-development-light.jpg';
import businessPreview from '../media/pos-erp/images/pos-erp-light-small.webp';
import businessImage from '../media/pos-erp/images/pos-erp-light.jpg';
import networkPreview from '../media/network-infrastructure/images/network-infrastructure-light-small.webp';
import networkImage from '../media/network-infrastructure/images/network-infrastructure-light.jpg';
import networkVideo from '../media/network-infrastructure/videos/server-rack-loop.mp4';
import networkVideoPoster from '../media/network-infrastructure/videos/server-rack-loop-poster.jpg';
import workplacePreview from '../media/end-user-computing/images/end-user-computing-light-small.webp';
import workplaceImage from '../media/end-user-computing/images/end-user-computing-light.jpg';
import securityPreview from '../media/cctv-security/images/cctv-security-light-small.webp';
import securityImage from '../media/cctv-security/images/cctv-security-light.jpg';
import securityVideo from '../media/cctv-security/videos/security-radar-loop.mp4';
import securityVideoPoster from '../media/cctv-security/videos/security-radar-loop-poster.jpg';
import amcPreview from '../media/managed-it-services/images/managed-it-services-light-small.webp';
import amcImage from '../media/managed-it-services/images/managed-it-services-light.jpg';
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X, Check } from 'lucide-react';

const socialLinks = [
  { name:'Instagram', href:'https://www.instagram.com/' },
  { name:'Facebook', href:'https://www.facebook.com/' },
  { name:'LinkedIn', href:'https://www.linkedin.com/' },
  { name:'YouTube', href:'https://www.youtube.com/' },
  { name:'X', href:'https://x.com/' }
];

const services = [
  { slug:'digital', number:'01', title:'Digital', short:'Websites and cloud platforms built around the way your team works.', intro:'We plan, build and support digital experiences that make everyday work simpler and help your organisation serve people better.', items:[['Digital strategy','A practical roadmap for choosing the right tools and priorities.'],['Web and cloud solutions','Modern platforms built around the way your team works.'],['Digital transformation','A clear path from manual processes to connected services.'],['Ongoing improvement','Support and refinements as your needs change.']] },
  { slug:'business', number:'02', title:'Business', short:'POS, ERP and business systems that connect billing, stock and people.', intro:'Get the right systems, advice and support to keep your business focused, productive and ready to grow.', items:[['IT consulting','Clear recommendations tied to your goals and budget.'],['Business systems','Choose and connect tools for your team.'],['Process improvement','Reduce repetitive steps and make important work easier to manage.'],['Technology planning','Build a practical plan for upgrades, growth and continuity.']] },
  { slug:'networks', number:'03', title:'Networks', short:'LAN, Wi-Fi, servers and cabling designed for dependable use.', intro:'We help keep your people, devices and locations connected with networks designed for dependable day-to-day use.', items:[['Network design','Plan wired and wireless networks around your space and workload.'],['Installation and setup','Configure routers, switches, Wi-Fi and business connectivity.'],['Monitoring and support','Find and resolve connection issues before they disrupt work.'],['Network security','Protect access and devices with sensible security controls.']] },
  { slug:'workplace', number:'04', title:'Workplace', short:'Devices, Microsoft 365 and collaboration that keep teams moving.', intro:'Create a flexible, connected workplace with tools that help people collaborate, communicate and stay productive.', items:[['Microsoft 365','Set up email, files and productivity tools for your team.'],['Collaboration','Make meetings, messaging and shared work easier.'],['Device management','Keep workplace devices configured and supported.'],['Workplace support','Help staff get answers and get back to work.']] },
  { slug:'security', number:'05', title:'Security', short:'CCTV, access control and protection for people and information.', intro:'Build confidence with security practices that reduce risk and help your team respond to threats.', items:[['Security assessment','Understand key risks across devices, accounts and systems.'],['Identity protection','Improve sign-in safety and manage access.'],['Endpoint security','Protect computers and mobile devices used by your team.'],['Awareness and response','Help people spot threats and know what to do next.']] },
  { slug:'amc', number:'06', title:'AMC', short:'Annual maintenance and helpdesk support that keeps you dependable.', intro:'Our Annual Maintenance Contract gives your organisation a clear way to plan routine care and get help when technology needs attention.', items:[['Routine maintenance','Keep systems updated and check essential equipment.'],['Helpdesk support','Get assistance with day-to-day technical issues.'],['Preventive checks','Spot common problems before they become bigger disruptions.'],['Service reviews','Review support needs and plan the next steps together.']] }
];

const serviceMedia = {
  digital:{preview:digitalPreview,image:digitalImage},
  business:{preview:businessPreview,image:businessImage},
  networks:{preview:networkPreview,image:networkImage,video:networkVideo,poster:networkVideoPoster},
  workplace:{preview:workplacePreview,image:workplaceImage},
  security:{preview:securityPreview,image:securityImage,video:securityVideo,poster:securityVideoPoster},
  amc:{preview:amcPreview,image:amcImage}
};

const industryNames = ['Education','Retail & Wholesale','Hospitality & Tourism','Corporate & SMEs','Healthcare','Industrial & Commercial'];

const industries = [
  { title:'Retail & e-commerce', summary:'Bring customer-facing digital experiences, secure business systems, and reliable support together.', services:['digital','security','networks'] },
  { title:'Travel & hospitality', summary:'Support guest experiences and daily operations with connected digital tools and dependable networks.', services:['digital','networks','workplace'] },
  { title:'Education', summary:'Help teams and learners collaborate with reliable workplace tools, managed devices, and secure access.', services:['workplace','security','networks'] },
  { title:'Professional services', summary:'Keep people productive and information protected with connected business systems and practical IT support.', services:['business','workplace','security'] },
  { title:'Distribution & logistics', summary:'Connect teams, sites, and devices with dependable networks and ongoing technology care.', services:['networks','business','amc'] },
  { title:'Growing businesses', summary:'Build a technology foundation that can adapt as your operations and team evolve.', services:['business','digital','amc'] }
];

/* ---------- animated service scenes (pure SVG + CSS) ---------- */
function Scene({slug}){
  const k=useId().replace(/:/g,'');
  const v={viewBox:'0 0 200 140','aria-hidden':true};
  if(slug==='digital') return <svg {...v}><rect className="sv-st" x="30" y="25" width="140" height="90" rx="8"/><path className="sv-st" d="M30 42h140"/><circle className="sv-yf" cx="42" cy="33" r="2.5"/><circle className="sv-sf" cx="52" cy="33" r="2.5"/><g><rect className="sv-ln sv-yf" x="45" y="58" width="80" height="6" rx="3"/><rect className="sv-ln sv-sf" x="45" y="74" width="105" height="6" rx="3"/><rect className="sv-ln sv-sf" x="45" y="90" width="60" height="6" rx="3"/></g><rect className="sv-cur sv-yf" x="112" y="88" width="3" height="10"/></svg>;
  if(slug==='business') return <svg {...v}><path className="sv-st" d="M30 115h145M30 25v90"/>{[[45,75,40],[75,60,55],[105,85,30],[135,40,75]].map((b,i)=><rect key={i} className="sv-bar" style={{animationDelay:i*.15+'s'}} x={b[0]} y={b[1]} width="18" height={b[2]}/>)}<path className="sv-st sv-trend" d="M40 70L84 52 114 70 148 30 170 24"/></svg>;
  if(slug==='networks') return <svg {...v}><g className="sv-st">{[['a','M100 70L40 30'],['b','M100 70L160 30'],['c','M100 70L40 110'],['d','M100 70L160 110']].map(p=><path key={p[0]} id={k+p[0]} d={p[1]}/>)}</g><g className="sv-yf sv-out"><circle cx="40" cy="30" r="7"/><circle cx="160" cy="30" r="7"/><circle cx="40" cy="110" r="7"/><circle cx="160" cy="110" r="7"/></g><circle className="sv-core" cx="100" cy="70" r="11"/>{['a','b','c','d'].map((l,i)=><circle key={l} r="3.5" className="sv-pkt"><animateMotion dur={1.8+i*.2+'s'} repeatCount="indefinite"><mpath href={'#'+k+l}/></animateMotion></circle>)}</svg>;
  if(slug==='workplace') return <svg {...v}><rect className="sv-st" x="55" y="45" width="90" height="56" rx="5"/><path className="sv-st" d="M40 108h120"/><rect className="sv-yf" x="68" y="58" width="40" height="5" rx="2"/><rect className="sv-sf" x="68" y="70" width="64" height="5" rx="2"/><rect className="sv-sf" x="68" y="82" width="50" height="5" rx="2"/><rect className="sv-bub sv-yf" x="22" y="22" width="34" height="18" rx="9"/><rect className="sv-bub sv-sf" style={{animationDelay:'.7s'}} x="146" y="16" width="34" height="18" rx="9"/><rect className="sv-bub sv-yf" style={{animationDelay:'1.4s'}} x="150" y="110" width="30" height="16" rx="8"/></svg>;
  if(slug==='security') return <svg {...v}><circle className="sv-st" cx="100" cy="70" r="55"/><circle className="sv-st" cx="100" cy="70" r="36"/><circle className="sv-st" cx="100" cy="70" r="16"/><path className="sv-st" d="M45 70h110M100 15v110"/><g className="sv-sweep"><path d="M100 70L100 15A55 55 0 0 1 139 31Z" fill="#FFD500" opacity=".55"/><path className="sv-ys" d="M100 70V15"/></g><circle className="sv-yf sv-blip sv-out" cx="128" cy="48" r="4"/><circle className="sv-yf sv-blip sv-out" style={{animationDelay:'1.2s'}} cx="75" cy="95" r="4"/></svg>;
  return <svg {...v}><circle className="sv-ys sv-ring" cx="100" cy="70" r="50"/><circle className="sv-st" cx="100" cy="70" r="36"/><g className="sv-gear sv-sf"><rect x="97" y="18" width="6" height="10" rx="2"/><rect x="97" y="112" width="6" height="10" rx="2"/><rect x="48" y="67" width="10" height="6" rx="2"/><rect x="142" y="67" width="10" height="6" rx="2"/></g><path className="sv-ys sv-chk" d="M84 72l12 12 22-26"/></svg>;
}

/* ---------- full-width network animation for the dark home hero ---------- */
function Network(){
  const ref=useRef(null);
  useEffect(()=>{
    const c=ref.current;const x=c.getContext('2d');const d=Math.min(window.devicePixelRatio||1,2);
    let raf,W,H,N=[],pk=[];
    const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function size(){W=c.width=c.offsetWidth*d;H=c.height=c.offsetHeight*d;N=Array.from({length:Math.min(70,Math.floor(W/30))},()=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.6*d,vy:(Math.random()-.5)*.6*d}));}
    function tick(){
      x.clearRect(0,0,W,H);const L=170*d;
      N.forEach(n=>{n.x+=n.vx;n.y+=n.vy;if(n.x<0||n.x>W)n.vx*=-1;if(n.y<0||n.y>H)n.vy*=-1;});
      for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){
        const a=N[i],b=N[j],e=Math.hypot(a.x-b.x,a.y-b.y);
        if(e<L){x.strokeStyle='rgba(197,199,201,'+(.26*(1-e/L))+')';x.lineWidth=d;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke();if(Math.random()<.0009)pk.push({a,b,t:0});}
      }
      N.forEach(n=>{x.fillStyle='#C5C7C9';x.beginPath();x.arc(n.x,n.y,2.2*d,0,7);x.fill();});
      pk=pk.filter(p=>(p.t+=.02)<1);
      pk.forEach(p=>{x.fillStyle='#FFD500';x.shadowColor='#FFD500';x.shadowBlur=14*d;x.beginPath();x.arc(p.a.x+(p.b.x-p.a.x)*p.t,p.a.y+(p.b.y-p.a.y)*p.t,4*d,0,7);x.fill();x.shadowBlur=0;});
      if(!reduce)raf=requestAnimationFrame(tick);
    }
    size();tick();window.addEventListener('resize',size);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',size);};
  },[]);
  return <canvas ref={ref} className="c-net" aria-hidden="true"/>;
}

function ScrollTop(){
  const loc=useLocation();
  useEffect(()=>{
    if(loc.hash){requestAnimationFrame(()=>document.getElementById(loc.hash.slice(1))?.scrollIntoView({behavior:'smooth'}));return}
    window.scrollTo(0,0);
  },[loc.pathname,loc.hash]);
  return null;
}

function Header(){
  const [open,setOpen]=useState(false);
  const loc=useLocation();
  const close=()=>setOpen(false);
  return <header className={'site-header'+(loc.pathname==='/'?' on-dark':'')}>
    <Link to="/" className="brand" onClick={close} aria-label="Cilo Global home"><img src={companyLogo} alt="Cilo Global"/></Link>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    <nav className={open?'main-nav open':'main-nav'} aria-label="Main navigation">
      {services.map(s=><NavLink key={s.slug} to={'/services/'+s.slug} onClick={close}>{s.title}</NavLink>)}
      <NavLink to="/industries" onClick={close}>Industries</NavLink>
      <Link className="header-contact" to="/contact" onClick={close}>Contact</Link>
    </nav>
  </header>;
}

function SocialMark({name}){
  if(name==='Instagram') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.3" y="3.3" width="17.4" height="17.4" rx="5"/><circle cx="12" cy="12" r="4"/><circle className="social-dot" cx="17.6" cy="6.7" r="1"/></svg>;
  if(name==='Facebook') return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M13.7 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5H17V3.6c-.3 0-1.2-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.8v3.1h2.7v8h3.2Z"/></svg>;
  if(name==='LinkedIn') return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-fill" d="M5.2 8.8a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM3.7 10h3v10h-3zM9 10h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.7 2 3.7 4.6V20h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V20H9z"/></svg>;
  if(name==='YouTube') return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="4"/><path className="social-fill" d="m10 9 5 3-5 3z"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="social-stroke" d="M4 4 20 20M20 4 4 20"/></svg>;
}

function Footer(){
  return <footer className="site-footer">
    <div className="footer-row"><span className="footer-label">CAPABILITIES</span><div className="footer-row-links">{services.map(s=><Link key={s.slug} to={'/services/'+s.slug}>{s.title}</Link>)}</div></div>
    <div className="footer-row"><span className="footer-label">COMPANY</span><div className="footer-row-links"><Link to="/about">About us</Link><Link to="/">Home</Link><Link to="/industries">Industries</Link></div></div>
    <div className="footer-row"><span className="footer-label">RESOURCES</span><div className="footer-row-links"><Link to="/contact">Contact</Link></div></div>
    <div className="footer-bottom">
      <span>&copy; Copyright 2026 Cilo Global. All Rights Reserved.</span>
      <div className="social-links" aria-label="Social media links">{socialLinks.map(s=><a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}><SocialMark name={s.name}/></a>)}</div>
    </div>
  </footer>;
}

function ContactCTA(){
  const location=useLocation();
  if(location.pathname==='/contact') return null;
  return <section className="cta-band">
    <span className="kicker">ACCELERATE YOUR GROWTH GOALS</span>
    <h2>Ready to make<br/><em>your next move?</em></h2>
    <Link className="btn btn-dark" to="/contact#contact-form">Speak to our experts <ArrowUpRight size={18}/></Link>
  </section>;
}

function ServiceCard({service}){
  return <Link to={'/services/'+service.slug} className="tile">
    <div className="tile-scene"><Scene slug={service.slug}/></div>
    <div className="tile-body"><h3>{service.title}</h3><p>{service.short}</p><span className="tile-go"><ArrowUpRight size={18}/></span></div>
  </Link>;
}

function Home(){
  const ticker=[...industryNames,...industryNames,...industryNames,...industryNames];
  return <main>
    <section className="home-hero">
      <Network/>
      <div className="hero-copy">
        <h1>Helping business<br/>move <em>forward.</em></h1>
        <p>We bring digital, business and technology services together to help your team work smarter and grow with confidence.</p>
      </div>
      <div className="hero-bottom"><span>BUILT AROUND YOUR BUSINESS</span></div>
    </section>

    <div className="ticker" aria-hidden="true"><div className="ticker-track">{ticker.map((t,i)=><span key={i}>{t}<b>&#9679;</b></span>)}</div></div>

    <section className="section wrap home-content">
      <span className="kicker">WHAT WE DO</span>
      <h2>Everything connected.<br/><em>One clear direction.</em></h2>
      <div className="tile-grid">{services.map(s=><ServiceCard key={s.slug} service={s}/>)}</div>
    </section>

    <section className="section wrap home-content photo-section">
      <div className="split-head"><div><span className="kicker">HOW WE HELP</span><h2>Good technology.<br/><em>Better workdays.</em></h2></div><p>We focus on the foundations that help teams do their best work: tools that fit, systems that connect, and support that shows up.</p></div>
      <div className="photo-grid">
        {[['01 / MAKE WORK EASIER','A workplace built around your people.','workplace',workplaceImage],['02 / STAY CONNECTED','Reliable connections. Fewer interruptions.','networks',networkImage],['03 / PROTECT WHAT MATTERS','Security that helps you move confidently.','security',securityImage]].map(p=>
          <Link key={p[2]} to={'/services/'+p[2]} className="photo-card"><img src={p[3]} alt="" loading="lazy"/><div className="photo-cap"><span>{p[0]}</span><h3>{p[1]}</h3></div><span className="photo-go"><ArrowUpRight size={20}/></span></Link>)}
      </div>
    </section>

    <section className="approach wrap">
      <div><span className="kicker">A PARTNER IN YOUR CORNER</span><h2>Clear advice.<br/><em>Steady support.</em></h2></div>
      <div className="approach-copy"><p>Technology changes quickly. You deserve a partner who can explain the options, help you make a plan and stay alongside your team as things evolve.</p>
        <ul><li><Check size={17}/>Recommendations that fit your needs</li><li><Check size={17}/>Support from people who listen</li><li><Check size={17}/>A joined-up view of your technology</li></ul></div>
    </section>
  </main>;
}

function PageHero({eyebrow,title,description}){
  return <section className="page-hero wrap"><span className="kicker">{eyebrow}</span><h1>{title}</h1><p>{description}</p></section>;
}

function Services(){
  return <main><PageHero eyebrow="OUR CAPABILITIES" title={<>The right support<br/><em>for every next step.</em></>} description="Explore connected business and technology services, planned around your goals and supported by our team."/><section className="section wrap" style={{paddingTop:0}}><div className="tile-grid">{services.map(s=><ServiceCard key={s.slug} service={s}/>)}</div></section></main>;
}

function Industries(){
  return <main><PageHero eyebrow="INDUSTRIES" title={<>Technology shaped<br/><em>around your industry.</em></>} description="Every organisation works differently. We connect the digital tools, business systems, and support that fit the way your industry operates."/>
    <section className="section wrap" style={{paddingTop:0}}><div className="ind-grid">{industries.map((ind,i)=><article className="ind-card" key={ind.title}><span className="ind-num">0{i+1}</span><h2>{ind.title}</h2><p>{ind.summary}</p><div className="chips">{ind.services.map(s=><Link key={s} className="chip" to={'/services/'+s}>{services.find(x=>x.slug===s).title}</Link>)}</div></article>)}</div></section>
  </main>;
}

function ServicePage({service}){
  const media=serviceMedia[service.slug];
  return <main>
    <PageHero eyebrow="SERVICE" title={<>{service.title}<br/><em>that works for you.</em></>} description={service.intro}/>
    <section className="wrap svc-media">
      <div className="svc-anim"><Scene slug={service.slug}/></div>
      <div className="svc-photo">{media.video?<video autoPlay muted loop playsInline poster={media.poster} aria-hidden="true"><source src={media.video} type="video/mp4"/></video>:<img src={media.image} alt={service.title+' technology services'} loading="eager"/>}</div>
    </section>
    <section className="section wrap">
      <span className="kicker">HOW WE CAN HELP</span>
      <h2>Support that fits<br/><em>the way you work.</em></h2>
      <div className="rows">{service.items.map(it=><article className="row" key={it[0]}><div><h3>{it[0]}</h3><p>{it[1]}</p></div><ArrowUpRight size={22}/></article>)}</div>
    </section>
  </main>;
}

function About(){
  return <main><PageHero eyebrow="ABOUT CILO GLOBAL" title={<>Small details.<br/><em>Bigger possibilities.</em></>} description="We bring people, processes and technology together to help businesses work better."/>
    <section className="wrap about-story"><div><span className="kicker">WHAT WE BELIEVE</span><div className="about-mark">C<span>.</span></div></div><div><h2>Technology should feel <em>useful.</em></h2><p>Behind every good technology decision is a clear understanding of the people who will use it. We listen first, make the options easier to understand and build a plan that works in real life.</p><p>From connected systems to everyday support, we care about the details that help your team focus on what matters.</p></div></section>
    <section className="wrap section" style={{paddingTop:0}}><span className="kicker">HOW WE SHOW UP</span><div className="values">{[['Clarity','Make the complex easier to understand.'],['Collaboration','Work alongside your team, at every step.'],['Care','Take responsibility for the details and the follow-through.']].map((v,i)=><article className="value" key={v[0]}><span>0{i+1}</span><h3>{v[0]}</h3><p>{v[1]}</p></article>)}</div></section>
  </main>;
}

function Contact(){
  const [status,setStatus]=useState('idle');const [message,setMessage]=useState('');
  async function handleSubmit(event){
    event.preventDefault();setStatus('sending');setMessage('');
    const form=event.currentTarget;const formData=new FormData(form);
    const selectedServices=formData.getAll('service');
    const fields=Object.fromEntries(formData.entries());
    delete fields.service;delete fields.marketingConsent;
    try{
      const response=await fetch('https://formsubmit.co/ajax/ciloglobe@gmail.com',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify({...fields,services:selectedServices.length?selectedServices.join(', '):'Not selected',marketingConsent:formData.has('marketingConsent')?'Opted in':'Opted out',_subject:'New Cilo Global enquiry'})});
      const result=await response.json();if(!response.ok||result.success===false)throw new Error('Submission failed');
      setStatus('sent');setMessage('Thanks for reaching out. Your message was submitted, and we will be in touch.');form.reset();
    }catch{setStatus('error');setMessage('We could not send your message just now. Please try again in a little while.');}
  }
  return <main>
    <PageHero eyebrow="LET'S START A CONVERSATION" title={<>Let's talk about<br/><em>what's next.</em></>} description="Tell us a little about your goals and the services you need. We'll get back to you through the details you share in the form."/>
    <section className="wrap section" style={{paddingTop:0}}>
      <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
        <label>Your name<input name="name" required placeholder="How should we address you?"/></label>
        <label>Email address<input name="email" type="email" required placeholder="you@company.com"/></label>
        <fieldset><legend>Which services are you interested in?</legend><div className="check-grid">{services.map(s=><label className="check" key={s.slug}><input type="checkbox" name="service" value={s.title}/><span>{s.title}</span></label>)}</div></fieldset>
        <label>Tell us a little about your project<textarea name="message" rows="5" required placeholder="A few details about what you have in mind..."/></label>
        <label className="consent"><input type="checkbox" name="marketingConsent" value="yes"/><span>Please note that your email may be used for marketing purposes. You can choose to opt-out at any time.</span></label>
        <input name="_honey" type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" className="honeypot"/>
        <button className="btn btn-dark" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending...':'Send enquiry'} <ArrowUpRight size={17}/></button>
        {message&&<p className={'form-note '+(status==='error'?'form-error':'')} role="status" aria-live="polite">{message}</p>}
      </form>
    </section>
  </main>;
}

function NotFound(){return <main><PageHero eyebrow="PAGE NOT FOUND" title={<>This page has<br/><em>moved on.</em></>} description="That link did not lead to a page. Head back home and find what you need."/><div className="wrap" style={{paddingBottom:'12vh'}}><Link className="btn btn-dark" to="/">Back to home <ArrowUpRight size={17}/></Link></div></main>}

export default function App(){
  return <><ScrollTop/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/>{services.map(s=><Route key={s.slug} path={'/services/'+s.slug} element={<ServicePage service={s}/>}/>)}<Route path="/industries" element={<Industries/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes><ContactCTA/><Footer/></>;
}
