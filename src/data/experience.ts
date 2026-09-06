export interface Experience {
  id: string;
  title: string;
  company?: string;
  description: string;
  problem: string;
  technologies: string[];
  role: string;
}

export const experiences: Experience[] = [
  {
    id: 'optifocus',
    title: 'Pupillary Distance Measurement',
    company: 'Optifocus',
    role: 'Software Engineer',
    description:
      'Can a phone camera measure pupillary distance accurately enough to become a useful product feature?',
    problem:
      'Developing a real-world computer vision feature for a startup application required precision and practical implementation challenges.',
    technologies: ['Python', 'OpenCV', 'MediaPipe', 'Computer Vision'],
  },
  {
    id: 'iit-bombay',
    title: 'Early Detection of Diabetic Foot Using Thermography and Image Processing',
    company: 'IIT Bombay',
    role: 'Research Collaborator',
    description:
      'Explored research beyond product building. Worked on preprocessing, ROI segmentation, multi-domain feature extraction, and severity classification.',
    problem:
      'Developing robust image processing techniques for medical diagnosis required understanding both the domain and the technology.',
    technologies: ['MATLAB', 'Image Processing', 'Feature Extraction', 'Thermography'],
  },
];
