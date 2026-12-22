export const profile = {
  name: 'Smruthi Sundar',
  role: 'Software engineer · Frontend & AI',
  location: 'Charlotte, NC',
  phone: '+1 (704) 241-0208',
  email: 'sundarsmruthi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/smruthi-s-67970526a/',
  github: 'https://github.com/ssunda24-droid',
  intro: 'I’m a software engineer who loves making complex things feel simple. I build polished, accessible interfaces and explore how AI can make everyday tools more useful.',
};

export const projects = [
  {
    number: '01', title: 'JobFit RAG', category: 'AI · RAG · Streamlit', year: '2026',
    description: 'A grounded resume and job matching assistant that finds relevant evidence, evaluates requirements, and explains where a candidate stands.',
    highlights: ['SUPPORTED / PARTIAL / MISSING classification', 'Deterministic match scoring', 'Resume evidence retrieval'],
    stack: ['LangChain', 'ChromaDB', 'Hugging Face', 'Groq'], url: 'https://jobfit-rag-omega.vercel.app/', tone: 'lavender', mark: 'JF',
  },
  {
    number: '02', title: 'Modular NotebookLM Clone', category: 'Generative AI · RAG', year: '2026',
    description: 'A multi-workspace research companion for chatting with documents, finding cited answers, and generating useful study materials.',
    highlights: ['PDF, TXT, PPTX & URL ingestion', 'Isolated notebook workspaces', 'Cited chat, reports, summaries & quizzes'],
    stack: ['Python', 'Pinecone', 'FastEmbed', 'Gradio'], url: 'https://notebooklm-clone-phvp.onrender.com/', tone: 'peach', mark: 'NLM',
  },
  {
    number: '03', title: 'Freelance Designer Portfolio', category: 'Frontend · Client work', year: '2026',
    description: 'A responsive portfolio site for a designer, translating a creative brief into reusable, carefully considered interface components.',
    highlights: ['Responsive page layouts', 'Reusable React components', 'Design-led implementation'],
    stack: ['React', 'JavaScript', 'CSS'], url: 'https://ishitatrihan.com/', tone: 'mint', mark: 'ID',
  },
  {
    number: '04', title: 'Cardiovascular Disease Prediction', category: 'Machine learning · Health', year: '2023',
    description: 'An interactive prediction app backed by an analysis of five cardiovascular datasets and a comparison of classical ML models.',
    highlights: ['Cleaned and combined five datasets', 'Compared five classification models', 'Gradient Boosting performed best'],
    stack: ['Python', 'Scikit-learn', 'Streamlit'], url: 'https://smruthi30-mlapp-heartt2-kder44.streamlit.app/', tone: 'blue', mark: '♥',
  },
];

export const journey = {
  company: 'Comcast',
  location: 'Chennai, India',
  dates: 'Jan 2024 — Jul 2026',
  summary: 'I joined as an intern and grew into a Software Development Engineer 2, working on the portal customer service agents use every day to handle checkout, subscriptions, and customer accounts.',
  roles: [
    { title: 'Development Intern', dates: 'Jan 2024 — Jul 2024' },
    { title: 'Software Development Engineer 1', dates: 'Jul 2024 — Mar 2026' },
    { title: 'Software Development Engineer 2', dates: 'Apr 2026 — Jul 2026' },
  ],
  highlights: [
    { icon: 'boxes', tone: 'sun', title: 'Building the component library', text: 'Built 25+ reusable React components, backed by Jest and React Testing Library tests, so new agent workflows came together from shared, reliable pieces.' },
    { icon: 'migrate', tone: 'sky', title: 'Moving agents to a new portal', text: 'Helped migrate agents off a legacy portal onto a modern one, which increased agent adoption by 30%.' },
    { icon: 'code', tone: 'rose', title: 'Leading the TypeScript migration', text: 'Drove the move from JavaScript to TypeScript and reviewed merge requests to keep the codebase safe and easy to change.' },
  ],
};

export const education = [
  { school: 'University of North Carolina at Charlotte', degree: 'M.S. in Computer Science', detail: 'Expected May 2028', place: 'Charlotte, NC' },
  { school: 'SASTRA University', degree: 'B.S. in Information and Communication Technology', detail: 'CGPA 7.8 · Aug 2024', place: 'Tamil Nadu, India' },
];

export const skills = [
  { label: 'Languages', items: ['Python', 'JavaScript', 'C++', 'SQL', 'HTML5', 'CSS3'] },
  { label: 'Frameworks & libraries', items: ['React', 'Node.js', 'Streamlit', 'Jest', 'React Testing Library', 'Tailwind CSS'] },
  { label: 'Tools & platforms', items: ['Git', 'GitHub', 'Jenkins', 'Jira'] },
  { label: 'Data & APIs', items: ['REST APIs', 'Axios / Fetch', 'JSON', 'HTTP', 'SQL basics'] },
];

export const focus = [
  { title: 'Frontend engineering', icon: 'layout', tone: 'sun', text: 'Reusable React components, clean state management, and interfaces that stay fast and accessible as they grow.' },
  { title: 'Applied AI', icon: 'sparkles', tone: 'sky', text: 'Retrieval-augmented tools that ground answers in real sources and explain their reasoning instead of guessing.' },
  { title: 'Quality & craft', icon: 'flask', tone: 'rose', text: 'Testing with Jest and React Testing Library, careful reviews, and migrations that leave code easier to change.' },
];

export const stats = [
  { value: '25+', label: 'reusable React components shipped', tone: 'sun' },
  { value: '30%', label: 'higher adoption after a portal migration', tone: 'sky' },
  { value: '2.5 yrs', label: 'building enterprise tools at Comcast', tone: 'rose' },
  { value: '4', label: 'side projects live on the web', tone: 'leaf' },
];
