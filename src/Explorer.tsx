import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Terminal } from 'lucide-react';
import { Gallery, Structure } from './Gallery';
import { address } from './navigation';
import { projects, links } from './data';

const studies = [
  {
    path: ['GitHub Actions', 'Docker image', 'EC2', 'CloudWatch'],
    problem: 'How can I update a Python service without repeating the same server setup by hand?',
    decision: 'I scripted the Linux setup in Bash and used GitHub Actions to build and deploy a Docker image on each push.',
    challenge: 'A successful build didn’t tell me whether the service started correctly. I used CloudWatch logs to trace configuration issues on EC2.'
  },
  {
    path: ['/proc + /sys', 'C collectors', 'System metrics', 'CSV / JSON'],
    problem: 'I wanted to inspect a Linux machine without installing a collection of monitoring tools.',
    decision: 'I read kernel data directly in C and added CSV and JSON exports so the same readings could feed other tools.',
    challenge: 'Parsing system files in C meant managing memory myself. I checked the tool with Valgrind while testing the collectors.'
  },
  {
    path: ['Application', 'FastAPI', 'Risk model', 'Explanation'],
    problem: 'A risk score alone gives a reviewer little context. I built a prototype with synthetic applications to explore how to explain each estimate.',
    decision: 'I kept scoring separate from explanation. A trained model estimates risk, then Mistral runs locally through Ollama to describe the result.',
    challenge: 'Different applications were returning nearly identical probabilities. I traced and corrected the probability calculation before using its output in explanations.'
  },
  {
    path: ['Text / Vosk', 'NLP pipeline', 'JSON API', 'Dashboard'],
    problem: 'Our team needed one way to present sentiment from written feedback and speech across languages.',
    decision: 'I co-created Senti-Vox with Saksham Joshi. I led the AI architecture and integrated Vosk so speech could enter the same pipeline as text.',
    challenge: 'The data, model and dashboard work had to fit together. I defined a shared JSON format and documented it for the team.'
  },
  {
    path: ['Wallpaper', 'pywal', 'Shell scripts', 'Desktop'],
    problem: 'Changing my wallpaper meant editing colours in several configuration files by hand.',
    decision: 'I used pywal to derive a palette from an image and Bash to apply it across my Arch Linux desktop.',
    challenge: 'Each application reads its own settings. I automated updates for i3, rofi, Xresources and Terminator so they could share a palette.'
  },
  {
    path: ['Coordinator', 'Worker A', 'Worker B', 'Metrics'],
    problem: 'What happens when a neural network is too large for the memory of one laptop?',
    decision: 'PoolForge divides the model by layers. The coordinator assigns work and each laptop holds only its own part of the network.',
    challenge: 'A model can fit across machines and still train slowly. The dashboard shows network traffic alongside loss and memory so the cost of moving data is visible.'
  }
];

export function CaseStudies({initial='',summary=false}:{initial?:string;summary?:boolean}) {
  const featured=projects.slice(0,studies.length);
  const [selected, select] = useState(Math.max(0,featured.findIndex(p=>p.name===initial)));
  const project = projects[selected];
  const study = studies[selected];
  return <div className="cases">
    <div className="case-list" role="group" aria-label="Case studies">
      {featured.map((p,i) => <button key={p.name} aria-pressed={i===selected} aria-controls="study" onClick={()=>{select(i);if(!summary)history.replaceState(null,"",address("projects",p.name))}}>
        <small>0{i+1}</small>{p.name}
      </button>)}
    </div>
    <div id="study" aria-live="polite">
      <article key={project.name}>
        <p className="eyebrow">{project.category} / {project.status}</p>
        <h3>{project.name}</h3>
        <p>{study.problem}</p>
        {summary ? <a className="button primary" href={address('projects',project.name)}>Explore case study <ArrowUpRight size={16}/></a> : <>
        <Gallery name={project.name}/>
        <figure><figcaption>Architecture overview</figcaption>
          <ol>{study.path.map((step,i)=><li key={step} style={{animationDelay:i*130+'ms'}}>{step}</li>)}</ol>
        </figure>
        <h4>Design decision</h4><p>{study.decision}</p>
        <h4>Challenge and solution</h4><p>{study.challenge}</p>
        <Structure name={project.name}/>
        <div className="tags">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
        <div className="project-links">
          {project.source && <a href={project.source} target="_blank" rel="noreferrer">View on GitHub <ArrowUpRight size={16}/></a>}
          {project.live && <><a href={project.live} target="_blank" rel="noreferrer">About Senti-Vox <ArrowUpRight size={16}/></a>
          <a href={new URL('/',project.live).href} target="_blank" rel="noreferrer">Open app <ArrowUpRight size={16}/></a></>}
        </div>
      </>}
      </article>
    </div>
  </div>;
}

const responses = new Map([
  ['whoami','Subham Tiwari · MCA student in Dehradun · Open to cloud, DevOps and backend internships.'],
  ['skills','Linux, Bash, Python, C, AWS, Docker, GitHub Actions, FastAPI, prompt engineering and AI-assisted coding.'],
  ['projects',projects.slice(0,studies.length).map(p=>p.name).join(' / ')],
  ['certifications','AWS Certified Cloud Practitioner'],
  ['contact',links.email.slice(7)+' · '+links.github]
]);
const commands = [...responses.keys(),'help','clear'];
responses.set('help',commands.join('   '));

export function Shell() {
  const [lines, setLines] = useState(['Type a command or choose one below.']);
  const [value, setValue] = useState('');
  const log = useRef<HTMLDivElement>(null);
  useEffect(()=>{ if(log.current) log.current.scrollTop=log.current.scrollHeight; },[lines]);
  function run(input:string) {
    const cmd=input.trim().toLowerCase();
    if (!cmd) return;
    setLines(old=>cmd==='clear'?[]:[...old.slice(-38),'$ '+cmd,responses.get(cmd) ?? 'Unknown command. Type help to see the list.']);
    setValue('');
  }
  return <section className="shell-panel" aria-label="Simulated Linux terminal">
    <h3><Terminal size={20}/> Portfolio terminal <small>Simulation</small></h3>
    <div role="log" tabIndex={0} ref={log}>{lines.map((line,i)=><p key={i}>{line}</p>)}</div>
    <form onSubmit={e=>{e.preventDefault();run(value)}}>
      <label htmlFor="cmd">subham@portfolio:~$</label>
      <input id="cmd" aria-label="Terminal command" autoComplete="off" spellCheck={false} value={value} maxLength={80} onChange={e=>setValue(e.target.value)}/>
      <button>Run</button>
    </form>
    <div>{commands.map(cmd=><button key={cmd} onClick={()=>run(cmd)}>{cmd}</button>)}</div>
  </section>;
}
