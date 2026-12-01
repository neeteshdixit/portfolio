export const site = {
  name: 'Neetesh Kumar',
  role: 'Java Full Stack Developer | MERN Stack Developer | Problem Solver',
  email: 'dixitneetesh857@gmail.com',
  phone: '+91-9580390655',
  location: 'Jalaun, India',
  resumePath: '/Neetesh-Kumar-Resume.pdf',
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export const typingPhrases = [
  'Frontend Developer',
  'Java Full Stack Developer',
  'MERN Stack Developer',
  'Problem Solver',
];

export const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/neeteshdixit',
    icon: 'github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/neetesh-dixit-1849442a1/',
    icon: 'linkedin',
  },
  {
    label: 'LeetCode',
    href: 'https://leetcode.com/u/bkAUEv0rgo/',
    icon: 'leetcode',
  },
  {
    label: 'Gmail',
    href: 'mailto:dixitneetesh857@gmail.com',
    icon: 'gmail',
  },
];

export const aboutSummary =
  'Results-driven Computer Science undergraduate with experience in Full Stack Development using Java, React.js, Node.js, REST APIs, and database-driven applications. Passionate about backend engineering, scalable systems, and problem solving.';

export const education = {
  institution: 'ITM University Gwalior',
  degree: 'B.Tech CSE',
  duration: '2023 - 2027',
  gpa: '8.0',
};

export const skills = [
  {
    category: 'Languages',
    icon: 'languages',
    progress: 94,
    items: ['Java', 'JavaScript', 'C++'],
  },
  {
    category: 'Frontend',
    icon: 'frontend',
    progress: 90,
    items: ['React.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    icon: 'backend',
    progress: 88,
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    category: 'Database',
    icon: 'database',
    progress: 84,
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    category: 'Tools',
    icon: 'tools',
    progress: 86,
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    category: 'Core Concepts',
    icon: 'core',
    progress: 96,
    items: ['Data Structures & Algorithms', 'OOP', 'MVC Architecture', 'Authentication', 'API Integration'],
  },
];

export const experience = [
  {
    company: 'Dysank',
    role: 'Frontend Developer',
    duration: '4 Months',
    icon: 'laptop',
    bullets: [
      'Built responsive and interactive user interfaces for production web applications',
      'Developed reusable frontend components and maintained clean UI architecture',
      'Collaborated on API integration and cross-browser UI performance',
    ],
  },
  {
    company: 'Build Brand Factor',
    role: 'Freelance Developer',
    type: 'Freelance',
    icon: 'palette',
    bullets: [
      'Delivered custom, brand-aligned web experiences tailored to client goals',
      'Designed and implemented responsive frontend layouts with modern UI polish',
      'Managed end-to-end development, client iterations, and timely delivery',
    ],
  },
  {
    company: 'Prodigy Infotech',
    role: 'Full Stack Web Development Intern',
    type: 'Internship',
    icon: 'briefcase',
    bullets: [
      'Built responsive web applications',
      'Integrated frontend with backend APIs',
      'Worked on REST APIs and backend handling',
    ],
  },
  {
    company: 'Unified Mentor',
    role: 'Full Stack / Frontend Development Intern',
    type: 'Internship',
    icon: 'spark',
    bullets: [
      'Improved UI responsiveness by 30%',
      'Integrated real-time REST APIs',
      'Built scalable web applications',
    ],
  },
  {
    company: '1Stop',
    role: 'Java Full Stack Intern',
    type: 'Internship',
    icon: 'code',
    bullets: [
      'Built backend services using Java',
      'Worked on scalable full stack projects',
    ],
  },
];

export const projectFilters = [
  { label: 'All', value: 'all' },
  { label: 'AI', value: 'ai' },
  { label: 'Full Stack', value: 'full-stack' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend', value: 'backend' },
  { label: 'Realtime', value: 'realtime' },
  { label: 'MERN', value: 'mern' },
];

export const projects = [
  {
    title: 'Smart Timetable Scheduler',
    tech: 'React.js, Node.js, Express.js, PostgreSQL',
    summary:
      'A conflict-free scheduling platform that generates optimized timetables and allocates resources with REST APIs.',
    features: [
      'Automated scheduling',
      'Conflict-free timetable generation',
      'REST APIs',
      'Resource allocation',
    ],
    tags: ['full-stack', 'backend', 'frontend'],
    tone: 'blue',
    accent: 'Scheduling engine',
    status: {
      label: 'Completed',
      details: ['Tested Successfully in Local Environment', 'Production Deployment in Progress'],
      isLive: false,
    },
    links: {
      github: 'https://github.com/neeteshdixit',
      demo: '#',
    },
  },
  {
    title: 'Bangalore Pincode Explorer',
    tech: 'React.js, JavaScript, REST APIs, Tailwind CSS',
    summary:
      'A modern web application that allows users to search and explore Bangalore pincodes with location-based information and responsive UI.',
    features: [
      'Search Bangalore pincodes instantly',
      'Responsive and clean UI',
      'Fast data rendering',
      'Real-time search experience',
    ],
    tags: ['frontend', 'full-stack'],
    tone: 'cyan',
    accent: 'Live Project',
    status: {
      label: 'Completed',
      details: ['Live & Deployed'],
      isLive: true,
    },
    links: {
      github: 'https://github.com/neeteshdixit',
      demo: 'https://bangalore-pincode-explorer.vercel.app',
    },
  },
  {
    title: 'AI Task Automation Agent',
    tech: 'Node.js, APIs',
    summary:
      'An intelligent task execution system that automates repetitive workflows with decision-making logic and dynamic API integrations.',
    features: ['Intelligent task execution', 'Workflow automation', 'API integrations', 'Decision-making logic'],
    tags: ['ai', 'backend', 'full-stack'],
    tone: 'violet',
    accent: 'Automation intelligence',
    status: {
      label: 'Ongoing',
      details: ['Development Ongoing', 'Working Continuously', 'New Features Being Added'],
      isLive: false,
    },
    links: {
      github: 'https://github.com/neeteshdixit',
      demo: '#',
    },
  },
  {
    title: 'Interview Preparation Web App',
    tech: 'React.js, Node.js, Express.js, MongoDB',
    summary:
      'A coding interview platform with authentication, progress tracking, and concurrent request handling for learners.',
    features: ['Coding interview platform', 'Authentication system', 'Progress tracking', 'Concurrent request handling'],
    tags: ['mern', 'full-stack', 'backend', 'frontend'],
    tone: 'emerald',
    accent: 'Learning platform',
    status: {
      label: 'Ongoing',
      details: ['Development Ongoing', 'Working Continuously'],
      isLive: false,
    },
    links: {
      github: 'https://github.com/neeteshdixit',
      demo: '#',
    },
  },
  {
    title: 'Real-Time Chat Application',
    tech: 'Socket.io, Node.js, Express.js',
    summary:
      'A low-latency messaging experience that supports real-time communication for multi-user conversations.',
    features: ['Real-time messaging', 'WebSockets', 'Multi-user communication'],
    tags: ['realtime', 'backend', 'frontend'],
    tone: 'rose',
    accent: 'Live messaging',
    status: {
      label: 'Ongoing',
      details: ['Development Ongoing', 'New Features Being Added'],
      isLive: false,
    },
    links: {
      github: 'https://github.com/neeteshdixit',
      demo: '#',
    },
  },
  {
    title: 'Alumni Networking Platform',
    tech: 'MERN Stack',
    summary:
      'A student-alumni networking platform featuring role-based authentication and interactive profiles.',
    features: ['Student-alumni networking', 'Role-based authentication', 'Interactive profiles'],
    tags: ['mern', 'full-stack', 'frontend'],
    tone: 'blue',
    accent: 'Community network',
    status: {
      label: 'Ongoing',
      details: ['Development Ongoing', 'Working Continuously'],
      isLive: false,
    },
    links: {
      github: 'https://github.com/neeteshdixit',
      demo: '#',
    },
  },
];


export const achievements = [
  {
    title: 'Top Performer',
    detail: 'IIITM Gwalior Hackathon',
    icon: 'trophy',
  },
];

export const githubStats = {
  streak:
    'https://github-readme-streak-stats.herokuapp.com/?user=neeteshdixit&theme=transparent&hide_border=true&stroke=22d3ee&ring=3b82f6&fire=a855f7&currStreakNum=e2e8f0&sideNums=94a3b8&currStreakLabel=22d3ee&dates=94a3b8',
  graph: 'https://github-readme-activity-graph.vercel.app/graph?username=neeteshdixit&theme=react-dark&hide_border=true',
  languages:
    'https://github-readme-stats.vercel.app/api/top-langs/?username=neeteshdixit&layout=compact&langs_count=8&theme=transparent&hide_border=true',
};

export const contactDetails = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: 'mail' },
  { label: 'Phone', value: site.phone, href: `tel:${site.phone}`, icon: 'phone' },
  { label: 'Location', value: site.location, href: '#contact', icon: 'location' },
];

