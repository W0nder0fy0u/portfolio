import { useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';


declare const shotsEmbedded: Record<string,string> | undefined;
function picture(file:string) {
  return typeof shotsEmbedded==='undefined' ? '/work/'+file : shotsEmbedded[file];
}

const captures: Record<string,string[][]>={
  'PoolForge':[
    ['training.png','Training controls and loss curves'],
    ['network.png','Network activity between nodes'],
    ['nodes.png','Pool membership and available memory'],
    ['training-dark.png','Training dashboard in dark mode']
  ],
  'Arch Linux Automation':[
    ['ricec.webp','Desktop controls in the terminal'],
    ['theme.webp','System information and process monitor'],
    ['preview.webp','Wallpaper palette across tiled windows'],
    ['rofi2.jpeg','Themed application launcher'],
    ['change.webp','Wallpaper change from the terminal'],
    ['hihicool.webp','Desktop with a transparent browser window'],
    ['prof.webp','Control panel and browser side by side']
  ]
};

const modules:Record<string,string[][]>={
  'AWS Linux Deployment':[['Provision','Bash prepares the Linux host. IAM roles control access to AWS resources.'],['Release','A push starts the build. The Docker image packages the API and its dependencies.'],['Inspect','CloudWatch logs help distinguish build errors from runtime configuration problems.']],
  'Linux Diagnostic Tool':[['src/main.c','The C entry point collects readings from the running Linux system.'],['Makefile','Builds the command-line tool.'],['Reports','CPU, memory, disk and network readings can be exported for later comparison.']],
  'LoanSpark':[['frontend/','index.html handles applications. bank.html provides the review interface.'],['backend/main.py','FastAPI connects both views to the same service. database.py handles persistence.'],['decision_engine.py','Combines model results with behavioural signals. ollama_client.py handles local explanations.']],
  'Senti-Vox':[['Input','Text enters directly. Speech first passes through Vosk for transcription.'],['Analysis','The team agreed on a JSON response so data preparation, scoring and display could evolve separately.'],['site/','The public repository contains the site interface. The About page covers the wider team project.']],
  'Arch Linux Automation':[['install.sh','Sets up the desktop configuration.'],['local/bin/','Command-line utilities apply wallpaper and colour changes.'],['config/','Per-application configuration connects the generated palette to the desktop.']],
  'PoolForge':[['coordinator/','Tracks connected laptops and coordinates the training run.'],['agent/','Each worker processes its assigned model layers. Activations move forward and gradients return across the network.'],['dashboard/','Shows training progress, node memory and traffic. The benchmarks folder documents the cost of network latency.']],
  'prepAI':[['main.py','Entry point for the current-affairs workflow.'],['index.html','Study interface for reviewing collected material.'],['requirements.txt','Lists the Python packages for the project.']],
};
export function Structure({name}:{name:string}){
  const files=modules[name];
  if(!files) return null;
  return <details className="structure"><summary>Explore the structure</summary><dl>{files.map(([file,detail])=><div key={file}><dt>{file}</dt><dd>{detail}</dd></div>)}</dl></details>;
}
export function Gallery({name}:{name:string}){
  const [index,setIndex]=useState(0);
  const modal=useRef<HTMLDialogElement>(null);
  const shots=captures[name];
  if(!shots) return null;
  const [file,caption]=shots[index];
  const alt=name+' — '+caption;
  const controls=<div className="shots-nav">
    <button aria-label="Previous screenshot" onClick={()=>setIndex((index+shots.length-1)%shots.length)}>←</button>
    <span aria-live="polite">{index+1} / {shots.length} · {caption}</span>
    <button aria-label="Next screenshot" onClick={()=>setIndex((index+1)%shots.length)}>→</button>
  </div>;
  return <div className="shots">
    <button className="enlarge" aria-label={'Enlarge '+alt} onClick={()=>modal.current?.showModal()}>
      <img loading="lazy" src={picture(file)} alt={alt}/><Maximize2 size={20}/>
    </button>
    {controls}
    <dialog ref={modal} aria-label={name+' screenshots'}>
      <button className="close-shot" aria-label="Close image" onClick={()=>modal.current?.close()}><X/></button>
      <img src={picture(file)} alt={alt}/>{controls}
    </dialog>
  </div>;
}
