import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Award, Check, ChevronDown, Download, Github, Linkedin, Mail, MapPin, Menu, Pause, Play, Plus, X } from 'lucide-react';
import { AgentDiagram, Pipeline } from './components/Architecture';
import { awards, caseStudies, experiences, notes, profile, skillGroups, type CaseStudy } from './data/portfolio';

const Gallery = lazy(() => import('./components/Gallery'));
const navigation = [['work', 'Work'], ['experience', 'Experience'], ['lab', 'AI Lab'], ['notes', 'Notes'], ['about', 'About']] as const;
type Panel = { type: 'case'; data: CaseStudy } | { type: 'note'; data: typeof notes[number] };

function SectionHeading({ number, label, title, children }: { number: string; label: string; title: string; children?: ReactNode }) {
  return <div className="section-heading"><div><p className="eyebrow"><span>{number} /</span> {label}</p><h2>{title}</h2></div>{children && <p className="section-description">{children}</p>}</div>;
}

function ExternalLink({ href, children, className = '', label }: { href: string; children: ReactNode; className?: string; label?: string }) {
  return <a href={href} target="_blank" rel="noreferrer" className={className} aria-label={label}>{children}</a>;
}

function DeferredGallery() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { setVisible(true); observer.disconnect(); }
    }, { rootMargin: '600px' });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className="gallery-reserve">{visible && <Suspense fallback={<p className="muted">Loading moments from the journey…</p>}><Gallery /></Suspense>}</div>;
}

function CaseCard({ item, index, onOpen }: { item: CaseStudy; index: number; onOpen: () => void }) {
  return <article className={'case-card' + (item.id === 'carecall' ? ' case-featured' : '')}>
    <div className="case-visual">
      <div className="visual-topline"><span className="mono">{String(index + 1).padStart(2, '0')} / SYSTEM OVERVIEW</span><span className="visual-status"><span /> {item.category === 'Project' ? 'PROJECT' : 'PROFESSIONAL'}</span></div>
      <Pipeline steps={item.flow} label={item.name + ': simplified architecture'} />
      <div className="visual-footline"><span>INPUT</span><span>ORCHESTRATION</span><span>OUTCOME ↗</span></div>
    </div>
    <div className="case-content">
      <div className="case-title-row"><div><p className="eyebrow">{item.discipline}</p><h3>{item.name}</h3></div>{(item.website || item.source) && <ExternalLink href={(item.website || item.source)!} className="icon-button project-arrow" label={item.website ? 'Visit ' + item.name + ' website' : 'View ' + item.name + ' source code'}><ArrowUpRight size={20} /></ExternalLink>}</div>
      <p className="case-description">{item.summary}</p>
      {item.recognition && <ul className="project-recognition">{item.recognition.map(value => <li key={value}><Award size={13} />{value}</li>)}</ul>}
      <div className="case-result"><strong>{item.metric}</strong><span>{item.metricLabel}</span></div>
      <ul className="tags" aria-label={item.name + ' technologies'}>{item.stack.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <div className="case-actions"><button className="text-link" onClick={onOpen}>Read case study <ArrowRight size={16} /></button><div>{item.source && <ExternalLink href={item.source} className="subtle-link" label={item.name + ' GitHub source'}><Github size={15} /><span>Source</span></ExternalLink>}{item.demo && <ExternalLink href={item.demo} className="subtle-link"><Play size={14} /><span>Demo</span></ExternalLink>}</div></div>
    </div>
  </article>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [filter, setFilter] = useState('All work');
  const [motionPaused, setMotionPaused] = useState(false);
  const [panel, setPanel] = useState<Panel | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const isPanelOpen = panel !== null;
  const filteredCases = caseStudies.filter(item => filter === 'All work' || item.category === (filter === 'Projects' ? 'Project' : 'Professional'));
  const openCase = (id: string) => {
    const data = caseStudies.find(item => item.id === id);
    if (data) setPanel({ type: 'case', data });
  };

  useEffect(() => {
    const onScroll = () => {
      const current = [...navigation].reverse().find(([id]) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 180);
      setActive(current?.[0] || '');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && menuOpen) { setMenuOpen(false); menuButton.current?.focus(); }
    };
    const desktop = window.matchMedia('(min-width: 901px)');
    const onResize = () => { if (desktop.matches) setMenuOpen(false); };
    window.addEventListener('keydown', onEscape);
    desktop.addEventListener('change', onResize);
    return () => { window.removeEventListener('keydown', onEscape); desktop.removeEventListener('change', onResize); };
  }, [menuOpen]);

  useEffect(() => {
    if (!isPanelOpen || !dialog.current) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const element = dialog.current;
    element.showModal();
    document.body.style.overflow = 'hidden';
    return () => { element.close(); document.body.style.overflow = previousOverflow; previousFocus?.focus(); };
  }, [isPanelOpen]);

  return <div className={motionPaused ? 'portfolio motion-paused' : 'portfolio'}>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="container nav-bar">
        <a className="brand" href="#home" aria-label="Labhesh Mahajan home"><span className="brand-symbol" aria-hidden="true">l<span>m</span><i /></span><span>Labhesh Mahajan</span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([id, label]) => <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>{label}</a>)}</nav>
        <a className="nav-contact" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
        <button ref={menuButton} className="icon-button menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </div>
      {menuOpen && <nav id="mobile-nav" aria-label="Mobile navigation">{navigation.map(([id, label]) => <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>{label}<ArrowUpRight size={15} /></a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>Contact<ArrowUpRight size={15} /></a><a href={profile.resume} download>Download resume<Download size={15} /></a></nav>}
    </header>

    <main id="main" tabIndex={-1}>
      <section id="home" className="hero container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · APPLIED AI & BACKEND</p>
          <h1 id="hero-title">Building software<br />that works.<br /><span>Engineering AI<br />that improves.</span></h1>
          <p className="hero-intro">I'm Labhesh. I build production AI agents, dependable APIs, and the systems that connect them. From the first working prototype to measurable engineering impact.</p>
          <div className="hero-actions"><a className="button primary" href="#work">Explore my work <ArrowDown size={16} /></a><a className="button secondary" href={profile.resume} download><Download size={16} /> Download resume</a></div>
          <div className="hero-links"><span><MapPin size={14} /> San Francisco Bay Area</span><ExternalLink href={profile.github} label="Labhesh on GitHub"><Github size={16} /></ExternalLink><ExternalLink href={profile.linkedin} label="Labhesh on LinkedIn"><Linkedin size={16} /></ExternalLink><a href={'mailto:' + profile.email} aria-label="Email Labhesh"><Mail size={16} /></a></div>
        </div>
        <div className="hero-system">
          <div className="hero-person"><img src="/images/labhesh.webp" width="72" height="84" alt="Labhesh Mahajan" decoding="async" /><div><strong>An engineer. A builder.</strong><span>Curious about what comes next.</span><small className="mono">M.S. COMPUTER SCIENCE · WPI</small></div></div>
          <div className="system-heading"><span className="mono">01 / THE ENGINEERING LOOP</span><button className="motion-toggle" aria-label={motionPaused ? 'Resume diagram animations' : 'Pause diagram animations'} onClick={() => setMotionPaused(!motionPaused)}>{motionPaused ? <Play size={12} /> : <Pause size={12} />}</button></div>
          <AgentDiagram />
          <div className="system-footer"><span className="mono"><span className="status-dot" /> BUILT AROUND FEEDBACK</span><span className="mono">CONCEPTUAL ARCHITECTURE</span></div>
          <div className="hero-recognition"><Award size={16} /><p><strong>1st place · RAG the City</strong><span>Red Hat / Open Accelerator</span></p><p><strong>$5,000 · WPI I3 Lab</strong><span>Grant secured for Venturly</span></p></div>
        </div>
      </section>

      <section id="impact" className="impact-section container" aria-labelledby="impact-title">
        <div className="section-kicker"><h2 id="impact-title" className="eyebrow">ENGINEERING, MEASURED.</h2><span className="mono">OUTCOMES FROM PROFESSIONAL WORK</span></div>
        <div className="impact-grid">
          {[['+29%', 'Agent task completion', 'SQE.io', 'sqe'], ['$90M+', 'Tracked assets supported', 'Re Protocol', 're'], ['−28%', 'P95 inference latency', 'Closet Mate', 'closetmate'], ['0 → 1', 'Startup funding platform', 'Venturly', 'venturly']].map(([value, label, company, id]) => <button className="impact-item" key={id} onClick={() => openCase(id)}><strong>{value}</strong><span>{label}</span><small>{company}<ArrowUpRight size={13} /></small></button>)}
        </div>
      </section>

      <section id="work" className="section container">
        <div id="projects" className="anchor-alias" />
        <SectionHeading number="01" label="SELECTED WORK" title="From idea to impact.">The problems, systems, and decisions behind the work. Built independently and alongside real teams.</SectionHeading>
        <div className="work-toolbar"><div className="work-filters" role="group" aria-label="Filter case studies">{['All work', 'Projects', 'Professional'].map(value => <button key={value} className={filter === value ? 'selected' : ''} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}<span>{value === 'All work' ? 7 : value === 'Projects' ? 3 : 4}</span></button>)}</div><span className="mono filter-count" role="status">{filteredCases.length} CASE STUDIES</span></div>
        <div className="case-grid">{filteredCases.map(item => <CaseCard key={item.id} item={item} index={caseStudies.indexOf(item)} onOpen={() => setPanel({ type: 'case', data: item })} />)}</div>
        <p className="section-footnote"><span className="status-dot" /> Outcomes are tied to their original context. Open a case study for implementation details and limitations.</p>
      </section>

      <section id="experience" className="section bordered-section">
        <div className="container experience-layout"><div className="experience-intro"><p className="eyebrow">02 / EXPERIENCE</p><h2>Learning by<br />shipping.</h2><p>Hands-on engineering across AI workflows, financial data, computer vision, and a startup built from zero.</p><a href={profile.resume} download className="text-link">The full resume <Download size={16} /></a></div>
          <div className="timeline">{experiences.map((job, index) => <article className="timeline-item" key={job.caseId}><span className="timeline-point" /><div className="timeline-top"><p className="mono">{job.period}</p><span className="mono">0{index + 1}</span></div><h3>{job.company}</h3><p className="timeline-role">{job.role}<span> / {job.location}</span></p><p className="timeline-summary">{job.summary}</p><p className="timeline-outcome">{job.outcome}</p><button className="text-link" onClick={() => openCase(job.caseId)}>Explore the engineering <ArrowUpRight size={14} /></button></article>)}</div>
        </div>
      </section>

      <section id="lab" className="section container">
        <SectionHeading number="03" label="AI LAB" title="Beyond the first answer.">Exploring how agents can learn from feedback, adapt their decisions, and improve over time.</SectionHeading>
        <div className="lab-card"><div className="lab-copy"><span className="development-label"><span /> IN DEVELOPMENT</span><h3>Adaptive agents.<br />An open investigation.</h3><p>I'm currently building a project around adaptive AI agents and reinforcement learning. The implementation is still in progress.</p><div className="lab-questions"><p className="eyebrow">QUESTIONS GUIDING THE WORK</p><p><Plus size={14} /> How should feedback change the next action?</p><p><Plus size={14} /> How can improvement be measured reliably?</p></div><div className="lab-status"><span className="mono">STATUS /</span> Research & implementation<span className="lab-status-note">Results and a public demo are not available yet.</span></div></div><div className="lab-visual"><span className="mono">FEEDBACK LOOP / CONCEPTUAL</span><AgentDiagram lab /><p className="mono">ACT → OBSERVE → EVALUATE → ADAPT</p></div></div>
      </section>

      <section id="notes" className="section notes-section container">
        <SectionHeading number="04" label="ENGINEERING NOTES" title="Thinking behind the build.">Short technical notes grounded in my project work. Decisions, failure modes, and lessons worth keeping.</SectionHeading>
        <div className="notes-list">{notes.map((note, index) => <article className="note-row" key={note.id}><span className="note-index mono">0{index + 1}</span><div><p className="eyebrow">{note.category}</p><h3><button onClick={() => setPanel({ type: 'note', data: note })}>{note.title}<ArrowUpRight size={22} /></button></h3><p>{note.summary}</p></div><span className="note-format mono">FIELD NOTE</span></article>)}</div>
      </section>

      <section id="about" className="section bordered-section">
        <div className="container">
          <SectionHeading number="05" label="ABOUT" title="An engineer with a product mindset." />
          <div className="about-layout"><div className="about-photo"><img src="/images/labhesh.webp" alt="Labhesh Mahajan" width="640" height="878" loading="lazy" decoding="async" /><span className="mono">LABHESH MAHAJAN / BAY AREA</span></div><div className="about-copy"><p className="about-lead">I care about the space between<br /><span>“it runs” and “it works.”</span></p><p>My work brings together AI engineering, backend systems, and product thinking. I've built agents for business workflows, connected financial data for risk analysis, and optimized computer vision pipelines.</p><p>Building Venturly taught me to connect engineering decisions to user needs, validate assumptions with startup teams, and take responsibility for the complete product.</p><div className="strengths"><span>Product leadership</span><span>Strategy & execution</span><span>Business acumen</span></div><div className="education"><div><span className="mono">2024 - 2026</span><h3>M.S. Computer Science</h3><p>Worcester Polytechnic Institute · GPA 3.7 / 4.0</p><small>Distributed Systems & Software Engineering</small></div><div><span className="mono">2020 - 2024</span><h3>B.E. Computer Engineering</h3><p>MCT's Rajiv Gandhi Institute of Technology, Mumbai University · GPA 3.62 / 4.0</p></div></div></div></div>
          <div id="skills" className="toolkit"><div className="minor-heading"><h3>The working toolkit</h3><span className="mono">TOOLS IN SERVICE OF THE PROBLEM</span></div><div className="toolkit-grid">{skillGroups.map(([name, values]) => <div key={name}><p className="eyebrow">{name}</p><p>{values.join(' · ')}</p></div>)}</div></div>
          <div className="recognition"><div className="minor-heading"><h3>Recognized along the way.</h3><Award size={19} /></div><div className="awards-list">{awards.map(([number, value, title, detail]) => <article key={number}><span className="mono">{number}</span><strong>{value}</strong><div><h4>{title}</h4><p>{detail}</p></div><Award size={16} /></article>)}</div></div>
          <DeferredGallery />
        </div>
      </section>

      <section id="contact" className="section container contact-section">
        <div><p className="eyebrow"><span className="status-dot" /> LET'S BUILD SOMETHING USEFUL</p><h2>Good engineering<br />starts with a conversation<span>.</span></h2><p>Hiring for software, applied AI, or backend engineering?<br />I'd love to hear what your team is working on.</p></div><a className="contact-arrow" href={'mailto:' + profile.email} aria-label="Start a conversation by email"><ArrowUpRight size={48} strokeWidth={1.3} /></a>
        <div className="contact-links"><a href={'mailto:' + profile.email}>{profile.email}<ArrowUpRight size={16} /></a><div><ExternalLink href={profile.github}>GitHub <ArrowUpRight size={14} /></ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn <ArrowUpRight size={14} /></ExternalLink><a href={profile.resume} download>Resume <Download size={14} /></a></div></div>
      </section>
    </main>
    <footer className="container footer"><span className="mono">© {new Date().getFullYear()} LABHESH MAHAJAN</span><p>Designed and built with intelligence.</p><a href="#home" className="mono">BACK TO TOP <ArrowUpRight size={13} /></a></footer>

    <dialog ref={dialog} className="detail-dialog" aria-labelledby="detail-title" onClose={() => setPanel(null)} onClick={event => { if (event.target === event.currentTarget) setPanel(null); }}>
      {panel && <div className="dialog-content"><div className="dialog-top"><span className="mono">{panel.type === 'case' ? 'ENGINEERING CASE STUDY' : 'ENGINEERING FIELD NOTE'}</span><button className="icon-button" onClick={() => setPanel(null)} aria-label="Close detail"><X size={20} /></button></div>
        {panel.type === 'case' ? <><p className="eyebrow">{panel.data.discipline}</p><h2 id="detail-title">{panel.data.name}</h2><p className="dialog-lead">{panel.data.summary}</p>{panel.data.recognition && <ul className="project-recognition">{panel.data.recognition.map(value => <li key={value}><Award size={14} />{value}</li>)}</ul>}<section><h3>01 / The problem</h3><p>{panel.data.problem}</p></section><section><h3>02 / System architecture</h3><p className="diagram-caption">Simplified overview of the documented workflow.</p><Pipeline steps={panel.data.flow} label={panel.data.name + ' architecture'} /></section><section><h3>03 / Technical implementation</h3><p>{panel.data.implementation}</p><ul className="tags">{panel.data.stack.map(tag => <li key={tag}>{tag}</li>)}</ul></section><section><h3>04 / Engineering decisions</h3><p>{panel.data.decisions}</p></section><section><h3>05 / Challenges & trade-offs</h3><p>{panel.data.tradeoffs}</p></section><section><h3>06 / Outcomes</h3><ul className="outcome-list">{panel.data.outcomes.map(value => <li key={value}><Check size={16} />{value}</li>)}</ul></section><div className="dialog-links">{panel.data.source && <ExternalLink href={panel.data.source} className="button secondary"><Github size={16} /> View source</ExternalLink>}{panel.data.website && <ExternalLink href={panel.data.website} className="button primary">Visit website <ArrowUpRight size={16} /></ExternalLink>}{panel.data.demo && <ExternalLink href={panel.data.demo} className="button primary"><Play size={15} /> Watch demo</ExternalLink>}{!panel.data.source && <span className="mono">PROFESSIONAL WORK / NO PUBLIC REPOSITORY LINK</span>}</div></> : <><p className="eyebrow">{panel.data.category}</p><h2 id="detail-title">{panel.data.title}</h2><p className="dialog-lead">{panel.data.summary}</p><div className="note-body">{panel.data.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div><button className="button secondary" onClick={() => openCase(panel.data.caseId)}>Explore the related case study <ArrowRight size={16} /></button></>}
        <button className="dialog-bottom-close text-link" onClick={() => setPanel(null)}>Back to the portfolio <ChevronDown size={16} /></button>
      </div>}
    </dialog>
  </div>;
}

export default App;
