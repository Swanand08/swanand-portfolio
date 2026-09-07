export interface Project {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  story: string;
  problem: string;
  solution: string;
  architecture: string;
  features: string[];
  technologies: string[];
  role: string;
  github?: string;
  liveDemo?: string;
  visual?: string;
}

export const projects: Project[] = [
  {
    id: 'launchpad-ai',
    label: '01 / BUILDING SYSTEMS',
    title: 'LaunchPad AI',
    subtitle: 'A multi-agent startup builder and RAG engine.',
    story: 'What happens when a startup idea needs more than one AI conversation?',
    problem: 'Multiple agents are only useful if they work with reliable context.',
    solution:
      'Designed an 8-agent LangGraph pipeline where specialized agents handle research, product, architecture, engineering, QA, finance, marketing, and investor relations. Built a RAG system to ground all agents in reliable context.',
    architecture:
      'Startup Idea → 8 Specialized Agents → Shared RAG Context → Structured Outputs → Startup Plan, Architecture, Financial Model, PDF Report',
    features: [
      'SSE streaming for real-time responses',
      'JWT authentication',
      'RAG grounding with ChromaDB',
      'PDF report generation',
      'Multi-agent orchestration',
    ],
    technologies: ['Python', 'FastAPI', 'LangGraph', 'Next.js', 'ChromaDB', 'RAG'],
    role: 'Full-Stack Engineer',
    github: 'https://github.com/Swanand08/Launchpad-AI-Multi-Agent-Startup-Builder',
    visual: '/images/launchpad%20ai.png',
  },
  {
    id: 'gurukul-ai',
    label: '02 / BUILDING FOR LEARNING',
    title: 'Gurukul AI',
    subtitle: 'An adaptive AI study companion.',
    story:
      'After exploring AI systems that could generate answers, the next question was more interesting: could AI adapt to how someone actually learns?',
    problem:
      'Traditional learning systems treat all students the same. Effective learning requires adaptation.',
    solution:
      'Built a system using the Ebbinghaus forgetting curve and adaptive questioning with six chained Claude API calls to identify misconceptions, adapt question difficulty, structure learning, and track topic mastery.',
    architecture:
      'Learn → Answer → Detect Misconception → Adapt Difficulty → Review Later → Measure Mastery',
    features: [
      'Adaptive difficulty scaling',
      'Misconception detection',
      'Ebbinghaus curve integration',
      'Bloom\'s Taxonomy progression',
      'Real-time learning analytics',
    ],
    technologies: ['Python', 'Claude API', 'React', 'D3.js'],
    role: 'Full-Stack Engineer',
    github: 'https://github.com/Swanand08/gurukul-ai',
    visual: '/images/gurukul%20ai%20.jpeg',
  },
  {
    id: 'mednav',
    label: '03 / BUILDING WITH PEOPLE',
    title: 'MedNav',
    subtitle: 'An AI healthcare navigation and cost estimation platform.',
    story: 'Not every product is built alone.',
    problem:
      'Patients struggle to navigate healthcare costs and find appropriate medical procedures.',
    solution:
      'Worked with two teammates on a hackathon project focused on frontend and UI/UX. Built a system that extracts intent from symptoms, identifies procedures, estimates costs, and ranks hospitals.',
    architecture:
      'Symptoms → AI Intent Extraction → Procedure → Cost Estimate → Hospital Ranking',
    features: [
      'Symptom-based navigation',
      'Real-time cost estimation',
      'Hospital ranking and comparison',
      'Emergency SOS interface',
      'Multi-language support',
    ],
    technologies: ['React', 'Tailwind', 'FastAPI', 'Gemini API'],
    role: 'Frontend & UI/UX Engineer (3-person team)',
    github: 'https://github.com/Swanand08/Med-Nav',
    visual: '/images/mednav.png',
  },
];
