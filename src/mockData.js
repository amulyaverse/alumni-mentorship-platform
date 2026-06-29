export const initialMentors = [
  {
    id: 'm1',
    name: 'Sarah Chen',
    domain: 'Software Engineering',
    experience: '8 years',
    bio: 'Senior Full Stack Developer at TechCorp. Passionate about system architecture, React, and helping juniors level up their careers.',
    availability: ['Monday 5PM-7PM', 'Wednesday 6PM-8PM'],
    avatar: 'https://i.pravatar.cc/150?u=sarah',
    company: 'TechCorp'
  },
  {
    id: 'm2',
    name: 'David Rodriguez',
    domain: 'Product Management',
    experience: '12 years',
    bio: 'Former founder, now Lead PM at InnovateInc. I specialize in 0-1 product development, Agile methodologies, and user-centric design.',
    availability: ['Tuesday 10AM-12PM', 'Friday 2PM-4PM'],
    avatar: 'https://i.pravatar.cc/150?u=david',
    company: 'InnovateInc'
  },
  {
    id: 'm3',
    name: 'Aisha Patel',
    domain: 'Data Science',
    experience: '5 years',
    bio: 'Data Scientist focused on NLP and LLMs. Happy to chat about breaking into data science, interview prep, and machine learning concepts.',
    availability: ['Thursday 6PM-9PM', 'Saturday 10AM-12PM'],
    avatar: 'https://i.pravatar.cc/150?u=aisha',
    company: 'DataSolutions'
  },
  {
    id: 'm4',
    name: 'James Wilson',
    domain: 'UX/UI Design',
    experience: '10 years',
    bio: 'Award-winning UX designer. I can review your portfolio, discuss design systems, and help you understand user psychology.',
    availability: ['Monday 1PM-3PM', 'Thursday 1PM-3PM'],
    avatar: 'https://i.pravatar.cc/150?u=james',
    company: 'DesignStudio'
  }
];

export const initialPosts = [
  {
    id: 'p1',
    author: 'Alex (Student)',
    title: 'How to prepare for system design interviews?',
    content: 'I have an upcoming interview for a mid-level backend role. What are the best resources to study system design?',
    timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
    replies: [
      {
        id: 'r1',
        author: 'Sarah Chen (Alumni)',
        content: 'I highly recommend "Designing Data-Intensive Applications" by Martin Kleppmann. Also, practice drawing out architectures on a whiteboard!',
        timestamp: new Date(Date.now() - 86400000 * 1.5).toISOString()
      }
    ]
  },
  {
    id: 'p2',
    author: 'Maria (Student)',
    title: 'Transitioning from Engineering to Product Management',
    content: 'Is it common to switch from software engineering to product management? What skills should I focus on building?',
    timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
    replies: [
      {
        id: 'r2',
        author: 'David Rodriguez (Alumni)',
        content: 'Very common! The technical background is a huge advantage. Focus on developing user empathy, business strategy, and communication skills.',
        timestamp: new Date(Date.now() - 86400000 * 4).toISOString()
      }
    ]
  }
];
