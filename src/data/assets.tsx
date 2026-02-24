// Centralized asset management system for portfolio website
export interface AssetMapping {
  id: string;
  url: string;
  alt: string;
  category: 'education' | 'experience' | 'project' | 'skill' | 'general';
  tags?: string[];
}

// Centralized image mappings
export const ASSETS: Record<string, AssetMapping> = {
  // Skill Assets
  'skill_strategy': {
    id: 'skill_strategy',
    url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=200&fit=crop',
    alt: 'Product Strategy & Roadmapping',
    category: 'skill',
    tags: ['strategy', 'planning', 'roadmap']
  },
  'skill_ux': {
    id: 'skill_ux',
    url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&h=200&fit=crop',
    alt: 'UX Design & Prototyping',
    category: 'skill',
    tags: ['ux', 'design', 'prototyping']
  },
  'skill_research': {
    id: 'skill_research',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
    alt: 'User Research & Analytics',
    category: 'skill',
    tags: ['research', 'analytics', 'data']
  },
  'skill_agile': {
    id: 'skill_agile',
    url: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop',
    alt: 'Agile Development & Scrum',
    category: 'skill',
    tags: ['agile', 'scrum', 'development']
  },
  'skill_data': {
    id: 'skill_data',
    url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=200&h=200&fit=crop',
    alt: 'Data Analysis & A/B Testing',
    category: 'skill',
    tags: ['data', 'analysis', 'testing']
  },

  // General/Profile Assets
  'profile_main': {
    id: 'profile_main',
    url: 'https://www.dropbox.com/scl/fi/450p9vg6jt8xg6q3ccaby/picture.jpg?rlkey=2jv1flid25kjgjrs992oyz1q1&st=kr1fsyuj&raw=1',
    alt: 'Debangee Das Profile Picture',
    category: 'general',
    tags: ['profile', 'photo', 'main']
  }
};

// Helper functions for asset management
export const getAsset = (id: string): AssetMapping | undefined => {
  return ASSETS[id];
};

export const getAssetUrl = (id: string): string => {
  const asset = ASSETS[id];
  return asset ? asset.url : '';
};

export const getAssetsByCategory = (category: AssetMapping['category']): AssetMapping[] => {
  return Object.values(ASSETS).filter(asset => asset.category === category);
};

export const getAssetsByTag = (tag: string): AssetMapping[] => {
  return Object.values(ASSETS).filter(asset => asset.tags?.includes(tag));
};

// Fallback images for different categories
export const FALLBACK_IMAGES = {
  education: 'https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=200&h=200&fit=crop',
  experience: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop',
  project: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop',
  skill: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=200&h=200&fit=crop',
  general: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=200&fit=crop'
};

export const getAssetWithFallback = (id: string, category: AssetMapping['category']): string => {
  const asset = getAsset(id);
  if (asset && asset.url) {
    return asset.url;
  }
  return FALLBACK_IMAGES[category];
};