import { Contact } from './Contact';
import { Structure } from './Gallery';
import { routes, address, locationInfo, jumpTo } from './navigation';
import { CaseStudies, Shell } from './Explorer';
import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Download, Cloud, Terminal, Database, Code2, Brain, Workflow, Sun, Moon, ShieldCheck, Menu, X, ChevronDown, GraduationCap } from 'lucide-react';
import { links, projects, skills, type Category, type Project } from './data';

const archive = projects.slice(6);
const filters: ('All projects' | Category)[] = ['All projects', ...new Set(archive.map(p => p.category))];
const icons = [Cloud, Terminal, Database, Code2, Brain, Workflow];
const nav = routes.map(label=>[label==='Projects'?'Projects / Experience':label,label.toLowerCase()]);
const sections:Record<string,string[]>={projects:['Projects','Experience'],about:['About','Education','Skills']};
const examples = ['AWS Linux Deployment','Linux Diagnostic Tool','LoanSpark','PoolForge','Senti-Vox','Arch Linux Automation'];
const captions:Record<string,string>={
  projects:'Explore my engineering projects, independent client work and experience leading the Senti-Vox AI team.',
  about:'I’m Subham, an MCA student based in Dehradun. Linux is where most of my experiments start.',
  contact:'Open to internships and entry-level roles in cloud, DevOps and backend engineering.'
};

function ProjectCard({ project }: { project: Project }) {
  const Icon = project.category === 'Cloud & Systems' ? Terminal : project.category === 'AI & Backend' ? Brain : Code2;
  return <article className="project">
    <div className="project-top"><div className="project-icon"><Icon size={22} strokeWidth={1.7}/></div><span className="status">{project.status}</span></div>
    <p className="eyebrow">{project.category}</p>
    <h3>{project.name}</h3>
    <p className="description">{project.description}</p>
    <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
    <details><summary>Implementation details <ChevronDown size={16}/></summary><ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul></details>
    <Structure name={project.name}/>
    {(project.source || project.live) && <div className="project-links">
      {project.source && <a href={project.source} target="_blank" rel="noreferrer"><Github size={16}/> Source code <ArrowUpRight size={14}/></a>}
      {project.live && <a href={project.live} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={14}/></a>}
    </div>}
  </article>;
}

function trackPortrait(event: React.PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const frame = event.currentTarget;
  const box = frame.getBoundingClientRect();
  frame.style.setProperty('--dx', String((event.clientX-box.left)/box.width - .5));
  frame.style.setProperty('--dy', String((event.clientY-box.top)/box.height - .5));
}
function resetPortrait(event: React.PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty('--dx');
  event.currentTarget.style.removeProperty('--dy');
}

export default function App() {
  const [route,change]=useState(locationInfo);
  useEffect(()=>{
    function updateRoute(){change(locationInfo());}
    window.addEventListener('hashchange',updateRoute);
    return ()=>window.removeEventListener('hashchange',updateRoute);
  },[]);
  useEffect(()=>{
    if(route.legacy) history.replaceState(null,'',address(route.section));
    if(route.section && document.getElementById(route.section)) {
      document.getElementById(route.section)?.scrollIntoView({behavior:'instant'});
    } else window.scrollTo({top:0,behavior:'instant'});
  },[route]);
  return <Page key={route.page+route.project} {...route}/>;
}

function Page({page,project}:{page:string;project:string}) {
  const title = routes.find(label=>label.toLowerCase()===page) || 'Home';
  useEffect(()=>{document.title = (page==='home'?'Cloud, DevOps & Backend':page==='projects'?'Projects / Experience':title)+' | Subham Tiwari';},[page,title]);
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const progress = document.querySelector<HTMLElement>('.reading-progress');
    let frame = 0;
    function paint() {
      frame = 0;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = 'scaleX(' + (height > 0 ? Math.min(1, Math.max(0, window.scrollY/height)) : 0) + ')';
    }
    function update() { if (!frame) frame = requestAnimationFrame(paint); }
    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        if (!motion.matches) entry.target.classList.add('entered');
        observer?.unobserve(entry.target);
      }
    }, {threshold: 0.04}) : null;
    document.querySelectorAll('.section-heading,.timeline article,.qualifications,.contact-panel,.skill').forEach(el => observer?.observe(el));
    const size = typeof ResizeObserver === 'function' ? new ResizeObserver(update) : null;
    size?.observe(document.body);
    window.addEventListener('scroll', update, {passive:true});
    window.addEventListener('resize', update);
    update();
    const buttons = document.querySelectorAll<HTMLElement>('.button');
    function attract(this: HTMLElement, event: PointerEvent) {
      if (motion.matches || event.pointerType !== 'mouse') return;
      const r = this.getBoundingClientRect();
      this.style.translate = (event.clientX-r.left-r.width/2)*.07+'px '+(event.clientY-r.top-r.height/2)*.14+'px';
    }
    function release(this: HTMLElement) { this.style.translate = ''; }
    buttons.forEach(b => {
      b.addEventListener('pointermove', attract);
      b.addEventListener('pointerleave', release);
    });
    return () => {
      buttons.forEach(b => {
        b.removeEventListener('pointermove', attract);
        b.removeEventListener('pointerleave', release);
      });
      observer?.disconnect();
      size?.disconnect();
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      cancelAnimationFrame(frame);
    };
  }, []);
  const [filter, setFilter] = useState<(typeof filters)[number]>('All projects');

  const [menu, setMenu] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('portfolio-theme') === 'dark'; } catch { return false; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch { /* Storage can be unavailable. */ }
  }, [dark]);
  const matching = archive.filter(project => filter === 'All projects' || project.category === filter);
  return <>
    <a href="#main" className="skip">Skip to content</a>
    <header className="header">
      <div className="reading-progress" aria-hidden="true"/>
      <div className="container nav-inner">
        <a className="brand" href={address("home")} aria-label="Subham Tiwari, home"><span className="brand-mark"><img src="/portrait.png" alt="" width="38" height="38" /></span><span>Subham Tiwari</span></a>
        <nav aria-label="Main navigation" className={menu ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, id]) => <a key={id} href={address(id)} aria-current={page===id?"page":undefined} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} onClick={() => setDark(!dark)}>{dark ? <Sun size={19}/> : <Moon size={19}/>}</button>
          <a className="nav-resume" href={links.resume} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15}/></a>
          <button className="icon-btn menu-btn" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={23}/> : <Menu size={23}/>}</button>
        </div>
      </div>
    </header>
    <main id="main">
      {page!=='home' && <div className="container mast"><div><p className="eyebrow">Subham Tiwari / 0{routes.indexOf(title)}</p><h1>{title}{page==='projects' && <span> / Experience</span>}</h1>
        {sections[page] && <nav className="jump-links" aria-label="On this page">{sections[page].map(label=><a key={label} href={jumpTo(page,label.toLowerCase())}>{label} ↓</a>)}</nav>}
        </div><p>{captions[page]}</p></div>}
      {page==='home' && <>
      <section id="home" className="container hero">
        <div className="hero-copy">
          <div className="availability"><span></span> Open to internships and entry-level roles</div>
          <h1 aria-label="Subham Tiwari">{['Subham','Tiwari'].map((word,i) => <span aria-hidden="true" key={word}>{[...word].map((letter,j) => <i key={j} style={{animationDelay:(6*i+j)*45+'ms'}}>{letter}</i>)}{i===1 && <b>.</b>}</span>)}</h1>
          <p className="hero-role">Cloud, DevOps &amp; Backend Engineering</p>
          <p className="hero-description">I'm Subham, an MCA student and AWS Certified Cloud Practitioner based in Dehradun. I use Linux every day and enjoy figuring out why a deployment failed, automating repeat tasks and building Python APIs.</p>
          <div className="hero-buttons"><a className="button primary" href={address("projects")}>Explore my work <ArrowDownRight size={20}/></a><a className="button secondary" href={links.resume} target="_blank" rel="noreferrer"><Download size={18}/> Resume PDF</a></div>
          <div className="hero-social"><a href={links.github} target="_blank" rel="noreferrer"><Github size={19}/> GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/> LinkedIn</a><a href={links.senti} target="_blank" rel="noreferrer">About Senti-Vox <ArrowUpRight size={16}/></a></div>
        </div>
        <div className="hero-visual" onPointerMove={trackPortrait} onPointerLeave={resetPortrait}>
          <div className="print-frame">
            <div className="rings" aria-hidden="true">{Array.from({length: 12}, (_,i) => <i key={i} style={{transform: "rotate("+ (i*9-48) +"deg)"}}/>)}</div>
            <svg width="0" height="0" style={{position:"absolute"}} aria-hidden="true"><filter id="cutout" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  4 0 -4 1 0.16"/></filter></svg>
          <img className="portrait" src="/portrait.png" width="1254" height="1254" alt="Subham Tiwari" fetchPriority="high"/>
          </div>
          <a className="cert-mini" href={links.credly} target="_blank" rel="noreferrer"><div className="cert-symbol"><ShieldCheck size={29}/></div><div><strong>AWS Certified</strong><span>Cloud Practitioner</span></div><ArrowUpRight size={18}/></a>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>Engineering projects</h2></div><a className="button secondary" href={address('projects')}>All projects <ArrowUpRight size={18}/></a></div>
        <CaseStudies summary/>
        <div className="overview">{[
          ['skills','Linux, AWS and AI-assisted coding'],
          ['education','MCA · 2025–2027 (expected)'],
          ['experience','Client delivery and Senti-Vox'],
          ['about','My path from Linux to cloud']
        ].map(([path,copy])=><a href={address(path)} key={path}><span>{path} <ArrowUpRight size={18}/></span>{copy}</a>)}</div>
        <Shell/>
      </section>
      <section className="container section contact"><div className="contact-panel"><div><p className="eyebrow">Let's connect</p><h2>Get in touch</h2></div><a className="button primary" href={address('contact')}>Write to me <ArrowUpRight size={18}/></a></div></section>

      </>}
      {page==='projects' && <>
      <section id="projects" className="container section">
        <h2 className="chapter-title">Engineering projects</h2>
        <CaseStudies initial={project}/>
        <details className="archive" open>
          <summary>Project archive ({archive.length}) <ChevronDown size={20}/></summary>
          <div className="filters" aria-label="Filter archive">{filters.map(item => <button key={item} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>)}</div>
          <div className="project-grid" key={filter}>{matching.map(project => <ProjectCard key={project.name} project={project}/>)}</div>
        </details>
        
      </section>
      <section id="experience" className="container section">
        <div className="section-heading"><div><p className="eyebrow">Beyond code</p><h2>Experience &amp; leadership</h2></div><p>I worked directly with clients and independently built and delivered their projects.</p></div>
        <div className="timeline">
          <article><div className="timeline-icon"><Workflow size={22}/></div><div><p className="eyebrow">Independent projects</p><h3>Client communication and delivery</h3><p>I handled discussions with clients, clarified what they needed and built their projects independently. I stayed in direct contact through revisions and handover.</p><a href={address("contact")}>Discuss a project <ArrowUpRight size={16}/></a></div></article>
          <article><div className="timeline-icon"><Brain size={22}/></div><div><p className="eyebrow">Technical leadership · Hackathon</p><h3>Senti-Vox AI architecture</h3><p>Led a six-person team, established the NLP architecture and shared data contract, prepared implementation guides and coordinated the data and ML workstreams for Smart India Hackathon preparation.</p><a href={links.senti}>About Senti-Vox <ArrowUpRight size={16}/></a></div></article>
        </div>
      </section>
      </>}
      {page==='about' && <>
      <section id="about" className="container section about">
        <div className="about-copy"><p className="eyebrow">About me</p><h2>Background</h2><p>I started by customising my Arch Linux desktop. Changing one wallpaper meant updating several applications, so I wrote scripts to apply the same palette everywhere. That’s the kind of problem I like to solve.</p><p>I use prompt engineering and AI-assisted coding to explore ideas, then check the results. I write structured prompts for local language models and bilingual video workflows. When Mistral produced inconsistent scene timings, I replaced that step with a Python calculation.</p><a className="button secondary" href={address('experience')}>Explore my experience <ArrowUpRight size={16}/></a></div>
        <div className="about-photo"><img src="/portrait.png" alt="Subham Tiwari"/><a href={address('education')}>Education and certification <ArrowUpRight size={18}/></a></div>
      </section>
      <section id="education" className="container section about">
        <div className="about-copy"><p className="eyebrow">Academic background</p><h2>Education</h2><p>My MCA work connects operating systems, databases and networks. PoolForge brings these topics together by distributing a model across laptops and tracking the cost of communication between them.</p><a className="button primary" href={address('projects','PoolForge')}>Explore PoolForge <ArrowUpRight size={17}/></a></div>
        <div className="qualifications">
          <h3><GraduationCap size={22}/> Qualifications</h3>
          <div className="qualification"><strong>Master of Computer Applications</strong><span>Graphic Era Deemed to be University, Dehradun</span><small>2025–2027 (expected)</small></div>
          <div className="qualification"><strong>Bachelor of Computer Applications</strong><span>Graphic Era Hill University, Dehradun</span><small>2023 · CGPA 7.4</small></div>
          <h3><ShieldCheck size={22}/> Certification</h3>
          <a className="credential" href={links.credly} target="_blank" rel="noreferrer"><div><strong>AWS Certified Cloud Practitioner</strong><span>Amazon Web Services · Verify on Credly</span></div><ArrowUpRight size={20}/></a>
        </div>
      </section>
      <section id="skills" className="section skills-section">
        <div className="container"><div className="section-heading"><div><p className="eyebrow">Tools and methods</p><h2>Technical skills</h2></div><p>I use prompt engineering and AI-assisted coding to write, review and debug software. For local AI workflows, I refine prompts and check the results against the task.</p></div>
          <div className="skill-grid">{skills.map((skill, index) => {const Icon = icons[index]; return <article className="skill" key={skill.title}><Icon size={23}/><h3>{skill.title}</h3><ul>{skill.items.map(item => <li key={item}>{item}</li>)}</ul><a href={address('projects',examples[index])}>{examples[index]} <ArrowUpRight size={15}/></a></article>})}</div>
        </div>
      </section>
      </>}
      {page==='contact' && <>
<Contact/>
      </>}
      {page!=='home' && <div className="container onward"><a href={address(routes[routes.indexOf(title)-1].toLowerCase())}>← {nav[routes.indexOf(title)-1][0]}</a><a href={address(routes[(routes.indexOf(title)+1)%routes.length].toLowerCase())}>{page==='contact'?'Back to home':routes[routes.indexOf(title)+1]} →</a></div>}
    </main>
    <footer className="container footer"><span>© {new Date().getFullYear()} Subham Tiwari</span><div><a href={links.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14}/></a><a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14}/></a><a href="#top" onClick={e=>{e.preventDefault();window.scrollTo(0,0);document.querySelector<HTMLElement>(".brand")?.focus()}}>Back to top ↑</a></div></footer>
  </>;
}
