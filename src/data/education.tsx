import type { EducationDetail } from '../components/ProjectContext';
import image_ed09e561039d12920cab972190a050db50461c20 from 'figma:asset/ed09e561039d12920cab972190a050db50461c20.png';

export const EDUCATION_DATA: EducationDetail[] = [
  {
    id: 1,
    degree: 'M.S. in Software Management',
    school: 'Carnegie Mellon University',
    period: 'Aug 2024 - Dec 2025',
    startDate: '2024-08-01',
    endDate: '2025-12-31',
    location: 'Mountain View, CA, USA',
    gpa: '3.97/4.0',
    logo: 'https://www.dropbox.com/scl/fi/7avm7fwd8mfh3wsbs4uhj/carnegie-mellon-university.png?rlkey=h7hss36rnvd0csag9rsvxlqfb&st=qeaauswa&dl=1&raw=1',
    description: 'Product Management focused on Software Products',
    courses: [
      'Product Management',
      'AI for PMs',
      'UX & HCI',
      'Information Security',
      'Business of Software',
      'Strategy & Marketing',
      'Metrics'
    ],
    activities: [
      'Teaching Assistant - Developing Blockchain Products',
      'Teaching Assistant - Foundations of Software Management', 
      'Teaching Assistant - Problem Discovery and Definition',
      'Graduate Student Council Member',
      'Tech Industry Speaker Series Organizer'
    ],
    category: 'education'
  },
  {
    id: 2,
    degree: 'B.E. in Electronics and Telecommunication',
    school: 'Jadavpur University',
    period: '2017 - 2021',
    startDate: '2017-07-01',
    endDate: '2021-06-30',
    location: 'Kolkata, India',
    gpa: '9.28/10',
    logo: 'https://www.dropbox.com/scl/fi/kp18hkcj70vttfeyna7js/julogo.jpg?rlkey=6lko2tua04hct7oq3e7k5osb0&st=39svw3jg&dl=1',
    description: 'First Class with Distinction in Electronics Engineering with focus on Machine Learning',
    courses: [
      'Machine Learning',
      'Image Processing',
      'Operating Systems',
      'Computer Architecture',
      'Signal Processing',
      'Digital Communications',
      'Data Structures & Algorithms',
      'Electronics Circuit Design',
      'Microprocessors & Microcontrollers',
      'Network Theory'
    ],
    activities: [
      'Graduated with First Class with Honors',
      'Technical Festival Organizing Committee',
      'Science Club Lead'
    ],
    category: 'education'
  }
];

export const CERTIFICATIONS_DATA = [
  {
    id: 1,
    name: 'Product Management Certification',
    issuer: 'Product School',
    year: '2024',
    logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=60&h=60&fit=crop',
    description: 'Comprehensive product management methodology and frameworks',
    skills: ['Product Strategy', 'User Research', 'Analytics', 'Roadmapping']
  },
  {
    id: 2,
    name: 'Machine Learning Specialist',
    issuer: 'Coursera',
    year: '2023',
    logo: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=60&h=60&fit=crop',
    description: 'Advanced machine learning algorithms and implementation',
    skills: ['Python', 'TensorFlow', 'Deep Learning', 'Neural Networks']
  },
  {
    id: 3,
    name: 'UX Design Fundamentals',
    issuer: 'Google UX Design',
    year: '2023',
    logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=60&h=60&fit=crop',
    description: 'Human-centered design principles and methodologies',
    skills: ['User Research', 'Prototyping', 'Figma', 'Design Thinking']
  },
  {
    id: 4,
    name: 'Agile Project Management',
    issuer: 'PMI',
    year: '2023',
    logo: 'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=60&h=60&fit=crop',
    description: 'Agile methodologies and project management best practices',
    skills: ['Scrum', 'Agile', 'Jira', 'Sprint Planning']
  }
];