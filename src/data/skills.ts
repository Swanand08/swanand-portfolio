export interface Skill {
  category: string;
  skills: string[];
  description: string;
}

export const skills: Skill[] = [
  {
    category: 'Generative AI',
    skills: ['LLMs', 'AI APIs', 'Prompt Engineering', 'Agentic AI'],
    description: 'Building intelligent systems that leverage cutting-edge AI models.',
  },
  {
    category: 'RAG Systems',
    skills: ['Embeddings', 'Vector Databases', 'ChromaDB', 'GraphRAG', 'Retrieval Pipelines'],
    description: 'Building systems that ground LLM responses in external knowledge.',
  },
  {
    category: 'Full-Stack Products',
    skills: ['React', 'Next.js', 'FastAPI', 'REST APIs', 'MySQL', 'SQLite'],
    description: 'Building end-to-end applications that users can interact with.',
  },
  {
    category: 'Computer Vision',
    skills: ['OpenCV', 'MediaPipe', 'Image Processing'],
    description: 'Extracting insights from visual data.',
  },
];
