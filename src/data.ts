export const links = {
  senti: 'https://sentivox.sakshamjoshi.com/about',
  github: 'https://github.com/W0nder0fy0u',
  linkedin: 'https://www.linkedin.com/in/subham-tiwari-ab38971b4/',
  email: 'mailto:subhamt958@gmail.com',
  resume: '/SUBHAM_TIWARI_resume.pdf',
  credly: 'https://www.credly.com/badges/3e3880f1-977d-428e-a300-b374c5de635a/public_url',
};

export type Category = 'Cloud & Systems' | 'AI & Backend' | 'Web & Product';
export interface Project {
  name: string;
  category: Category;
  description: string;
  stack: string[];
  highlights: string[];
  status: string;
  source?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    name: 'AWS Linux Deployment', category: 'Cloud & Systems', status: 'Built',
    description: 'A GitHub Actions workflow that deploys a containerized Python backend to EC2.',
    stack: ['AWS EC2', 'S3', 'IAM', 'CloudWatch', 'Docker', 'GitHub Actions', 'Bash'],
    highlights: ['Provisioned EC2 with a Bash setup script and configured IAM roles and S3.', 'Automated Docker builds and deployments on code pushes.', 'Used CloudWatch logs to troubleshoot deployment and configuration issues.'],
  },
  {
    name: 'Linux Diagnostic Tool', category: 'Cloud & Systems', status: 'GitHub',
    description: 'Lightweight Linux system monitoring in pure C, without external dependencies.',
    stack: ['C', 'Linux', '/proc', '/sys', 'Valgrind'],
    highlights: ['Reports CPU, memory, disk I/O, network, PCI devices, temperature, SMART health and interrupts.', 'Used Valgrind to check memory use.', 'Supports multiple distributions including Arch, Ubuntu, Fedora and RHEL.'],
    source: links.github + '/linux-diagnostic-tool',
  },
  {
    name: 'LoanSpark', category: 'AI & Backend', status: 'Prototype',
    description: 'A loan underwriting prototype trained on synthetic applications. It uses a local language model to explain risk estimates.',
    stack: ['FastAPI', 'Python', 'scikit-learn', 'SQLite', 'Ollama', 'Docker', 'AWS EC2'],
    highlights: ['Trained Gradient Boosting and Random Forest models with engineered financial and behavioral features.', 'Integrated Mistral locally via Ollama for risk explanations and corrected a model probability bug.', 'Containerized the service and deployed it to AWS EC2 using GitHub Actions.'],
    source: links.github + '/LoanSpark',
  },
  {
    name: 'Senti-Vox', category: 'AI & Backend', status: 'Web app',
    description: 'Multilingual sentiment and emotion analysis platform, with an API and speech-to-text pipeline.',
    stack: ['Python', 'Wink NLP', 'Supabase', 'Render', 'Vercel', 'Vosk'],
    highlights: ['Led the AI architecture for a six-person Smart India Hackathon team and defined a shared JSON output contract.', 'Designed a five-stage NLP pipeline, with GoEmotions planned internally and a simplified dashboard view.', 'Collected and cleaned datasets, created team guides and integrated Vosk speech-to-text.'],
    live: links.senti, source: links.github + '/SentiVox',
  },
  {
    name: 'Arch Linux Automation', category: 'Cloud & Systems', status: 'GitHub',
    description: 'Linux desktop automation with wallpaper-driven theming, command-line utilities and a customized daily-driver environment.',
    stack: ['Bash', 'Python', 'systemd', 'pywal', 'Hyprland'],
    highlights: ['Automated theming for i3, rofi, terminator, picom, Xresources and LightDM.', 'Built a Python TUI and customized Waybar, Wofi, live wallpapers and SDDM.', 'Diagnosed Bluetooth kernel and external-monitor hardware issues.'],
    source: links.github + '/arch-pywal-rice',
  },
  {
    name: 'PoolForge', category: 'Cloud & Systems', status: 'MCA project',
    description: 'A dashboard for distributing model training across laptops. Each machine holds a portion of the model.',
    stack: ['Python','PyTorch','FastAPI','Docker'],
    highlights: ['A coordinator manages the pool. Agents run the assigned layers and pass intermediate results between machines.', 'The dashboard tracks loss, memory and traffic. Network time is the trade-off for fitting a larger model across multiple devices.'],
    source: links.github + '/POOL_FORGE',
  },
  {
    name: 'CabindaBazar', category: 'Web & Product', status: 'Web project',
    description: 'Portuguese and English e-commerce marketplace tailored to Cabinda, Angola, with local currency pricing.',
    stack: ['TypeScript', 'Supabase', 'Backblaze B2'],
    highlights: ['Aligned mock data and Supabase types, connected real order creation and added upload error feedback.', 'Fixed database category permissions and built an admin category management feature.'],
  },
  {
    name: 'prepAI', category: 'AI & Backend', status: 'GitHub',
    description: 'Current-affairs learning system that summarizes news, classifies topics and generates examination practice questions.',
    stack: ['Python', 'BeautifulSoup4', 'Selenium', 'NLP'],
    highlights: ['Separated news ingestion, NLP, quiz generation and database layers.', 'Designed for UPSC, SSC, CDS and PCS learners.'],
    source: links.github + '/prepAI',
  },
  {
    name: 'College Timetable Generator', category: 'AI & Backend', status: 'Academic project',
    description: 'Timetable generation system combining service APIs, machine learning and persistent data storage.',
    stack: ['Flask', 'FastAPI', 'scikit-learn', 'SQLAlchemy'],
    highlights: ['Combined Flask and FastAPI services with a Random Forest model and SQLAlchemy persistence.'],
  },
  {
    name: 'Automated AI Video Pipeline', category: 'AI & Backend', status: 'In progress',
    description: 'Local bilingual video-generation workflow using LLMs, speech tools and programmatic media processing.',
    stack: ['Python', 'Ollama', 'Mistral', 'FFmpeg', 'Whisper', 'Coqui TTS'],
    highlights: ['Configured a local 4-bit Mistral environment and corrected model storage via systemd.', 'Replaced unreliable LLM timing with deterministic proportional calculations.'],
  },
];

export const skills = [
  { title: 'Cloud & DevOps', items: ['AWS EC2, S3, IAM, CloudWatch', 'Docker', 'CI/CD · GitHub Actions', 'Render · Vercel'] },
  { title: 'Linux & Systems', items: ['Linux / Arch / Fedora', 'Bash · systemd', 'Hyprland · /proc · /sys', 'Valgrind · ARM/x86 · WSL'] },
  { title: 'Backend & Data', items: ['FastAPI · Flask · REST APIs', 'Pydantic · SQLAlchemy', 'SQLite · PostgreSQL · Supabase', 'Async endpoints · Backblaze B2'] },
  { title: 'Languages & Frontend', items: ['Python · C · Bash', 'TypeScript', 'Tailwind CSS · HTML · CSS'] },
  { title: 'AI & Machine Learning', items: ['scikit-learn · NLP · Hugging Face', 'Ollama · Mistral · LLaMA · DeepSeek', 'Wink NLP · OpenRouter', 'Whisper · Vosk · Coqui TTS'] },
  { title: 'AI-assisted coding & automation', items: ['Prompt engineering · AI-assisted coding', 'Git · GitHub · Jupyter', 'Playwright · Selenium · BeautifulSoup', 'FFmpeg · PyMuPDF · Tesseract OCR', 'Cursor · Claude Code · GitHub Copilot'] },
];
