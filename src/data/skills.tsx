export interface Skill {
  id: number;
  icon: string;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  experience: string;
  proficiency: number; // 1-100
  categories: string[];
  relatedTechnologies ?: string[];
}

export const SKILLS_DATA: Skill[] = [
  {
    id: 1,
    icon: '📈',
    title: 'Product Strategy',
    subtitle: 'Strategic Vision',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=200&fit=crop',
    description: 'Strategic product planning, market analysis, and long-term vision development for successful product outcomes.',
    experience: '4+ years',
    proficiency: 92,
    categories: ['Strategy', 'Planning', 'Leadership'],
    relatedTechnologies: ['ProductPlan', 'Aha!', 'Roadmunk', 'Miro', 'Notion', 'SWOT Analysis']
  },
  {
    id: 2,
    icon: '📝',
    title: 'PRDs & Requirements',
    subtitle: 'Documentation',
    image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=200&h=200&fit=crop',
    description: 'Writing comprehensive Product Requirements Documents and managing stakeholder requirements.',
    experience: '5+ years',
    proficiency: 95,
    categories: ['Documentation', 'Requirements', 'Communication'],
    relatedTechnologies: ['Confluence', 'Notion', 'Coda', 'Google Docs', 'Jira', 'Azure DevOps']
  },
  {
    id: 3,
    icon: '🗺️',
    title: 'Roadmapping & Prioritization',
    subtitle: 'Strategic Planning',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
    description: 'Building product roadmaps and prioritizing features based on impact, effort, and strategic alignment.',
    experience: '4+ years',
    proficiency: 90,
    categories: ['Strategy', 'Planning', 'Prioritization'],
    relatedTechnologies: ['ProductPlan', 'Aha!', 'Roadmunk', 'RICE Framework', 'Kano Model', 'MoSCoW']  
  },
  {
    id: 4,
    icon: '🤖',
    title: 'RAG / LLM & Agentic AI',
    subtitle: 'AI Innovation',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=200&h=200&fit=crop',
    description: 'Implementing Retrieval-Augmented Generation systems and building AI agents with large language models.',
    experience: '2+ years',
    proficiency: 85,
    categories: ['AI/ML', 'Development', 'Innovation'],
    relatedTechnologies: ['OpenAI', 'LangChain', 'Vector DBs', 'Hugging Face', 'Python', 'RAG Frameworks']
  },
  {
    id: 5,
    icon: '🏗️',
    title: 'Big Data / Data Engineering',
    subtitle: 'Data Infrastructure',
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?w=200&h=200&fit=crop',
    description: 'Building scalable data pipelines and managing large-scale data processing systems.',
    experience: '3+ years',
    proficiency: 82,
    categories: ['Data Engineering', 'Infrastructure', 'Analytics'],
    relatedTechnologies: ['Apache Spark', 'Kafka', 'Airflow', 'AWS', 'Snowflake', 'Databricks']
  },
  {
    id: 6,
    icon: '🗄️',
    title: 'SQL & Databases',
    subtitle: 'Data Management',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=200&h=200&fit=crop',
    description: 'Advanced SQL queries, database design, and data modeling for complex business requirements.',
    experience: '6+ years',
    proficiency: 90,
    categories: ['Database', 'Analytics', 'Backend'],
    relatedTechnologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Snowflake', 'BigQuery']
  },
  {
    id: 7,
    icon: '🎨',
    title: 'UX & Prototyping (Figma)',
    subtitle: 'Design Excellence',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&h=200&fit=crop',
    description: 'User experience design, rapid prototyping, and creating pixel-perfect designs using Figma.',
    experience: '5+ years',
    proficiency: 88,
    categories: ['Design', 'UX', 'Prototyping'],
    relatedTechnologies: ['Figma', 'Sketch', 'Adobe XD', 'InVision', 'Principle', 'Framer']
  },
  {
    id: 8,
    icon: '👥',
    title: 'Cross-functional Leadership',
    subtitle: 'Team Management',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop',
    description: 'Leading diverse teams across engineering, design, and business functions to deliver successful products.',
    experience: '4+ years',
    proficiency: 87,
    categories: ['Leadership', 'Management', 'Communication'],
    relatedTechnologies: ['Slack', 'Microsoft Teams', 'Zoom', 'Asana', 'Monday.com', 'Notion']
  },
  {
    id: 9,
    icon: '💻',
    title: 'Full-stack Software Engineering',
    subtitle: 'Technical Expertise',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=200&h=200&fit=crop',
    description: 'End-to-end software development from frontend interfaces to backend systems and databases.',
    experience: '6+ years',
    proficiency: 85,
    categories: ['Development', 'Frontend', 'Backend'],
    relatedTechnologies: ['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Docker']
  },
  {
    id: 10,
    icon: '📊',
    title: 'Data Analytics & Dashboards',
    subtitle: 'Business Intelligence',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop',
    description: 'Creating actionable insights through data analysis and building comprehensive business dashboards.',
    experience: '5+ years',
    proficiency: 86,
    categories: ['Analytics', 'Data Visualization', 'Business Intelligence'],
    relatedTechnologies: ['Tableau', 'Power BI', 'Looker', 'Google Analytics', 'Mixpanel', 'Amplitude']
  }
];

// Skills for carousel display (simplified format with icons)
export const SKILLS_FOR_CAROUSEL = SKILLS_DATA.map(skill => ({
  id: skill.id,
  title: skill.title,
  subtitle: skill.subtitle,
  image: skill.image,
  description: skill.description,
  icon: skill.icon
}));

// Skill categories for filtering
export const SKILL_CATEGORIES = {
  'Research': 'User Research & Analysis',
  'Analytics': 'Data & Analytics',
  'UX': 'User Experience Design',
  'Strategy': 'Product Strategy',
  'Planning': 'Strategic Planning',
  'Leadership': 'Team Leadership',
  'Design': 'Design & Prototyping',
  'Prototyping': 'Rapid Prototyping',
  'Management': 'Project Management',
  'Agile': 'Agile Methodologies',
  'Data Science': 'Data Science & ML',
  'Growth': 'Growth & Optimization'
} as const;