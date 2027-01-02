// All page content lives here. Edit this file to update the site.
import type { Certification, Experience, Project, Resume, SkillGroup } from '../types';

export const profile = {
  name: 'Aniket Ojha',
  role: 'Software Developer · AI/ML Engineer',
  intro: 'Software Developer & AI/ML Engineer',
  headline: 'I build reliable software and practical AI applications.',
  // Shown on the homepage, directly after the role in bold.
  summary:
    'building reliable applications with AI. Currently an AI/ML Engineer Intern at Saanvika, and a final-year Computer Science (AI) student at KL University, graduating in 2027.',
  location: 'Hyderabad, India',
  email: 'aniketojha2805@gmail.com',
  github: 'https://github.com/aniketojha-dev',
  linkedin: 'https://www.linkedin.com/in/aniket-ojha-ao111',
};

// To switch on a resume, put its PDF in /public and set `file` to its path.
export const resumes: Resume[] = [
  { id: 'general', title: 'General Resume', detail: 'Overall professional profile', file: '/Aniket Ojha Resume.pdf' },
  { id: 'sde', title: 'SDE Resume', detail: 'Software Development Engineering' },
  { id: 'aiml', title: 'AI/ML Resume', detail: 'Artificial Intelligence and Machine Learning' },
];

// Coding profile numbers as of December 2026. Refresh them when they change.
export const stats = [
  { value: '9.55', label: 'CGPA out of 10' },
  { value: 'Knight', label: 'LeetCode achievement' },
  { value: '600+', label: 'LeetCode problems' },
  { value: '2★', label: 'CodeChef rating' },
];

export const pages = [
  { path: '/', label: 'About Me' },
  { path: '/projects', label: 'Projects' },
  { path: '/skills', label: 'Skills' },
  { path: '/experience', label: 'Experience' },
  { path: '/certificates', label: 'Certificates' },
  { path: '/contact', label: 'Contact' },
];

export const projects: Project[] = [
  {
    title: 'ORBIT-X',
    slug: 'orbit-x',
    screenshot: { src: '/projects/orbit-x.jpg', alt: 'ORBIT-X change map of the Navi Mumbai airport site, with changed regions highlighted' },
    tags: ['AI/ML'],
    featured: true,
    flow: ['Choose an area and two dates', 'Search Sentinel-2 and Landsat imagery', 'Run a background analysis job', 'Map the land changes'],
    kind: 'Team capstone',
    description:
      'Satellite change-detection platform that maps how land changes in a chosen area between two dates.',
    highlights: [
      'FastAPI backend with JWT auth, isolated workspaces and a job queue that survives restarts',
      'Sentinel-2 and Landsat search through Microsoft Planetary Computer, with date and cloud filters',
      'Backend, frontend and end-to-end tests, with automatic checks on GitHub',
    ],
    tech: ['React', 'FastAPI', 'SQLAlchemy', 'Rasterio', 'NumPy', 'MapLibre GL', 'Tailwind CSS', 'Docker'],
    demo: 'https://orbitx-kappa.vercel.app/',
    demoNote: 'The demo runs on free hosting and can take about a minute to wake up.',
    github: 'https://github.com/aniketojha-dev/ORBIT-X-Capstone-Project-',
  },
  {
    title: 'MyDocReader',
    slug: 'mydocreader',
    screenshot: { src: '/projects/mydocreader.jpg', alt: 'MyDocReader home page showing an answer with two cited sources' },
    tags: ['AI/ML'],
    flow: ['Load a PDF, Word or text file', 'Create embeddings in the browser', 'Search for relevant passages', 'Generate a cited answer with an LLM'],
    kind: 'Personal project',
    description:
      'Document assistant that runs in the browser. Ask questions about PDF, Word or text files and get cited answers.',
    highlights: [
      'Client-side RAG pipeline: files never leave the browser',
      'In-browser embeddings for sub-500 ms semantic search',
    ],
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Transformers.js', 'IndexedDB', 'Groq', 'OpenRouter'],
    github: 'https://github.com/aniketojha-dev/MyDocReader',
    demo: 'https://my-doc-reader-seven.vercel.app/',
  },
  {
    title: 'NewsVerify',
    slug: 'newsverify',
    screenshot: { src: '/projects/newsverify.jpg', alt: 'NewsVerify result marked verified, with 90% confidence and three sources' },
    tags: ['AI/ML'],
    flow: ['Submit a claim', 'Retrieve matches with FAISS and SQLite', 'Score confidence, with web fallback', 'Return structured sources'],
    kind: 'Personal project',
    description:
      'News verification system that checks claims against a curated knowledge base of 1,000+ events, with LLM fallback.',
    highlights: [
      'Hybrid FAISS and SQLite retrieval with confidence scoring',
      'Live web search fallback with structured source references',
    ],
    tech: ['React', 'FastAPI', 'FAISS', 'SQLite', 'scikit-learn', 'OpenRouter'],
    github: 'https://github.com/aniketojha-dev/NewsVerify',
    demo: 'https://newsverify-i7bo.onrender.com/',
    demoNote: 'Free hosting: the demo can take about a minute to wake up.',
  },
];

export const experience: Experience[] = [
  {
    role: 'AI/ML Engineer Intern',
    company: 'Saanvika Software Solution, Hyderabad',
    period: 'Dec 2026 – Present',
    points: [
      'Contributing to three AI/ML projects: AI in Infra (DMRC), AI Pooja Assistant and AI Stock Assistant',
      'Designing and building AI-driven features for infrastructure, devotional and stock-market applications',
    ],
  },
  {
    role: 'ServiceNow Virtual Intern',
    company: 'ServiceNow University, SmartBridge, AICTE',
    period: 'Apr 2026',
    points: [
      'Automated simulated business workflows with Flow Designer and Agentic AI, cutting manual steps by about 40%',
      'Configured platform administration features in line with ITSM best practices',
    ],
    certificate: '/certificates/ServiceNow Internship.png',
  },
  {
    role: 'AI/ML Virtual Intern',
    company: 'EduSkills, AWS Academy, AICTE',
    period: 'Apr 2025 – Jun 2025',
    points: [
      'Trained and evaluated classification models with Scikit-Learn and Pandas, reaching 85%+ accuracy',
      'Deployed ML inference pipelines on AWS (EC2, S3, SageMaker) during a 10-week program',
    ],
    certificate: '/certificates/AI-ML Internship.png',
  },
];

export const skills: SkillGroup[] = [
  { title: 'Programming languages', items: ['Python', 'Java', 'C', 'JavaScript', 'TypeScript'] },
  { title: 'Core computer science', items: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'] },
  { title: 'AI/ML fundamentals', items: ['Machine Learning', 'Deep Learning', 'Neural Networks', 'NLP', 'Model Evaluation'] },
  { title: 'Deep learning and computer vision', items: ['PyTorch', 'TensorFlow', 'Hugging Face Transformers', 'OpenCV', 'YOLO'] },
  { title: 'Generative AI', items: ['LLMs', 'RAG', 'Prompt Engineering', 'Embeddings', 'LangChain', 'LangGraph', 'AI Agents'] },
  { title: 'ML and data libraries', items: ['NumPy', 'Pandas', 'Scikit-learn', 'Matplotlib'] },
  { title: 'Backend development', items: ['FastAPI', 'REST APIs', 'JWT Authentication'] },
  { title: 'Frontend development', items: ['HTML', 'CSS', 'React', 'Next.js'] },
  { title: 'Databases and vector stores', items: ['SQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'FAISS', 'ChromaDB'] },
  { title: 'Deployment and tools', items: ['AWS (EC2, S3, SageMaker)', 'Docker', 'CI/CD', 'Git', 'GitHub', 'Vercel', 'Render', 'Ollama'] },
];

export const semesters = [9.3, 9.05, 9.58, 9.61, 10];

export const education = [
  { title: 'B.Tech, Computer Science and Engineering (AI)', place: 'KL University, Hyderabad', period: '2023 – 2027' },
  { title: 'Intermediate', place: 'Resonance Junior College, Hyderabad', period: '2021 – 2023' },
  { title: 'Schooling', place: 'TIME School, Hyderabad', period: '2021' },
];

export const certifications: Certification[] = [
  { title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', image: '/certificates/AWS Cloud Practitioner.png' },
  { title: 'MongoDB Associate Developer', issuer: 'MongoDB', image: '/certificates/MongoDB Certificate.png' },
  { title: 'Certified Ethical Hacker (CEH)', issuer: 'EC-Council', image: '/certificates/CEH Certificate.png' },
  { title: 'Advanced Automation Professional', issuer: 'Automation Anywhere', image: '/certificates/Automation Anywhere.png' },
  { title: 'Prompt Engineering', issuer: 'NVIDIA', image: '/certificates/Prompt Engineering.png' },
  { title: 'RAG Agents', issuer: 'NVIDIA', image: '/certificates/NVIDIA RAG.png' },
  { title: 'Agentic AI Applications', issuer: 'NVIDIA', image: '/certificates/NVIDIA LLM.png' },
  { title: 'Technology Job Simulation', issuer: 'Deloitte', image: '/certificates/Delloite.png' },
  { title: 'AI for Business: AI 101 Fundamentals', issuer: 'Udemy', image: '/certificates/Udemy.png' },
  { title: 'Campus Drive Participation', issuer: 'GrabOn', image: '/certificates/GrabOn.png' },
];
