import { HomeTeam, TeamPage } from './Team';

import React,{useEffect,useState,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { offers,cases,costs,money,useCases,questions,scorecard,sources } from './data.js';
import './styles.css';
import ToolIcon, {iconFor} from './ToolIcon.jsx';
import {animateHomeChapters} from './home-motion.js';

gsap.registerPlugin(ScrollTrigger);
const asset=(name)=>'/assets/'+name;
const path=location.pathname.replace(/\/+$/,'')||'/';
const activeTopic=new URLSearchParams(location.search).get('topic');
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const read=(key,fallback)=>{try{return JSON.parse(sessionStorage.getItem(key)) ?? fallback;}catch{return fallback;}};
const write=(key,value)=>{try{sessionStorage.setItem(key,JSON.stringify(value));}catch{}};
function event(name, values={}) {
  const log=read('toolingscope-events',[]);
  write('toolingscope-events',[...log.slice(-99),{name,...values}]);
}
const moduleHref=(offer)=>'/platform/'+offer.slug;
const image=(name)=>asset(name+'.webp');
function Brand({reversed=false}){
  const filename=reversed?'logo-horizontal-detailed-reversed.svg':'logo-horizontal-detailed.svg';
  return <a className="brand" href="/" aria-label="ToolingScope home"><img src={asset('brand/'+filename)} alt="" width="236" height="66"/></a>;
}
function Button({to,children,kind='',onClick,type='button',...props}){
  const content=<><ToolIcon name={iconFor(to,typeof children==='string'?children:'')}/><span>{children}</span></>;
  return to?<a className={'btn '+kind} href={to} onClick={onClick} {...props}>{content}</a>:<button className={'btn '+kind} type={type} onClick={onClick} {...props}>{content}</button>;
}
function Pilot({children='Request a paid evaluation',...rest}){return <Button to="/pilot" onClick={()=>event('pilot_cta_click',{placement:path})} {...rest}>{children}</Button>;}
function Tag({children,tone=''}){return <span className={'tag '+tone}>{children}</span>;}
function Picture({name,alt,priority=false,...rest}){return <img src={image(name)} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined} decoding="async" {...rest}/>;}
function Heading({eyebrow,title,body,center=false}){return <div className={'section-heading reveal '+(center?'center':'')}><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{body&&<p className="lede">{body}</p>}</div>;}
function Header({replay}){
  const [open,setOpen]=useState(false);
  const headerRef=useRef(null);
  const close=()=>{setOpen(false);headerRef.current?.querySelectorAll('details[open]').forEach(el=>el.removeAttribute('open'));};
  useEffect(()=>{const listener=e=>{if(e.key==='Escape')close();}; const outside=e=>{if(!headerRef.current?.contains(e.target))close();};document.addEventListener('keydown',listener);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',listener);document.removeEventListener('pointerdown',outside);};},[]);
  return <header className="site-header" ref={headerRef}>
    <div className="nav-wrap">
      <Brand/>
      <button className="nav-toggle" aria-expanded={open} aria-controls="primary-nav" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
      <nav id="primary-nav" className={open?'open':''} aria-label="Main">
        <details className="nav-drop"><summary><ToolIcon name="mold"/>Platform</summary><div className="menu-pan"><a href="/platform"><strong>Platform overview</strong><small>From drawing intake to closed-job costs</small></a>{offers.map(x=><a key={x.slug} href={moduleHref(x)}><strong><ToolIcon name={iconFor(moduleHref(x))}/>{x.name}</strong><small>{x.verb}</small></a>)}</div></details>
        <a href="/use-cases"><ToolIcon name="caliper"/>Use cases</a><a href="/pricing"><ToolIcon name="gauge"/>Pricing</a>
        <details className="nav-drop"><summary><ToolIcon name="drawing"/>Resources</summary><div className="menu-pan"><a href="/demo"><strong>Interactive demo</strong><small>Compare two fictional mold jobs</small></a><a href="/resources/evaluation-scorecard">Evaluation scorecard</a><a href="/resources/sources">Market sources</a></div></details>
        <details className="nav-drop"><summary><ToolIcon name="wrench"/>Company</summary><div className="menu-pan"><a href="/about">About ToolingScope</a><a href="/trust">Data and review controls</a><a href="/contact">Contact</a>{replay&&<button onClick={()=>{close();replay();}}>Replay opening</button>}</div></details>
        <a href="/sign-in" className="mobile-sign">Sign in</a>
        <div className="mobile-sign"><Pilot/></div>
      </nav>
      <div className="nav-actions"><a href="/sign-in"><ToolIcon name="lock"/>Sign in</a><Pilot/></div>
    </div>
  </header>;
}
function Footer(){
  const columns=[['Platform',[['Overview','/platform'],...offers.map(x=>[x.name,moduleHref(x)])]],['Evaluate',[['Use cases','/use-cases'],['Interactive demo','/demo'],['Pricing','/pricing'],['Paid evaluation','/pilot'],['Scorecard','/resources/evaluation-scorecard']]],['Company',[['News',pressPath],['About','/about'],['Team','/team/'],['Data and review controls','/trust'],['Contact','/contact'],['Market sources','/resources/sources'],['Sign in','/sign-in']]]];
  return <footer data-scene="steel" id="footer" data-home-chapter={path==='/'?'footer':undefined}><div className="wrap footer-layout"><div className="foot-intro"><Brand reversed/><CompanyContact/><p>Evidence for injection mold tooling estimates.</p></div>{columns.map(([title,items])=><div className="foot-group" key={title}><span><ToolIcon name={title==='Platform'?'mold':title==='Evaluate'?'gauge':'wrench'}/>{title}</span>{items.map(([label,url])=><a key={url} href={url}><ToolIcon name={iconFor(url)}/>{label}</a>)}</div>)}</div><div className="wrap footer-end"><small>© 2026 ToolingScope · Concept preview</small><a href="/privacy">Privacy</a><a href="/terms">Terms</a></div></footer>;
}
function Intro({skip}){
  const video=useRef(null), skipButton=useRef(null);
  const [paused,setPaused]=useState(false),[progress,setProgress]=useState(0);
  const [portrait]=useState(()=>matchMedia('(max-width: 680px) and (orientation: portrait)').matches);
  useEffect(()=>{skipButton.current?.focus({preventScroll:true});const key=e=>{if(e.key==='Escape'||['PageDown','ArrowDown','End'].includes(e.key)){e.preventDefault();skip();}};const wheel=e=>{if(e.deltaY>10)skip();}; const prev=document.body.style.overflow; document.body.style.overflow='hidden'; window.addEventListener('keydown',key);window.addEventListener('wheel',wheel,{passive:true});return()=>{document.body.style.overflow=prev;window.removeEventListener('keydown',key);window.removeEventListener('wheel',wheel);};},[skip]);
  return <section className="intro" aria-label="ToolingScope opening film">
    <video ref={video} autoPlay muted playsInline poster={image(portrait?'intro-poster-mobile':'intro-poster')} src={asset(portrait?'intro-mobile.mp4':'intro.mp4')} onEnded={skip} onPause={()=>setPaused(true)} onPlay={()=>setPaused(false)} onTimeUpdate={e=>{const v=e.currentTarget;if(v.duration)setProgress(v.currentTime/v.duration);}} aria-label="A cinematic comparison of two fictional tooling jobs"/>
    <div className="intro-controls"><button onClick={()=>paused?video.current?.play().catch(()=>{}):video.current?.pause()}>{paused?'Play opening':'Pause'}</button><button onClick={()=>{if(!video.current)return;video.current.currentTime=0;video.current.play().catch(()=>{});}}>Replay</button><progress value={progress} max="1" aria-label="Opening progress"/><button ref={skipButton} onClick={skip}>Skip intro</button></div>
  </section>;
}
function Model({mode='mold',alt='Illustrative model of the mold and part',forced=null,compact=false}){
  const canvas=useRef(null), api=useRef(null);
  const [orientation,setOrientation]=useState('Isometric'), [open,setOpen]=useState(false),[ready,setReady]=useState(false),[failed,setFailed]=useState(false);
  useEffect(()=>{
    let observer, cancelled=false;
    if(!canvas.current)return;
    observer=new IntersectionObserver(async ([entry])=>{
      if(!entry.isIntersecting)return;
      observer.disconnect();
      try{
        const {mountModel}=await import('./model.js');
        if(cancelled||!canvas.current)return;
        api.current=mountModel(canvas.current,mode,reduce());
        setReady(true);
      }catch{if(!cancelled)setFailed(true);}
    },{rootMargin:'150px'});
    observer.observe(canvas.current);
    return()=>{cancelled=true;observer?.disconnect();api.current?.dispose();api.current=null;};
  },[mode]);
  useEffect(()=>{api.current?.view(orientation);},[orientation,ready]);
  useEffect(()=>{api.current?.explode(forced===null?Number(open):forced);},[open,forced,ready]);
  return <div className={'model '+(compact?'compact':'')}>
    <div className={'model-viewport '+(ready?'is-ready':'')} aria-label={alt}><Picture name={mode==='compare'?'alignment':'geometry'} alt={alt}/><div className="model-canvas" ref={canvas}/><div className="model-label"><span/> {mode==='compare'?'H-017 / J-1048':'H-017 / Tool assembly'}</div></div>
    <div className="model-controls">{['Isometric','Overhead','Side'].map(o=><button key={o} aria-pressed={orientation===o} disabled={failed} onClick={()=>setOrientation(o)}>{o}</button>)}{forced===null&&<button className="motion-btn" disabled={failed} aria-pressed={open} onClick={()=>setOpen(!open)}>{mode==='compare'?(open?'Reset alignment':'Align housings'):(open?'Close assembly':'Open assembly')}</button>}</div>
    <p className="caption">{failed?'Static model view · interactive graphics unavailable on this browser':ready?'Drag to rotate · use the buttons for precise views':'Illustrative geometry · interactive view loads in place'}</p>
  </div>;
}
function Rail({compact=false}){
 return <div className={'rail-window '+(compact?'normal-rail':'horizontal-rail')}><div className="rail-track">{offers.map((x,i)=><article key={x.slug} className={'offer-card tone-'+i}><a className="image-link" href={moduleHref(x)}><Picture name={x.image} alt={x.alt}/></a><div className="offer-copy"><span className="card-tool"><ToolIcon name={iconFor(moduleHref(x))}/></span>{i===1&&<Tag tone="green">First paid evaluation</Tag>}<h3>{x.name}</h3><p>{x.blurb}</p><a className="text-link" href={moduleHref(x)}>Explore {x.name}</a></div></article>)}</div></div>;
}
function Story(){
  const [stage,setStage]=useState(0);
  const steps=[
    ['Read the incoming part','The new control housing shares a familiar mounting pattern. The drawing also adds a side feature and asks for a finer finish.','DRW-H017 · Rev C'],
    ['Reveal the side action','A lateral undercut changes the mold scope. Open the assembly to see the simplified side-action insert move away from the housing.','CAD-H017 · Rev C'],
    ['Align the comparable job','J-1048 uses the same housing envelope and mounting layout. It used straight pull at the comparison feature.','DRW-J1048 · Rev B'],
    ['Review what changes the price','The completed mold booked at 509 124 Kč. A reviewed 53 592 Kč allowance carries forward to the draft, and the finer finish stays open.','CST-J1048 · Close v1']
  ];
  function select(i){setStage(i);document.getElementById('story-step-'+i)?.scrollIntoView({block:'center',behavior:reduce()?'instant':'smooth'});}
  useEffect(()=>{
    const io=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)setStage(Number(e.target.dataset.storyStage));},{rootMargin:'-42% 0px -42% 0px'});
    document.querySelectorAll('[data-story-stage]').forEach(e=>io.observe(e));return()=>io.disconnect();
  },[]);
  return <div className="story-scene"><div className="story-pin"><div className="story-visual"><Model mode={stage>=2?'compare':'mold'} forced={stage%2} key={stage>=2?'compare':'mold'}/><div className="story-buttons" aria-label="Story chapters">{steps.map(([label],i)=><button key={label} aria-current={i===stage?'step':undefined} onClick={()=>select(i)}>{['Drawing','Side action','Match','Review'][i]}</button>)}</div></div></div><div className="story-chapters">{steps.map(([title,body,source],i)=><article className={'story-card reveal '+(i===stage?'active':'')} key={title} id={'story-step-'+i} data-story-stage={i}><span className="source-id">{source}</span><span className="card-tool"><ToolIcon name={['drawing','caliper','stack','gauge'][i]}/></span><h3>{title}</h3><p>{body}</p>{i===3&&<a href="/demo#review" className="text-link">Inspect the evidence</a>}</article>)}</div></div>;
}
function Flow({wide=false}){
  return <div className={'flow-map '+(wide?'flow-wide':'')} aria-label="ToolingScope workflow">{offers.map((x,i)=><a className="flow-item reveal" data-direction={i%2?'right':'up'} key={x.slug} href={moduleHref(x)}><Picture name={x.image} alt=""/><div><span className="source-id">{x.verb}</span><strong><ToolIcon name={iconFor(moduleHref(x))}/>{x.name}</strong></div></a>)}</div>;
}
function ArchiveHero(){
 const stage=useRef(null);
 const [live,setLive]=useState(false);
 useEffect(()=>{
   const el=stage.current;
   if(!el||live)return;
   const responsive=gsap.matchMedia();
   responsive.add('(prefers-reduced-motion: no-preference)',()=>{
     const ease='power2.out';
     const desktop=matchMedia('(min-width: 1000px) and (min-height: 680px)').matches;
     const timeline=gsap.timeline({
       defaults:{ease:'none'},
       scrollTrigger:{trigger:el,start:desktop?'top 86px':'top 82%',end:desktop?'+=480':'bottom 25%',pin:desktop,scrub:.55,invalidateOnRefresh:true,anticipatePin:desktop?1:0}
     });
     timeline.fromTo(el.querySelector('.archive-image'),{scale:1.11,yPercent:2},{scale:1,yPercent:0,duration:1.65},0)
       .fromTo(el.querySelector('.hero-register'),{clipPath:'inset(0 100% 0 0)',opacity:0},{clipPath:'inset(0 0% 0 0)',opacity:1,duration:.88},.07)
       .fromTo(el.querySelector('.hero-scan'),{xPercent:-125,opacity:0},{xPercent:125,opacity:.62,duration:.95},.12)
       .to(el.querySelector('.hero-scan'),{opacity:0,duration:.38},1.08)
       .fromTo(el.querySelector('.incoming'),{x:-38,y:14,opacity:.0},{x:0,y:0,opacity:1,duration:.52,ease},.12)
       .fromTo(el.querySelector('.past'),{x:42,y:14,opacity:.0},{x:0,y:0,opacity:1,duration:.52,ease},.68)
       .fromTo(el.querySelector('.hero-review-note'),{y:18,opacity:0},{y:0,opacity:1,duration:.46,ease},1.15)
       .fromTo(el.querySelector('.hero-progress span'),{scaleX:0},{scaleX:1,duration:1.65},0);
   });
   ScrollTrigger.refresh();
   return()=>responsive.revert();
 },[live]);
 return <div className={'archive-stage hero-cinematic '+(live?'model-open':'')} ref={stage}>
   {live?<div className="hero-model"><Model mode="mold"/></div>:<>
     <Picture className="archive-image" name="archive-hero" alt="A steel mold and graphite housing between two aligned engineering drawings" priority/>
     <div className="hero-register" aria-hidden="true">
       <svg viewBox="0 0 1000 400" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="1.1"><path d="M76 246h385m66 0h397M466 235v22m57-22v22M86 237v18m828-18v18" strokeDasharray="4 5"/><circle cx="494" cy="246" r="10"/><path d="M494 230v7m0 18v7m-16-16h7m18 0h7"/></svg>
     </div>
     <div className="hero-scan" aria-hidden="true"/>
     <div className="artifact incoming"><span className="source-id">H-017 · NEW DRAWING</span><strong>Finer finish</strong><p>Open · Supplier estimate pending</p></div>
     <div className="artifact past"><span className="source-id">J-1048 · COMPLETED MOLD</span><strong>509 124 Kč</strong><p>Actual tooling cost</p></div>
     <div className="hero-review-note"><ToolIcon name="caliper"/><span>Side-action allowance <strong>+53 592 Kč</strong></span></div>
     <div className="hero-progress" aria-hidden="true"><span/></div>
   </>}
   <div className="stage-meta"><span>Control housing · Rev C</span><button onClick={()=>setLive(!live)} aria-expanded={live}><ToolIcon name="mold"/>{live?'Close 3D tool model':'Open 3D tool model'}</button></div>
 </div>;
}
function Home({replay}){
 return <>
  <section className="home-hero paper" data-home-chapter="hero">
   <div className="wrap hero-wrap">
    <div className="hero-top">
     <div className="hero-copy"><FundingNotice/><p className="eyebrow">Injection mold tooling estimates</p><h1>Quote a new mold using what <em>comparable jobs</em> really cost.</h1><p className="lede">Find a completed mold with similar tooling features. See where the new design differs and build a quote your team can review.</p><div className="actions"><Button to="/demo">Explore the demo</Button><Button kind="outline" to="/pilot">Request a paid evaluation</Button></div></div>
     <div className="hero-side reveal" data-direction="right"><span className="source-id">H-017 / J-1048</span><button className="text-link replay" onClick={replay}>Replay opening</button></div>
    </div>
    <ArchiveHero/>
   </div>
  </section>
  <section className="band wrap split problem" data-scene="print" id="problem" data-home-chapter="problem">
    <div className="reveal" data-direction="left"><p className="eyebrow">The new RFQ</p><h2>One missed detail can erase the margin on a mold.</h2><p className="lede">A new RFQ often arrives before the print is complete. The finish may be unclear, a tolerance may still be open, or the material may be missing.</p><div className="note-list"><div><strong>Incomplete inputs</strong><p>Find missing requirements before they disappear into the worksheet.</p></div><div><strong>Scattered history</strong><p>Bring the earlier drawing and booked costs into the same view.</p></div><div><strong>Unpriced differences</strong><p>Keep tooling assumptions and open questions visible for review.</p></div></div></div>
    <figure className="editorial reveal" data-direction="right"><Picture name="shop-bench" alt="Toolmaker inspecting a steel mold insert with calipers beside a drawing"/><figcaption>Shop baseline · Drawing, worksheet and closed-job records</figcaption></figure>
  </section>
  <section className="band story-band" data-scene="vellum" id="workflow" data-home-chapter="workflow"><div className="wrap"><Heading eyebrow="How it works" title="See where the last job can inform the next." body="The proposed AI workflow reads the part, retrieves a comparable mold and links the sources. The toolmaker confirms cost assumptions and releases the quote."/><Story/></div></section>
  <section className="band suite" data-scene="catalog" id="products" data-home-chapter="products"><div className="wrap"><Heading eyebrow="The platform" title="From incoming drawing to closed-job review." body="Four modules connect scope, cost and decisions. Comparable Jobs is the first paid evaluation."/><div className="actions"><a className="text-link" href="/platform">See the full workflow</a><a className="text-link skip-rail" href="#evidence">Skip to the evidence case</a></div></div><Rail/></section>
  <section className="band evidence-band" data-scene="cavity" id="evidence" data-home-chapter="evidence"><div className="wrap">
    <Heading eyebrow="Comparable Jobs" title="Same housing family. Different tooling scope." body="See the two revisions, the booked actual and the evidence behind the proposed adjustment."/>
    <div className="workbench-preview reveal"><div className="preview-top"><div><h3>H-017 control housing</h3><p>Compared with J-1048 · Rev B</p></div><Button to="/demo#compare" kind="light">Inspect the case</Button></div><div className="preview-body"><Picture name="alignment" alt="Incoming and completed housings aligned over their drawings"/><div className="preview-rows"><div><span>Completed job actual</span><strong>509 124 Kč</strong></div><div><span>Side-action allowance</span><strong>+53 592 Kč</strong></div><div><span>Finish allowance</span><Tag tone="amber">Open · Unpriced</Tag></div><a href="/demo#export" className="text-link">View example export</a></div></div></div>
  </div></section>
  <section className="band wrap split" data-scene="ledger" id="review-authority" data-home-chapter="review"><div><Heading eyebrow="Review and authority" title="Put a source behind every adjustment." body="Open the record behind the suggestion. Accept a supported allowance or leave it open with a note. The toolmaker signs off before a live quote is released."/><a className="text-link" href="/trust">Review data and decision controls</a></div><div className="review-map reveal" data-direction="right">{[['Drawing revision','DRW-H017 · Rev C'],['Cost reference','CST-J1092-S1 · Close v1'],['Toolmaker decision','Side action accepted'],['Open issue','Zone A finish · Unpriced']].map(([x,y])=><div key={x}><strong>{x}</strong><span>{y}</span></div>)}</div></section>
  <section className="band use-band" id="use-cases" data-home-chapter="uses" data-scene="workshop"><div className="wrap"><Heading eyebrow="Use cases" title="Built around how tooling shops quote."/><UseCards small/></div></section>
  <section className="band wrap split feedback" id="feedback" data-home-chapter="feedback" data-scene="finish"><div><Heading eyebrow="Reviews and feedback" title="What would your estimator question first?" body="Would your team trust the closest job? Is the allowance supported? Who would own the unresolved finish question?"/><Button to="/contact?topic=demo-feedback" kind="outline">Give feedback on the example</Button></div><figure className="paper-figure reveal" data-direction="right"><Picture name="ledger" alt="Paper ledger and steel sample"/><figcaption> Fictional reviewer record · Finish allowance left open</figcaption></figure></section>
  <section className="band pilot-band" id="evaluation" data-home-chapter="pilot" data-scene="inspection"><div className="wrap split"><div><Heading eyebrow="Comparable Jobs paid evaluation" title="Replay one part family with your estimating team." body="Replay 75 closed quotes with the outcomes held back. Compare estimate error, review time and missed cost drivers against the shop’s current method."/><div className="actions"><Pilot/><Button kind="outline" to="/resources/evaluation-scorecard">Read the scorecard</Button></div></div><div className="dossier reveal" data-direction="right"><p className="eyebrow">Before the evaluation</p><h3>One part family. An agreed baseline.</h3><dl><div><dt>Source records</dt><dd>Drawings, quotes, cycle times and normalized job costs</dd></div><div><dt>Authorization</dt><dd>Data owner approves access</dd></div><div><dt>Decision</dt><dd>Budget owner funds and named toolmaker reviews</dd></div></dl></div></div></section>
  <section className="band wrap" data-scene="ledger" id="pricing" data-home-chapter="pricing"><Heading eyebrow="Pricing" title="Start with a scoped evaluation."/><PricingCards compact/></section>
  <section className="band wrap split faq-band" id="questions" data-home-chapter="questions" data-scene="print"><div><Heading eyebrow="About ToolingScope" title="Built for the work before a tool is cut." body="We’re exploring how independent toolmakers can reuse the geometry, decisions and actual costs behind completed molds."/><Button to="/about" kind="outline">About ToolingScope</Button></div><FAQ/></section>
  <Closing home/>
 </>;
}
function UseCards({small=false}){return <div className="card-grid">{useCases.slice(0,small?3:4).map(([name,title,body,target,img],i)=><article key={name} className={'use-card reveal tone-'+i} data-direction={i%2?'right':'up'}><Picture name={img} alt={name+' tooling evidence illustration'}/><div><span className="card-tool"><ToolIcon name={iconFor(target)}/></span><span className="eyebrow">{name}</span><h3>{title}</h3><p>{body}</p><a className="text-link" href={target}>Explore this workflow</a></div></article>)}</div>;}
function FAQ(){return <div className="faq reveal" data-direction="right">{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;}
function Closing({home=false}){return <section className="closing" data-scene="steel" id={home?'next-step':undefined} data-home-chapter={home?'closing':undefined}><div className="wrap closing-content reveal"><p className="eyebrow">Paid Comparable Jobs evaluation</p><h2>Bring one part family to the conversation.</h2><p>Tell us how you quote today and which completed jobs you can revisit.</p><div className="actions"><Pilot kind="light"/><Button to="/contact" kind="ghost">Contact ToolingScope</Button></div></div></section>;}


const pressPath='/news/redqueen-fund-investment';
function FundingNotice(){
 return <a className="funding-notice" href={pressPath}><time dateTime="2026-05-21">21. 5. 2026</time><span>ToolingScope raises USD 825,000 from RedQueen Fund <span aria-hidden="true">↗</span></span></a>;
}
function FundingArticle(){
 return <><PageHero eyebrow="Company news" title="ToolingScope raises USD 825,000 from RedQueen Fund" body="Praha, Czechia · 21 May 2026" visual="shop-bench"/><article className="wrap band document"><p>ToolingScope has raised USD 825,000 from RedQueen Fund. The Czech manufacturing software project helps toolmakers estimate the cost of a new injection mold using evidence from completed jobs.</p><h2>What goes into a mold quote</h2><p>Two housings can look alike on a drawing and still require different tooling. A lateral undercut can call for a side action. A finer surface finish can add bench work that the earlier quote never included.</p><p>ToolingScope’s Comparable Jobs workflow puts the new drawing beside a completed job and its actual costs. The estimator can inspect the differences, accept a supported allowance, and leave an unresolved requirement open for follow-up. The toolmaker reviews the assumptions before releasing a quote.</p><div className="actions"><Button to="/demo">Explore Comparable Jobs</Button><Button kind="outline" to="https://redqueenfund.com">Visit RedQueen Fund</Button></div></article></>;
}
function CompanyContact(){
 return <address className="company-address">Nepomuckých 749/15<br/>199 00  Praha<br/>CZECHIA<br/><span aria-disabled="true">hello@toolingscope.com</span></address>;
}
function PageHero({eyebrow,title,body,visual='geometry',children}){
 return <section className="page-hero paper" data-scene={{geometry:'print',match:'vellum',assembly:'inspection',ledger:'ledger','shop-bench':'workshop'}[visual] ?? 'catalog'}><div className="wrap split">
  <div className="reveal" data-direction="left"><FundingNotice/><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="lede">{body}</p>{children&&<div className="actions">{children}</div>}</div>
  <figure className="page-art reveal" data-direction="right"><Picture name={visual} alt={'ToolingScope '+eyebrow+' illustration'} priority/></figure>
 </div></section>;
}
function Platform(){
 return <><PageHero eyebrow="The ToolingScope platform" title="The evidence behind an injection mold quote." body="Connect the incoming drawing, a shop’s completed work, the estimator’s decision and the cost record left after the job closes." visual="archive-hero"><Button to="/platform/comparable-jobs">Explore Comparable Jobs</Button></PageHero>
 <section className="band wrap"><Heading eyebrow="Workflow map" title="One line of evidence from intake to actuals."/><Flow wide/></section>
 <section className="band suite" data-scene="catalog"><div className="wrap"><Heading eyebrow="Four distinct offers" title="Start with the decision you need to make."/><Rail compact/></div></section>
 <section className="band wrap split"><Heading eyebrow="Calibrated to your shop" title="Built around your machines, your process and your costs." body="Discovery defines which drawings, historical quotes and job-cost records can be compared, and who can review them."/><div className="review-map reveal" data-direction="right"><div><strong>Inputs</strong><span>Drawings and closed work</span></div><div><strong>Scope</strong><span>Machines and process assumptions</span></div><div><strong>Output</strong><span>Reviewed comparison record</span></div></div></section><Closing/></>;
}
function ModulePage({offer,index}){
 useEffect(()=>{event('offer_view',{module:offer.slug});},[offer.slug]);
 const next=offers[index===3?1:index+1];
 return <>
 <PageHero eyebrow={offer.name} title={offer.title} body={offer.blurb+' '+offer.detail} visual={offer.image}><Button to={offer.target}>{offer.action}</Button>{index===1&&<Pilot kind="outline"/>}</PageHero>
 <section className="band wrap"><Heading eyebrow="The working sequence" title={offer.verb+' with the evidence in view.'}/><div className="module-stages">{offer.stages.map(([title,body],i)=><article key={title} className={'module-step reveal tone-'+i} data-direction={i%2?'right':'left'}><Picture name={[offer.image, ['detail','alignment','ledger','match'][index],['ledger','archive-hero','assembly','archive-hero'][index]][i]} alt={offer.alt}/><div><h3>{title}</h3><p>{body}</p></div></article>)}</div></section>
 <section className="band story-band" data-scene="vellum"><div className="wrap split"><Heading eyebrow="Inspect the example" title={['Open the tool assembly.','Compare the two housings.','See what carries into the draft.','Read the closed-job difference.'][index]} body={['The side action moves away from the part as the assembly opens.','Rotate both housings and check the closely related mounting patterns.','The side-action adjustment is accepted for this fictional draft. The finish remains unpriced.','The example normalizes categories on one costing scope. Cycle time is shown separately.'][index]}/>
 <div className="reveal" data-direction="right">{index<2?<Model mode={index===0?'mold':'compare'}/>:index===2?<div className="dossier"><h3>Example tooling worksheet</h3><dl><div><dt>Historical actual · J-1048</dt><dd>509 124 Kč</dd></div><div><dt>Accepted side action · H-017</dt><dd>+53 592 Kč</dd></div><div><dt>Draft subtotal</dt><dd>562 716 Kč</dd></div><div><dt>Finish allowance</dt><dd>Open · Unpriced</dd></div></dl></div>:<CostTable/>}</div></div></section>
 <section className="band wrap split"><Heading eyebrow="Connected workflow" title={'Next, '+next.verb.toLowerCase()+'.'} body={next.blurb}/><a className="feature-link reveal" href={moduleHref(next)}><Picture name={next.image} alt={next.alt}/><span>Explore {next.name}</span></a></section><Closing/>
 </>;
}
function PricingCards({compact=false}){
 const tiers=[['Free concept walkthrough','Free','Open the fictional housing and example review record.','Explore the demo','/demo'],['Paid Comparable Jobs evaluation','Scoped fee','One part family, approved records, an agreed baseline and a buyer readout.','Request a paid evaluation','/pilot'],['Proposed annual shop license','803 880 Kč / year','CZK equivalent of the annual price hypothesis at the Czech National Bank rate on 1 December 2026. Quote-volume tiers and scope are agreed in discovery.','Discuss annual scope','/pilot']];
 return <div className={'pricing-grid '+(compact?'compact':'')}>{tiers.slice(compact?1:0).map(([label,price,description,cta,url],i)=><article className={'price-card reveal tone-'+i} key={label}><span className="card-tool"><ToolIcon name={iconFor(url)}/></span><span className="eyebrow">{label}</span><h3>{price}</h3><p>{description}</p><Button to={url} kind={i===1?'':'outline'}>{cta}</Button></article>)}</div>;
}
function CostTable(){
  return <div className="table-wrap"><table><caption>J-1048 normalized tooling costs</caption><thead><tr><th>Category</th><th>Estimate</th><th>Actual</th><th>Difference</th></tr></thead><tbody>{costs.map(([name,estimate,actual])=><tr key={name}><th>{name}</th><td>{money(estimate)}</td><td>{money(actual)}</td><td>{actual-estimate>0?'+':''}{money(actual-estimate)}</td></tr>)}</tbody><tfoot><tr><th>Total</th><td>489 027 Kč</td><td>509 124 Kč</td><td>+20 097 Kč</td></tr></tfoot></table></div>;
}
function Pricing(){return <><PageHero eyebrow="Pricing" title="Scope the evaluation around the work you already quote." body="Start with the free example, then discuss a paid comparison on one part family." visual="ledger"><Pilot/></PageHero><section className="band wrap"><PricingCards/></section><section className="band wrap split"><Heading eyebrow="Commercial scope" title="Agree the fee, data access and evaluation scope first." body="Set the paid evaluation price separately. Confirm the commercial signer, scope owner and renewal decision owner before the replay."/><FAQ/></section><Closing/></>;}
function Scorecard(){return <><PageHero eyebrow="Evaluation scorecard" title="Compare the workflow on closed work." body="Replay 75 closed quotes and hold their outcomes back from reviewers. Compare each method on the same records and cost scope." visual="ledger"><Pilot/></PageHero><section className="band wrap"><Heading eyebrow="Proposed evidence standard" title="Set the measures before comparing results."/><div className="table-wrap"><table><thead><tr><th>Measure</th><th>Definition</th><th>Current process</th><th>Comparable Jobs</th><th>Threshold</th></tr></thead><tbody>{scorecard.map(([label,desc])=><tr key={label}><th>{label}</th><td>{desc}</td><td>Pending</td><td>Pending</td><td>Agree in signed scope</td></tr>)}</tbody></table></div></section><section className="band wrap split"><Heading eyebrow="Before the replay" title="Use only records available at the original quote date." body="Authorize records first. Reviewers use the same inputs and costing definitions, and agree how to handle incomplete evidence, unused cases and severe errors."/><div className="review-map"><div><strong>Baseline</strong><span>Current estimating method</span></div><div><strong>Role</strong><span>Named tooling lead adjudicates outcomes</span></div><div><strong>Decision</strong><span>Proceed, revise or stop after readout</span></div></div></section><Closing/></>;}
function Sources(){return <><PageHero eyebrow="Market sources" title="Where ToolingScope fits in the estimating workflow." body="Compare what your current tools can resolve and choose one decision that needs manual follow-up." visual="match"><Button to="/demo">Walk through the example</Button></PageHero><section className="band wrap references"><Heading eyebrow="First-party references" title="How shops review geometry and estimate tooling."/><div className="card-grid">{sources.map(([name,text,url])=><article className="text-card reveal" key={name}><h3>{name}</h3><p>{text}</p><a className="text-link" href={url} target="_blank" rel="noreferrer">Read the source</a></article>)}</div></section><Closing/></>;}
function Trust(){const policies=[['Public preview','The walkthrough uses fictional drawings, quotes, costs and accounts. The workbench and its exports identify the records as fictional.'],['Evaluation access','Confirm who can access each record, authorized use, confidentiality, retention and deletion before records move.'],['Shop calibration','Agree on the estimating scope, machine assumptions, cost categories, deployment and required integrations.'],['Decision ownership','The toolmaker confirms the assumptions and controls live quote release.'],['Analytics','Measurement records coarse engagement actions. It excludes drawings, case contents, quotes, costs and personal information.']];return <><PageHero eyebrow="Data and review controls" title="Your shop decides what records are used and who reviews them." body="The data owner approves access and the evaluation scope. The toolmaker retains decision authority." visual="assembly"><Button to="/contact?topic=data-access">Discuss data access</Button></PageHero><section className="band wrap"><div className="card-grid">{policies.map(([name,body])=><article className="text-card reveal" key={name}><h3>{name}</h3><p>{body}</p></article>)}</div></section><Closing/></>;}
function About(){return <><PageHero eyebrow="About ToolingScope" title="See what could change the estimate before cutting steel." body="ToolingScope is exploring a more traceable estimating workflow for independent mold builders and contract injection molders." visual="shop-bench"><Button to="/platform/comparable-jobs">Explore Comparable Jobs</Button><Button kind="outline" to="/contact">Contact ToolingScope</Button></PageHero><section className="band wrap split"><Heading eyebrow="Vision and mission" title="Give estimators evidence they can review." body="Identify costly design details, retrieve relevant completed work and bring the geometry, prior costs and assumptions into view. The toolmaker prepares the final quote."/><figure className="editorial reveal" data-direction="right"><Picture name="geometry" alt="Illustrative model of an incoming plastic housing"/><figcaption>Before production · From part design to tooling estimate</figcaption></figure></section><Closing/></>;}
function Uses(){return <><PageHero eyebrow="Use cases" title="The next mold quote starts with a decision your team has made before." body="Follow the evidence that matters to a mold builder, contract molder, estimating manager or workflow partner." visual="shop-bench"><Button to="/demo#compare">Compare a new and completed mold</Button></PageHero><section className="band wrap"><UseCards/></section><Closing/></>;}
function Legal({terms=false}){const sections=terms?[['Concept preview','The walkthrough illustrates a proposed workflow with fictional records and costs. Use your shop process for production work and quote release.'],['Paid evaluations','Paid scope, terms and authorized data access are agreed separately in writing.'],['Questions','Contact ToolingScope with questions about the concept or permitted use.']]:[['Public demo','The preview uses simulated records. Any form draft you create remains in your current browser session.'],['Opt-in','Follow-up and preview updates are separate choices. The concept form does not transmit details to a live intake service.'],['Website measurement','Local engagement events may reflect demo and pilot interactions. They do not contain contact data, case records or source material.'],['Questions about your records','Contact ToolingScope to discuss data access, retention or privacy requests.']];return <><PageHero eyebrow="ToolingScope concept" title={terms?'Preview terms':'Privacy notice'} body={terms?'Terms for the ToolingScope concept preview.':'How the preview handles example and inquiry data.'} visual="ledger"><Button to="/contact?topic=privacy">Contact ToolingScope</Button></PageHero><div className="band wrap document">{sections.map(([text,body])=><section className="reveal" key={text}><h2>{text}</h2><p>{body}</p></section>)}</div></>;}
function Input({label,name,type='text',required=false,options,placeholder}){return <label className="field"><span>{label}{required&&' *'}</span>{options?<select name={name} required={required}><option value="">Select an option</option>{options.map(o=><option key={o}>{o}</option>)}</select>:type==='textarea'?<textarea name={name} rows="4" required={required} placeholder={placeholder}/>:<input name={name} type={type} required={required} placeholder={placeholder}/>}</label>;}
function download(filename,record){const blob=new Blob([JSON.stringify(record,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),800);}
function Inquiry({pilot=false}){
 const [topic,setTopic]=useState(activeTopic==='guided-demo'?'Guided demo':activeTopic==='demo-feedback'?'Demo feedback':activeTopic==='partnership'?'Partnership':activeTopic==='data-access'?'Data access':activeTopic==='privacy'?'Privacy':'General inquiry');
 const [result,setResult]=useState(null);
 function submit(e){
   e.preventDefault();
   const form=new FormData(e.currentTarget);
   setResult({...Object.fromEntries(form),records:form.getAll('records'),preview:true,topic:pilot?'Comparable Jobs evaluation':topic});
   event(pilot?'pilot_request_demo':'contact_preview_submit',{form:pilot?'pilot':'contact'});
 }
 return <><PageHero eyebrow={pilot?'Paid evaluation':'Contact ToolingScope'} title={pilot?'Request a paid Comparable Jobs evaluation.':topic==='Guided demo'?'Request a guided ToolingScope demo.':'Talk to ToolingScope.'} body={pilot?'Bring one representative part family and compare the proposed workflow with the estimating method you use today.':'Ask about the concept, share feedback, request a walkthrough or discuss a partnership.'} visual={pilot?'archive-hero':'shop-bench'}/>
 <section className="band wrap intake-layout" data-scene="inspection">
 <form onSubmit={submit} className="intake-form"><h2>{pilot?'Tell us about your estimating workflow.':'Tell us what you’d like to discuss.'}</h2><p className="caption">Concept intake · Preview drafts stay in this browser. Use fictional details while evaluating the form.</p>
 <div className="form-grid"><Input label="Full name" name="name" required/><Input label="Work email" name="email" type="email" required/><Input label="Organization" name="organization" required/><Input label="Role" name="role" required/></div>
 {pilot?<><div className="form-grid"><Input label="Organization type" name="organizationType" options={['Tooling shop','Contract injection molder','Other']}/><Input label="Quote volume" name="volume" options={['Under 25 / month','25–100 / month','Over 100 / month','Unknown']}/><Input label="Current quoting process" name="baseline" options={['Worksheet','Quoting tool','CAD-linked workflow','Other']} required/><Input label="Data permission status" name="permission" options={['Needs discussion','Data owner identified','Authorization already in place','Unknown']} required/><Input label="Signer and renewal owner" name="signer"/><Input label="Reviewer and integration owner" name="reviewer"/></div>
 <fieldset><legend>Which records could your data owner authorize?</legend>{['Drawings and revisions','Historical quotes','Cycle times','Normalized actual job costs','Unknown'].map(x=><label className="check" key={x}><input type="checkbox" name="records" value={x}/>{x}</label>)}</fieldset><Input label="Part family and desired outcome" name="message" type="textarea"/>
 </>:<><label className="field"><span>Topic</span><select value={topic} onChange={e=>setTopic(e.target.value)}>{['General inquiry','Guided demo','Demo feedback','Data access','Partnership','Preview updates','Privacy'].map(t=><option key={t}>{t}</option>)}</select></label><Input label={topic==='Guided demo'?'Which estimating step would you like to see?':'Message'} name="message" type="textarea" required={topic!=='Preview updates'}/></>}
 <Input label="Paid evaluation interest" name="interest" options={['Ready to discuss a paid evaluation','Planning for later','Comparing workflows']}/>
 <fieldset><legend>Follow-up preference</legend><label className="check"><input required name="follow-up" type="radio" value="Contact about this request"/>Contact me about this request</label><label className="check"><input required name="follow-up" type="radio" value="Preview updates only"/>Keep me on preview updates only</label></fieldset>
 <p className="caption">Describe the workflow without sharing customer drawings, part numbers, quotes, costs or margins.</p>
 <Button type="submit">{pilot?'Prepare evaluation request':topic==='Guided demo'?'Prepare guided demo request':topic==='Preview updates'?'Prepare update preference':'Prepare inquiry'}</Button>
 {result&&<div className="form-result" role="status"><strong>Preview draft prepared.</strong><p>Your details stay in this browser. You can download the draft for review.</p><Button kind="outline" onClick={()=>download('toolingscope-inquiry-preview.json',result)}>Download draft</Button></div>}
 </form>
 <aside className="dossier reveal" data-direction="right"><CompanyContact/><Picture name={pilot?'assembly':'geometry'} alt="Illustrative mold assembly"/><p className="eyebrow">{pilot?'Evaluation scope':'What happens next'}</p><h3>{pilot?'Comparable Jobs':'One conversation about your quoting process.'}</h3>{pilot?<dl><div><dt>Part family</dt><dd>One representative family</dd></div><div><dt>Proposed replay</dt><dd>75 closed quotes</dd></div><div><dt>Paid evaluation fee</dt><dd>Scoped separately</dd></div><div><dt>Annual price hypothesis</dt><dd>803 880 Kč / year</dd></div><div><dt>Data access</dt><dd>Requires data-owner authorization</dd></div></dl>:<p>Include the step you want to see or the question you want to explore. Keep sensitive records outside this preview.</p>}<a className="text-link" href={pilot?'/resources/evaluation-scorecard':'/privacy'}>{pilot?'Read evaluation scorecard':'Read the privacy notice'}</a></aside>
 </section></>;
}
function SignIn(){const[help,setHelp]=useState(false);return <><PageHero eyebrow="Workspace access" title="Sign in to your ToolingScope workspace." body="Pick up a tooling comparison where your team left it. Workspace access is planned for invited evaluation teams." visual="archive-hero"/><section className="band wrap split"><form className="intake-form" onSubmit={e=>{e.preventDefault();setHelp(true);}}><h2>Work email</h2><Input required name="email" type="email" label="Email address"/><Button type="submit">Check workspace access</Button>{help&&<div className="form-result" role="status">Workspace sign-in is pending setup. You can explore the sample account now.</div>}</form><div className="dossier"><h3>Explore an example workspace.</h3><p>Inspect a simulated buyer record, proposed scope and data authorization.</p><div className="actions"><Button to="/demo/buyer-workspace">Open sample workspace</Button><Button kind="outline" to="/contact?topic=workspace">Request workspace access</Button></div></div></section></>;}


function Workbench(){
 const [selected,setSelected]=useState(()=>location.hash==='#open-case'?1:0);
 const [source,setSource]=useState(0),[started,setStarted]=useState(false),[modelPair,setModelPair]=useState(false);
 const [reviews,setReviews]=useState(()=>read('toolingscope-review',{}));
 const [notice,setNotice]=useState('');
 const caseData=cases[selected],review=reviews[caseData.id]??{};
 const reviewed=review.action==='accepted_for_draft';
 const activeRecord=caseData.sources[source]??caseData.sources[0];
 const status=selected===1?'Open · Evidence incomplete':review.saved?'Draft saved · Finish open':reviewed?'Allowance accepted for draft':review.action?'Review left open':'Review required';
 const [confirmReset,setConfirmReset]=useState(false);
 function switchCase(i){setSelected(i);setSource(0);setModelPair(false);setNotice('');}
 function update(delta){const all={...reviews,[caseData.id]:{...review,...delta}};setReviews(all);write('toolingscope-review',all);}
 function jump(hash){document.getElementById(hash)?.scrollIntoView({behavior:reduce()?'instant':'smooth'});}
 function start(){if(!started){setStarted(true);event('demo_start',{placement:'workbench'});}jump('geometry');}
 function choose(action){
  update({action,saved:false,reviewedAt:new Date().toISOString()});
  event('reviewer_interaction',{action:action==='accepted_for_draft'?'accept':'leave_open'});
  setNotice(action==='accepted_for_draft'?'Side-action allowance accepted for the example draft.':'Review left open. The unresolved cost stays unpriced.');
 }
 function showSource(id){const i=caseData.sources.findIndex(s=>s[0]===id);if(i<0)return;setSource(i);jump('evidence');setTimeout(()=>{document.querySelector('.source-detail')?.focus({preventScroll:true});},220);}
 function exportRecord(){
   const record={
     recordVersion:'1.0', demoLabel:'Sample record', fictional:true, caseId:caseData.id,reviewState:status,
     partFamily:selected?'Sensor covers':'Control housing',incomingPart:caseData.part,matchedJob:caseData.prior,
     currentReviewer:{name:'Casey Vale',role:'Toolmaker reviewer'},
     nextAction:selected?'Request the actual ledger and confirm resin and tolerance.':'Confirm the Zone A finish sample and obtain a supplier estimate.',
     exportStatus:'example_exported',exportedAt:new Date().toISOString(),quoteReleased:false,productionAction:'none',
     sources:caseData.sources.map(([sourceId,title,version,sourceDate,excerpt])=>({sourceId,title,version,sourceDate,excerpt,evidenceState:version==='Pending'?'pending':'available'})),
     findings:selected?[{findingId:'R-023-A',proposedFinding:'Check whether J-1031 is a usable baseline.',unresolvedGap:'Actual tooling ledger, resin and tolerance are missing.',assignedReviewer:'Casey Vale',reviewedDecision:review.action??'open',acceptedAllowance:null,sourceIds:['DRW-H023','DRW-J1031','Q-J1031','PENDING-CST-J1031']}]:[
      {findingId:'R-017-A',proposedFinding:'Use J-1048 actuals and the reference operation to support a side-action allowance.',unresolvedGap:reviewed?null:'Estimator review pending.',assignedReviewer:'Casey Vale',reviewedDecision:review.action??'pending',acceptedAllowance:reviewed?53592:null,sourceIds:['CAD-H017','DRW-H017','DRW-J1048','CST-J1048','CST-J1092-S1']},
      {findingId:'R-017-B',proposedFinding:'Confirm the finer Zone A finish and price the change.',unresolvedGap:'Finish sample and supplier estimate pending.',assignedReviewer:'Rowan Pike',reviewedDecision:'open_unpriced',acceptedAllowance:null,sourceIds:['DRW-H017','PENDING-FIN-H017']}
     ],
     decisionHistory:review.action?[{action:review.action,reviewer:'Casey Vale',reviewedAt:review.reviewedAt,note:review.note??''}]:[],
     draft:selected?null:{status:review.saved?'saved_finish_open':'unsaved',currency:'CZK',historicalEstimate:489027,baseline:509124,baselineSourceId:'CST-J1048',acceptedSubtotal:reviewed?562716:null,unresolvedAdjustments:[{findingId:'R-017-B',amount:null}],subtotalScope:'Fictional working tooling cost. The finish allowance is excluded.'}
   };
   download('toolingscope-'+caseData.id+'-review.json',record);
   setNotice('Example record exported with its fictional-record label and review status.');
   event('demo_export',{result:'example'});
 }
 return <>
  <section className="demo-hero" data-scene="vellum"><div className="wrap demo-hero-row"><div><FundingNotice/><p className="eyebrow">Comparable Jobs workbench</p><h1>Compare two mold jobs.</h1><p className="lede">Inspect the geometry and source records, review the suggested allowance and save a fictional draft.</p><div className="actions"><Button onClick={start}>Start the case</Button><Button to="/demo/buyer-workspace" kind="outline">Open buyer workspace</Button></div></div><Picture name="alignment" alt="Two fictional control housings in an aligned overhead view" priority/></div></section>
  <div className="wrap demo-body">
   <nav className="step-nav" aria-label="Case sections">{[['geometry','Geometry'],['compare','Comparison'],['evidence','Sources'],['review','Review'],['draft','Draft'],['export','Export']].map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}</nav>
   <section className="queue" aria-label="Fictional case queue"><div><p className="eyebrow">Case queue</p></div>{cases.map((c,i)=><button className={'case-button '+(i===selected?'selected':'')} key={c.id} aria-pressed={i===selected} onClick={()=>switchCase(i)}><span className="source-id">{c.id}</span><strong>{c.part}</strong><span>{c.state}</span></button>)}</section>
   <div className="record-head"><div><p className="source-id">{caseData.id} / {caseData.prior}</p><h2>{caseData.part}</h2><p>{caseData.summary}</p></div><Tag tone={reviewed?'green':'amber'}>{status}</Tag></div>
   <div className="work-grid">
    <section className="work-section" id="geometry"><p className="eyebrow">Geometry review</p><h3>{selected?'Read the available drawing.':'Rotate the new housing.'}</h3>{selected?<div className="work-illustration"><Picture name="geometry" alt="Generic illustrative housing geometry"/><p>Resin and tolerance need confirmation. The image illustrates the review surface.</p></div>:<Model compact/>}</section>
    <section className="work-section" id="compare"><p className="eyebrow">Matched tooling</p><h3>{selected?'Confirm the missing actuals.':'Check the closest completed job.'}</h3>{selected?<><p>J-1031 has a similar footprint. The cost ledger is missing and cannot support a comparison.</p><Tag tone="amber">Evidence incomplete</Tag><button className="text-link" onClick={()=>showSource('PENDING-CST-J1031')}>Inspect the evidence request</button></>:<>{modelPair?<Model mode="compare" compact/>:<Picture name="alignment" alt="H-017 and J-1048 shown side by side"/>}<div className="comparison-labels"><span>H-017 · New drawing</span><span>J-1048 · Completed job</span></div><p>H-017 adds an undercut and a finer finish to a similar envelope.</p><div className="inline-tools"><button className="text-link" onClick={()=>showSource('DRW-J1048')}>Open the matched drawing</button><button className="text-link" aria-expanded={modelPair} onClick={()=>setModelPair(!modelPair)}>{modelPair?'Hide the 3D comparison':'Compare in 3D'}</button></div></>}</section>
   </div>
   <section className="work-section evidence-record" id="evidence"><div className="evidence-title"><div><p className="eyebrow">Cost and source evidence</p><h3>Inspect the record behind the suggestion.</h3></div></div>
   <div className="evidence-layout"><div>{selected?<div className="empty-state"><Tag tone="amber">Open evidence gap</Tag><p>The completed actual cost and an incoming resin specification are missing. The comparison remains open.</p></div>:<><CostTable/><p className="caption">Historical cycle time · 32 s · RUN-J1048. Shown separately from tooling cost.</p><div className="source-callout"><h4>Proposed draft allowance</h4><p>Use the 509 124 Kč J-1048 actual as a baseline. Check the 53 592 Kč side-action operation on J-1092 as a component reference.</p><button className="text-link" onClick={()=>showSource('CST-J1092-S1')}>Open side-action cost source</button></div></>}</div>
     <div className="source-panel"><p className="eyebrow">Source panel</p><div className="source-buttons" aria-label="Case sources">{caseData.sources.map(([id,title],i)=><button key={id} aria-pressed={i===source} onClick={()=>setSource(i)}>{title}<small>{id}</small></button>)}</div><article className="source-detail" tabIndex={-1} aria-live="polite"><span className="source-id">{activeRecord[0]} · {activeRecord[2]}</span><h4>{activeRecord[1]}</h4><time dateTime={activeRecord[3]}>{new Intl.DateTimeFormat('cs-CZ',{timeZone:'UTC'}).format(new Date(activeRecord[3]))}</time><p>{activeRecord[4]}</p></article></div>
   </div></section>
   <section className="work-section" id="review"><p className="eyebrow">Toolmaker review</p><h3>{selected?'Leave this comparison open.':'Confirm the allowance or keep it open.'}</h3><div className="review-cards"><article><span className="source-id">{selected?'R-023-A':'R-017-A'} · Casey Vale, toolmaker reviewer</span><h4>{selected?'Pending comparable evidence':'Side-action allowance'}</h4><Tag tone={reviewed?'green':'amber'}>{reviewed?'Accepted for draft':review.action?'Open · Reviewer decision':selected?'Open · Evidence incomplete':'Review required'}</Tag><p>{selected?'Request the normalized actual ledger and confirm resin and tolerance.':'Confirm the tooling scope and inspect the component cost before carrying the fictional allowance into a draft.'}</p><div className="actions">{!selected&&<Button onClick={()=>choose('accepted_for_draft')}>Accept allowance for draft</Button>}<Button kind="outline" onClick={()=>choose('left_open')}>Leave open</Button></div></article>
   {!selected&&<article><span className="source-id">R-017-B · Rowan Pike, mold design engineer</span><h4>Zone A finish allowance</h4><Tag tone="amber">Open · Unpriced</Tag><p>Confirm the customer’s finish sample and obtain a supplier estimate.</p><button className="text-link" onClick={()=>showSource('PENDING-FIN-H017')}>Inspect the missing evidence</button></article>}</div>
   <form className="review-note" onSubmit={e=>{e.preventDefault();const note=new FormData(e.currentTarget).get('note');update({note,saved:false});setNotice('Review note saved in this browser.');}} key={caseData.id}><label className="field"><span>Reviewer note</span><textarea name="note" rows="2" defaultValue={review.note??''} placeholder={selected?'Record what needs to be confirmed.':'Record why the allowance is supported.'}/></label><Button kind="outline" type="submit">Save review note</Button></form>
   {review.action&&<div className="history"><strong>Latest decision</strong><span>{reviewed?'Casey Vale accepted the side-action allowance for the draft.':'Casey Vale left the review open.'}</span>{review.note&&<p>{review.note}</p>}</div>}
   </section>
   <section className="work-grid" id="draft"><article className="work-section"><p className="eyebrow">Quote Builder</p><h3>{selected?'No working subtotal yet.':'Save an example tooling draft.'}</h3>{selected?<p>Actual cost evidence is required before a draft can be supported.</p>:<><dl className="draft-lines"><div><dt>Historical actual · J-1048</dt><dd>509 124 Kč</dd></div><div><dt>Side action · H-017</dt><dd>{reviewed?'+53 592 Kč':'Awaiting review'}</dd></div><div><dt>Finish allowance</dt><dd>Open · Unpriced</dd></div><div><dt>Working tooling-cost subtotal</dt><dd>{reviewed?'562 716 Kč':'—'}</dd></div></dl><Button disabled={!reviewed} onClick={()=>{update({saved:true});setNotice('Draft saved with the finish still open.');}}>Save example draft</Button>{review.saved&&<p className="status-line">Draft saved · Finish open</p>}</>}</article>
   <article className="work-section" id="export"><p className="eyebrow">Review record</p><h3>Export the example.</h3><p>The exported record includes source versions, assigned review roles, your local decision and any unresolved gap.</p><div className="actions"><Button onClick={exportRecord}>Export review JSON</Button><Button to={asset('example-review.json')} kind="outline" download="toolingscope-reviewed-example.json">Download reviewed example</Button></div><div className="reset-wrap">{confirmReset?<><p>Clear all local example decisions and notes?</p><Button kind="outline" onClick={()=>{setReviews({});write('toolingscope-review',{});setConfirmReset(false);setNotice('Demo decisions reset.');}}>Clear demo decisions</Button><button className="text-link" onClick={()=>setConfirmReset(false)}>Cancel</button></>:<button className="text-link" onClick={()=>setConfirmReset(true)}>Reset demo</button>}</div></article></section>
   {notice&&<div className="toast" role="status"><span>{notice}</span><button aria-label="Dismiss message" onClick={()=>setNotice('')}>Dismiss</button></div>}
   <section className="band split demo-end"><Heading eyebrow="A next step for your shop" title="Compare against the way you quote today." body="Review one part family in a paid evaluation, or request a guided walkthrough of this example."/><div className="actions"><Pilot/><Button kind="outline" to="/contact?topic=guided-demo">Request a guided demo</Button><Button kind="outline" to="/contact?topic=demo-feedback">Give feedback</Button></div></section>
  </div>
 </>;
}
function BuyerWorkspace(){
 const [active,setActive]=useState(true);
 return <><PageHero eyebrow="Simulated buyer workspace" title="Review a proposed evaluation before it begins." body="Inspect the scope, responsible roles and pending data permissions before opening the separate case workbench." visual="ledger"><Button to="/demo">Open fictional housing case</Button></PageHero>
 <section className="band wrap"><div className="account-work"><aside><h3>Account queue</h3><button className="case-button selected" onClick={()=>setActive(!active)} aria-expanded={active}><strong>Alder Gauge Toolworks</strong><span>Paid evaluation proposed</span></button></aside>{active&&<article className="dossier"><h3>Alder Gauge Toolworks</h3><p>Fictional account · Budget sponsor Morgan Reed, estimating manager</p><dl>{[['Module','Comparable Jobs'],['Commercial state','Fee pending · Scope unsigned'],['Data permission','No access authorized · Inventory requested'],['Signer and renewal owner','Shop owner · Confirm in discovery'],['Operator','Tooling quoting operations lead'],['Reviewer','Casey Vale · Toolmaker reviewer'],['Baseline','Estimating worksheet and normalized closed-job costs'],['Proposed scope','One housing family · Proposed 75 eligible quotes'],['Integration owner','Identify if a system handoff enters scope'],['Next action','Confirm authorization, sponsor and fee before signing.']].map(([a,b])=><div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl><h4>Simulated activity</h4><ul><li>20. 11. 2026 · Baseline conversation logged</li><li>23. 11. 2026 · One-family scope proposed</li><li>24. 11. 2026 · Authorization marked pending</li></ul><Button to="/demo">Open separate case workbench</Button></article>}</div></section></>;
}
function useMotion(){
 useEffect(()=>{
   if(reduce())return;
   let lenis, ctx, cleanup;
   const start=()=>{
     lenis=new Lenis({duration:1.12,smoothWheel:true,anchors:false});
     lenis.on('scroll',ScrollTrigger.update);
     const advance=t=>lenis.raf(t*1000);
     gsap.ticker.add(advance);
     cleanup=()=>gsap.ticker.remove(advance);
     ctx=gsap.context(()=>{
       gsap.utils.toArray('.reveal').forEach((el,i)=>{
         const chapter=el.closest('[data-home-chapter]');
         if(chapter&&chapter.dataset.homeChapter!=='hero')return;
         const direction=el.dataset.direction??(i%4===0?'down':'up');
         const forced=el.closest('.home-hero,.page-hero');
         const offset=direction==='left'?{x:-42}:direction==='right'?{x:42}:direction==='down'?{y:-24}:{y:32};
         gsap.fromTo(el,{...offset,autoAlpha:0,clipPath:'inset(0 0 12% 0 round 2px)'},{x:0,y:0,clipPath:'inset(0% 0 0% 0 round 0px)',autoAlpha:1,duration:forced ? .95 : .86,ease:'power3.out',delay:forced?i%3*.11:0,scrollTrigger:forced?undefined:{trigger:el,start:'top 93%',toggleActions:'play none none reverse'}});
       });
       const hero=gsap.utils.toArray('.hero-copy > *');
       if(hero.length){
         gsap.fromTo(hero,{autoAlpha:0,y:30,clipPath:'inset(4% 0 10% 0)'},{autoAlpha:1,y:0,clipPath:'inset(0% 0 0% 0)',duration:.92,stagger:.13,ease:'power3.out'});
       }
       if(path==='/')animateHomeChapters(gsap);
       const mm=gsap.matchMedia();
       mm.add('(min-width: 1000px)',()=>{
         document.querySelectorAll('.horizontal-rail').forEach(parent=>{
           const row=parent.querySelector('.rail-track'), amount=()=>Math.max(0,row.scrollWidth-parent.clientWidth);
           if(amount()<20)return;
           const slide=gsap.to(row,{x:()=>-amount(),ease:'none',scrollTrigger:{trigger:parent,start:'top 105px',end:()=>'+='+Math.max(amount(),640),pin:true,scrub:.54,invalidateOnRefresh:true}});
           const focus=e=>{const card=e.target.closest('.offer-card');if(!card)return;const p=card.getBoundingClientRect();if(p.left>=0&&p.right<=innerWidth)return;const st=slide.scrollTrigger;const ratio=Math.max(0,Math.min(1,(card.offsetLeft-innerWidth*.15)/amount()));window.scrollTo(0,st.start+ratio*(st.end-st.start));};
           parent.addEventListener('focusin',focus);
           return()=>parent.removeEventListener('focusin',focus);
         });
       });
       return()=>mm.revert();
     });
     ScrollTrigger.refresh();
   };
   const timer=requestAnimationFrame(start);
   return()=>{cancelAnimationFrame(timer);ctx?.revert();cleanup?.();lenis?.destroy();};
 },[]);
}
function View({replay}){
 const idx=offers.findIndex(x=>path===moduleHref(x));
 if(idx>=0)return <ModulePage offer={offers[idx]} index={idx}/>;
 switch(path){
  case '/':return <><Home replay={replay}/><HomeTeam/></>;
  case '/team':return <TeamPage/>;
  case '/platform':return <Platform/>;
  case '/use-cases':return <Uses/>;
  case '/demo':return <Workbench/>;
  case '/demo/buyer-workspace':return <BuyerWorkspace/>;
  case '/pricing':return <Pricing/>;
  case '/pilot':return <Inquiry pilot/>;
  case '/contact':return <Inquiry/>;
  case '/resources/evaluation-scorecard':return <Scorecard/>;
  case '/resources/sources':return <Sources/>;
  case '/trust':return <Trust/>;
  case pressPath:return <FundingArticle/>;
  case '/about':return <About/>;
  case '/sign-in':return <SignIn/>;
  case '/privacy':return <Legal/>;
  case '/terms':return <Legal terms/>;
  default:return <PageHero eyebrow="ToolingScope" title="This page couldn’t be found." body="Return to the platform or explore the fictional comparison." visual="archive-hero"><Button to="/">Back to ToolingScope</Button></PageHero>;
 }
}
function App(){
 const [intro,setIntro]=useState(()=>path==='/'&&!location.hash&&!reduce()&&!read('toolingscope-intro',false));
 const skip=React.useCallback(()=>{write('toolingscope-intro',true);setIntro(false);setTimeout(()=>document.getElementById('main')?.focus({preventScroll:true}),30);},[]);
 const replay=path==='/'?()=>{window.scrollTo(0,0);setIntro(true);}:undefined;
 useMotion();
 useEffect(()=>{
  const target=location.hash.slice(1);
  if(target){const id=setTimeout(()=>document.getElementById(target)?.scrollIntoView(),140);return()=>clearTimeout(id);}
 },[]);
 useEffect(()=>{
  const main=document.querySelector('main');
  const heading=main?.querySelector('h1')?.textContent;
  if(path!=='/'&&heading)document.title=heading+' | ToolingScope';
 },[]);
 return <>{intro&&<Intro skip={skip}/>}<div inert={intro||undefined}><a className="skip-link" href="#main">Skip to content</a><Header replay={replay}/><main id="main" tabIndex={-1}><View replay={replay}/></main><Footer/></div></>;
}
createRoot(document.getElementById('root')).render(<App/>);
