import React, { useEffect, useState } from 'react';
import companyLogo from '../main logo.png';
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowRight, Menu, X, Sparkles, Layers3, Code2, ShoppingBag, MonitorSmartphone, Check } from 'lucide-react';

const socialLinks = [
  { name:'Instagram', href:'https://www.instagram.com/' },
  { name:'Facebook', href:'https://www.facebook.com/' },
  { name:'LinkedIn', href:'https://www.linkedin.com/' },
  { name:'YouTube', href:'https://www.youtube.com/' },
  { name:'X', href:'https://x.com/' }
];

const services = [
  { slug:'digital', icon:MonitorSmartphone, number:'01', title:'Digital', short:'Digital tools and services that help your organisation move forward.', intro:'We plan, build and support digital experiences that make everyday work simpler and help your organisation serve people better.', items:[['Digital strategy','A practical roadmap for choosing the right tools and priorities.'],['Web and cloud solutions','Modern platforms built around the way your team works.'],['Digital transformation','A clear path from manual processes to connected services.'],['Ongoing improvement','Support and refinements as your needs change.']] },
  { slug:'business', icon:ShoppingBag, number:'02', title:'Business', short:'Technology and support shaped around your business goals.', intro:'Get the right systems, advice and support to keep your business focused, productive and ready to grow.', items:[['IT consulting','Clear recommendations tied to your goals and budget.'],['Business systems','Choose and connect tools for your team.'],['Process improvement','Reduce repetitive steps and make important work easier to manage.'],['Technology planning','Build a practical plan for upgrades, growth and continuity.']] },
  { slug:'networks', icon:Code2, number:'03', title:'Networks', short:'Reliable, secure connectivity across your office and sites.', intro:'We help keep your people, devices and locations connected with networks designed for dependable day-to-day use.', items:[['Network design','Plan wired and wireless networks around your space and workload.'],['Installation and setup','Configure routers, switches, Wi-Fi and business connectivity.'],['Monitoring and support','Find and resolve connection issues before they disrupt work.'],['Network security','Protect access and devices with sensible security controls.']] },
  { slug:'workplace', icon:Layers3, number:'04', title:'Workplace', short:'Modern workplace tools that help teams work together.', intro:'Create a flexible, connected workplace with tools that help people collaborate, communicate and stay productive.', items:[['Microsoft 365','Set up email, files and productivity tools for your team.'],['Collaboration','Make meetings, messaging and shared work easier.'],['Device management','Keep workplace devices configured and supported.'],['Workplace support','Help staff get answers and get back to work.']] },
  { slug:'security', icon:Check, number:'05', title:'Security', short:'Practical protection for your people, systems and information.', intro:'Build confidence with security practices that reduce risk and help your team respond to threats.', items:[['Security assessment','Understand key risks across devices, accounts and systems.'],['Identity protection','Improve sign-in safety and manage access.'],['Endpoint security','Protect computers and mobile devices used by your team.'],['Awareness and response','Help people spot threats and know what to do next.']] },
  { slug:'amc', icon:ArrowRight, number:'06', title:'AMC', short:'Ongoing maintenance and support to keep your technology dependable.', intro:'Our Annual Maintenance Contract gives your organisation a clear way to plan routine care and get help when technology needs attention.', items:[['Routine maintenance','Keep systems updated and check essential equipment.'],['Helpdesk support','Get assistance with day-to-day technical issues.'],['Preventive checks','Spot common problems before they become bigger disruptions.'],['Service reviews','Review support needs and plan the next steps together.']] }
];

const industries = [
  { title:'Retail & e-commerce', icon:ShoppingBag, summary:'Bring customer-facing digital experiences, secure business systems, and reliable support together.', services:['digital','security','networks'] },
  { title:'Travel & hospitality', icon:MonitorSmartphone, summary:'Support guest experiences and daily operations with connected digital tools and dependable networks.', services:['digital','networks','workplace'] },
  { title:'Education', icon:Layers3, summary:'Help teams and learners collaborate with reliable workplace tools, managed devices, and secure access.', services:['workplace','security','networks'] },
  { title:'Professional services', icon:Code2, summary:'Keep people productive and information protected with connected business systems and practical IT support.', services:['business','workplace','security'] },
  { title:'Distribution & logistics', icon:ArrowRight, summary:'Connect teams, sites, and devices with dependable networks and ongoing technology care.', services:['networks','business','amc'] },
  { title:'Growing businesses', icon:Sparkles, summary:'Build a technology foundation that can adapt as your operations and team evolve.', services:['business','digital','amc'] }
];

const projects = [
  {name:'Aziz Travels',type:'Travel · Website design & development',desc:'A welcoming digital home for discovering Sri Lanka.',tone:'project-sand',tag:'TRAVEL'},
  {name:'Veil & Vogue',type:'Retail · E-commerce experience',desc:'A refined shopping experience for a modern modest-fashion brand.',tone:'project-lilac',tag:'E-COMMERCE'},
  {name:'Cilo Global',type:'Brand · Digital experience',desc:'Our own evolving identity and digital home.',tone:'project-blue',tag:'IN-HOUSE'}
];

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
  const close=()=>setOpen(false);
  return <header className="site-header">
    <Link to="/" className="brand brand-nav" onClick={close} aria-label="Cilo Global home"><img src={companyLogo} alt="Cilo Global"/></Link>
    <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    <nav className={open?'main-nav open':'main-nav'} aria-label="Main navigation">
      {services.map(service=><NavLink key={service.slug} to={'/services/'+service.slug} onClick={close}>{service.title}</NavLink>)}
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
  return <footer className="site-footer compact-footer">
    <div className="footer-main">
      <div className="footer-row"><span className="footer-label">CAPABILITIES</span><div className="footer-row-links">{services.map(service=><Link key={service.slug} to={'/services/'+service.slug}>{service.title}</Link>)}</div></div>
      <div className="footer-row"><span className="footer-label">COMPANY</span><div className="footer-row-links"><Link to="/about">About us</Link><Link to="/">Home</Link></div></div>
      <div className="footer-row"><span className="footer-label">RESOURCES</span><div className="footer-row-links"><Link to="/contact">Contact</Link></div></div>
    </div>
    <div className="footer-simple-bottom">
      <span className="footer-copyright">&copy; Copyright 2026 Cilo Global. All Rights Reserved.</span>
      <div className="social-links" aria-label="Social media links">
        {socialLinks.map(social=><a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.name} title={social.name}><SocialMark name={social.name}/></a>)}
      </div>
    </div>
  </footer>;
}

function ContactCTA(){
  const location=useLocation();
  if(location.pathname==='/contact') return null;
  return <section className="contact-cta-band">
    <div className="contact-cta-orb" aria-hidden="true"></div>
    <div className="contact-cta-copy"><span className="eyebrow">ACCELERATE YOUR GROWTH GOALS</span><h2>Ready to make<br/><em>your next move?</em></h2><p>Tell us what you are working toward. Our team is ready to help you find the right next step.</p></div>
    <Link className="contact-cta-button" to="/contact#contact-form">Speak to our experts <span><ArrowUpRight size={19}/></span></Link>
  </section>;
}

function ServiceCard({service}){
  const Icon=service.icon;
  return <Link to={'/services/'+service.slug} className="capability-card">
    <div className="capability-card-top"><span className="capability-number">{service.number}</span><span className="capability-icon"><Icon size={22}/></span></div>
    <h3>{service.title}</h3><p>{service.short}</p><span className="card-link">Explore service <ArrowUpRight size={16}/></span>
  </Link>;
}

function Home(){
  return <main>
    <section className="home-hero">
      <div className="hero-grid"></div>
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-dot"></span>YOUR TECHNOLOGY PARTNER</div>
        <h1>Helping business<br/>move <em>forward.</em></h1>
        <p>We bring digital, business and technology services together to help your team work smarter and grow with confidence.</p>
        <div className="hero-actions"><Link className="button button-dark" to="/services">Explore our services <ArrowUpRight size={17}/></Link><Link className="text-link" to="/contact#contact-form">Contact <ArrowRight size={16}/></Link></div>
        <div className="hero-note"><span className="hero-note-dot"></span>One team. Connected services. Clear next steps.</div>
      </div>
      <div className="hero-visual" aria-label="Abstract illustration of connected technology services">
        <div className="visual-sun"></div><div className="visual-orbit orbit-a"></div><div className="visual-orbit orbit-b"></div>
        <div className="visual-card visual-card-main"><span className="visual-card-kicker">CILO GLOBAL / 01</span><div className="visual-brand">Ideas into<br/><em>impact.</em></div><div className="visual-card-line"></div><div className="visual-card-foot"><span>CONNECTED TECHNOLOGY</span><ArrowUpRight size={16}/></div></div>
        <div className="float-chip chip-digital"><MonitorSmartphone size={16}/> DIGITAL</div><div className="float-chip chip-secure"><Check size={15}/> SECURE BY DESIGN</div><div className="float-chip chip-network"><span className="chip-pulse"></span> NETWORKS ONLINE</div>
        <div className="visual-side-note">PEOPLE · PROCESS · TECHNOLOGY</div>
      </div>
      <div className="hero-bottom"><span>BUILT AROUND YOUR BUSINESS</span><span>SCROLL TO EXPLORE ↓</span></div>
    </section>

    <section className="intro-section content-width">
      <div className="section-kicker">A CONNECTED APPROACH</div>
      <div className="intro-grid"><h2>Technology that<br/>works <em>for you.</em></h2><div className="intro-text"><p className="intro-lead">The right technology should make work feel easier, help people stay connected and give your business room to grow.</p><p>We bring your essential services together with practical advice and ongoing support, shaped around the way your organisation works.</p><Link className="inline-link" to="/about">More about Cilo <ArrowUpRight size={16}/></Link></div></div>
    </section>

    <section className="capabilities-section">
      <div className="content-width">
        <div className="section-heading"><div><span className="section-kicker">WHAT WE DO</span><h2>Everything connected.<br/><em>One clear direction.</em></h2></div><Link className="inline-link" to="/services">View all services <ArrowUpRight size={16}/></Link></div>
        <div className="capability-grid">{services.map(service=><ServiceCard key={service.slug} service={service}/>)}</div>
      </div>
    </section>

    <section className="expertise-section content-width">
      <div className="expertise-heading"><div><span className="section-kicker">HOW WE HELP</span><h2>Good technology.<br/><em>Better workdays.</em></h2></div><p>We focus on the foundations that help teams do their best work: tools that fit, systems that connect, and support that shows up.</p></div>
      <div className="expertise-grid">
        <article className="expertise-card expertise-lime"><span className="expertise-index">01 / MAKE WORK EASIER</span><div className="expertise-art art-workplace"><div className="art-window"><span></span><span></span><span></span><div className="art-window-body"><i></i><i></i><i></i></div></div><div className="art-star">✳</div></div><h3>A workplace built<br/>around your people.</h3><Link to="/services/workplace" aria-label="Explore workplace services"><ArrowUpRight/></Link></article>
        <article className="expertise-card expertise-violet"><span className="expertise-index">02 / STAY CONNECTED</span><div className="expertise-art art-networks"><div className="network-node node-one"></div><div className="network-node node-two"></div><div className="network-node node-three"></div><div className="network-node node-four"></div><div className="network-lines"></div></div><h3>Reliable connections.<br/>Fewer interruptions.</h3><Link to="/services/networks" aria-label="Explore network services"><ArrowUpRight/></Link></article>
        <article className="expertise-card expertise-blue"><span className="expertise-index">03 / PROTECT WHAT MATTERS</span><div className="expertise-art art-security"><div className="shield-shape"><Check size={34}/></div><div className="shield-ring"></div></div><h3>Security that helps<br/>you move confidently.</h3><Link to="/services/security" aria-label="Explore security services"><ArrowUpRight/></Link></article>
      </div>
    </section>

    <section className="approach-section">
      <div className="approach-inner content-width"><div><span className="section-kicker">A PARTNER IN YOUR CORNER</span><h2>Clear advice.<br/><em>Steady support.</em></h2></div><div className="approach-copy"><p>Technology changes quickly. You deserve a partner who can explain the options, help you make a plan and stay alongside your team as things evolve.</p><div className="approach-points"><span><Check size={17}/>Recommendations that fit your needs</span><span><Check size={17}/>Support from people who listen</span><span><Check size={17}/>A joined-up view of your technology</span></div><Link className="button button-light" to="/about">How we work <ArrowUpRight size={17}/></Link></div></div>
    </section>
  </main>;
}

function PageHero({eyebrow,title,description,children}){
  return <section className="page-hero"><div className="content-width page-hero-inner"><span className="section-kicker">{eyebrow}</span><h1>{title}</h1><p>{description}</p>{children}</div></section>;
}

function Services(){
  return <main><PageHero eyebrow="OUR CAPABILITIES" title={<>The right support<br/><em>for every next step.</em></>} description="Explore connected business and technology services, planned around your goals and supported by our team."/><section className="page-content content-width"><div className="capability-grid">{services.map(service=><ServiceCard key={service.slug} service={service}/>)}</div></section></main>;
}

function Industries(){
  return <main><PageHero eyebrow="INDUSTRIES" title={<>Technology shaped<br/><em>around your industry.</em></>} description="Every organisation works differently. We connect the digital tools, business systems, and support that fit the way your industry operates."/>
    <section className="industry-content content-width"><div className="industry-grid">{industries.map((industry,index)=>{const Icon=industry.icon;return <article className="industry-card" key={industry.title}><div className="industry-card-top"><span className="industry-number">0{index+1}</span><span className="capability-icon"><Icon size={22}/></span></div><h2>{industry.title}</h2><p>{industry.summary}</p><div className="industry-service-links">{industry.services.map(slug=>{const service=services.find(item=>item.slug===slug);return service?<Link key={slug} to={'/services/'+slug}>{service.title}<ArrowUpRight size={13}/></Link>:null})}</div></article>})}</div></section>
  </main>;
}

function ServicePage(){
  const loc=useLocation();const service=services.find(item=>item.slug===loc.pathname.split('/').pop())||services[0];const Icon=service.icon;
  return <main><PageHero eyebrow={'SERVICE / '+service.number} title={<>{service.title}<br/><em>that works for you.</em></>} description={service.intro}><Link className="button button-dark" to="/contact#contact-form">Talk to our team <ArrowUpRight size={17}/></Link></PageHero>
    <section className="service-detail-section content-width"><div className="service-detail-heading"><span className="capability-icon capability-icon-large"><Icon size={27}/></span><div><span className="section-kicker">HOW WE CAN HELP</span><h2>Support that fits<br/><em>the way you work.</em></h2></div></div>
      <div className="service-detail-list">{service.items.map((item,index)=><article className="service-detail-row" key={item[0]}><span className="service-number">{String(index+1).padStart(2,'0')}</span><div><h3>{item[0]}</h3><p>{item[1]}</p></div><Check size={19}/></article>)}</div>
      <div className="related-services"><span className="section-kicker">CONNECTED SERVICES</span><div>{services.filter(item=>item.slug!==service.slug).slice(0,3).map(item=><Link key={item.slug} to={'/services/'+item.slug}>{item.title}<ArrowUpRight size={15}/></Link>)}</div></div>
    </section>
  </main>;
}

function ProjectCard({project,index}){
  return <article className="project-card"><div className={'project-visual '+project.tone}><span className="project-tag">{project.tag}</span><div className="project-shape">{index===0?'AZ':index===1?'V&V':'CILO'}</div><span className="project-index">0{index+1}</span></div><div className="project-meta"><div><span>{project.type}</span><h3>{project.name}</h3><p>{project.desc}</p></div><ArrowUpRight size={20}/></div></article>;
}

function Work(){
  return <main><PageHero eyebrow="SELECTED WORK" title={<>Thoughtful work.<br/><em>Real-world purpose.</em></>} description="A look at ideas and digital experiences shaped around the people who use them."/>
    <section className="page-content content-width"><div className="project-grid">{projects.map((project,index)=><ProjectCard key={project.name} project={project} index={index}/>)}</div><p className="portfolio-note">Some project visuals and summaries are illustrative placeholders. We will replace these with approved client work before launch.</p></section>
  </main>;
}

function About(){
  return <main><PageHero eyebrow="ABOUT CILO GLOBAL" title={<>Small details.<br/><em>Bigger possibilities.</em></>} description="We bring people, processes and technology together to help businesses work better."/>
    <section className="about-story content-width"><div className="about-story-aside"><span className="section-kicker">WHAT WE BELIEVE</span><div className="about-mark">C<span>.</span></div></div><div><h2>Technology should feel <em>useful.</em></h2><p>Behind every good technology decision is a clear understanding of the people who will use it. We listen first, make the options easier to understand and build a plan that works in real life.</p><p>From connected systems to everyday support, we care about the details that help your team focus on what matters.</p></div></section>
    <section className="values-section"><div className="content-width"><span className="section-kicker">HOW WE SHOW UP</span><div className="values-grid">{[['Clarity','Make the complex easier to understand.'],['Collaboration','Work alongside your team, at every step.'],['Care','Take responsibility for the details and the follow-through.']].map((value,index)=><article className="value-card" key={value[0]}><span>0{index+1}</span><Sparkles size={22}/><h3>{value[0]}</h3><p>{value[1]}</p></article>)}</div></div></section>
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
  return <main className="contact-page-only">
    <PageHero eyebrow="LET'S START A CONVERSATION" title={<>Let's talk about<br/><em>what's next.</em></>} description="Tell us a little about your goals and the services you need. We'll get back to you through the details you share in the form."/>
    <section className="contact-layout contact-form-only content-width">
      <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
        <label>Your name<input name="name" required placeholder="How should we address you?"/></label>
        <label>Email address<input name="email" type="email" required placeholder="you@company.com"/></label>
        <fieldset className="service-checkbox-group"><legend>Which services are you interested in?</legend><div className="service-checkbox-grid">{services.map(service=><label className="service-checkbox" key={service.slug}><input type="checkbox" name="service" value={service.title}/><span>{service.title}</span></label>)}</div></fieldset>
        <label>Tell us a little about your project<textarea name="message" rows="5" required placeholder="A few details about what you have in mind..."/></label>
        <label className="marketing-consent"><input type="checkbox" name="marketingConsent" value="yes"/><span>Please note that your email may be used for marketing purposes. You can choose to opt-out at any time.</span></label>
        <input name="_honey" type="text" tabIndex="-1" autoComplete="off" aria-hidden="true" className="honeypot"/>
        <button className="button button-dark submit-button" type="submit" disabled={status==='sending'}>{status==='sending'?'Sending...':'Send enquiry'} <ArrowUpRight size={17}/></button>
        {message&&<p className={'form-note '+(status==='error'?'form-error':'')} role="status" aria-live="polite">{message}</p>}
      </form>
    </section>
  </main>;
}

function NotFound(){return <main><PageHero eyebrow="PAGE NOT FOUND" title={<>This page has<br/><em>moved on.</em></>} description="That link did not lead to a page. Head back home and find what you need."/><div className="content-width not-found-link"><Link className="button button-dark" to="/">Back to home <ArrowUpRight size={17}/></Link></div></main>}

export default function App(){
  return <><ScrollTop/><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/services" element={<Services/>}/><Route path="/services/:slug" element={<ServicePage/>}/><Route path="/industries" element={<Industries/>}/><Route path="/work" element={<Work/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes><ContactCTA/><Footer/></>;
}

