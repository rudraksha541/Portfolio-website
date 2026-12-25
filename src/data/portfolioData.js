export const PROFILE = {
  firstName: 'Rudraksha',
  lastName: 'Kambale',
  fullName: 'Rudraksha Kambale',
  roleLabel: 'COMPUTER ENGINEER · FULL-STACK & WEB3',
  lead: 'I build full-stack web apps, AI tools, and blockchain experiences that feel sharp and purposeful.',
  bio: 'Computer Engineering graduate (2026) from Terna Engineering College, Nerul. I enjoy turning complex problems—from metadata forensics on Polkadot AssetHub to real-time computer vision—into fast, intuitive interfaces.',
  email: 'rudrakshakambale@gmail.com',
  phone: '+91-7738004210',
  phoneHref: 'tel:+917738004210',
  location: 'Kharghar, Navi Mumbai, India',
  shortLocation: 'Navi Mumbai, India',
  timezone: 'Asia/Kolkata',
  availability: 'Available for work',
  resumeUrl: '/Rudraksha_Kambale_Resume.pdf',
  greetings: ['Hello', 'नमस्ते', 'Hola', 'こんにちは', 'Olá'],
  socials: [
    {
      name: 'GitHub',
      handle: '@rudraksha541',
      url: 'https://github.com/rudraksha541',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      handle: 'rudraksha-kambale',
      url: 'https://www.linkedin.com/in/rudraksha-kambale/',
      icon: 'linkedin',
    },
    {
      name: 'X',
      handle: '@RudrakshKambaLe',
      url: 'https://x.com/RudrakshKambaLe',
      icon: 'x',
    },
    {
      name: 'Instagram',
      handle: '@rudraksha_kambale_',
      url: 'https://www.instagram.com/rudraksha_kambale_/?hl=en',
      icon: 'instagram',
    },
  ],
  heroFacts: [
    { label: 'DEGREE', value: 'B.E. CE · 2026', tone: 'green' },
    { label: 'FEATURED', value: '3 core builds', tone: 'violet' },
    { label: 'BASED IN', value: 'Navi Mumbai', tone: 'amber' },
  ],
  heroCard: {
    eyebrow: 'CURRENTLY',
    title: 'Open to Roles',
    subtitle: 'Full-Stack, Frontend & Web3 engineering opportunities — ready to build production software.',
    milestones: [
      { label: 'Terna Engineering College', meta: 'B.E. CE · 2026' },
      { label: 'Vault of Codes', meta: 'Feb — Mar 2024' },
      { label: 'Octanet Services', meta: 'Jan — Feb 2024' },
    ],
    badgeTop: 'CGPA 7.33 / 10',
    badgeBottom: 'Full-Stack + AI + Web3',
  },
};

export const MARQUEE_ITEMS = [
  'React.js',
  'Node.js',
  'FastAPI',
  'Polkadot AssetHub',
  'Smart Contracts',
  'IPFS',
  'OpenCV',
  'MediaPipe',
  'Java',
  'JavaScript',
  'Express.js',
  'AWS',
  'SQL',
  'Vercel',
];

export const PROJECTS = [
  {
    id: '01',
    slug: 'metatrace',
    title: 'MetaTrace — Metadata Forensics Tool',
    shortTitle: 'MetaTrace',
    category: 'AI + BLOCKCHAIN',
    eyebrow: 'FLAGSHIP · AI & WEB3 FORENSICS',
    description:
      'An AI + blockchain platform that extracts and analyzes file metadata using Isolation Forest and Groq AI to detect tampering across any file type, anchoring hashes on Polkadot AssetHub with IPFS storage and NFT minting.',
    highlights: [
      'Extracts and analyzes file metadata with Isolation Forest anomaly detection and Groq AI to flag tampering across any file type.',
      'Stores files securely via IPFS, logs cryptographic metadata hashes on Polkadot AssetHub, and supports NFT minting for authenticity verification.',
      'Built end-to-end with FastAPI, React.js, and Tailwind CSS featuring an intuitive forensics dashboard.',
    ],
    tech: ['React', 'Python', 'FastAPI', 'Polkadot AssetHub', 'Smart Contracts', 'IPFS', 'Groq AI'],
    shortTech: ['React', 'FastAPI', 'Polkadot', 'IPFS'],
    image: '/images/metatrace.png',
    link: 'https://meta-trace.vercel.app/',
    linkLabel: 'View live',
    isLive: true,
    roleLabel: 'Full-Stack · AI · Web3',
    featured: true,
  },
  {
    id: '02',
    slug: 'rep-counter',
    title: 'AI-Based Rep Counter & Posture Correction System',
    shortTitle: 'AI Rep Counter',
    category: 'COMPUTER VISION',
    eyebrow: 'REAL-TIME · OPENCV & MEDIAPIPE',
    description:
      'An AI-powered fitness application that detects body landmarks via webcam using OpenCV and MediaPipe to accurately count repetitions for pushups, squats, and bicep curls while giving instant posture feedback.',
    highlights: [
      'Detects real-time body landmarks with OpenCV and MediaPipe to track pushups, squats, and bicep curls without external hardware.',
      'Computes live joint angles using NumPy to deliver instant posture correction feedback and improve workout form.',
      'Designed with a responsive interface and smooth webcam integration for low-latency live tracking.',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    shortTech: ['Python', 'OpenCV', 'MediaPipe', 'NumPy'],
    image: '/images/rep-counter.png',
    link: 'https://gesture-fitness.vercel.app/',
    linkLabel: 'View live',
    isLive: true,
    roleLabel: 'Computer Vision · Python',
    featured: true,
  },
  {
    id: '03',
    slug: 'crypto-tracker',
    title: 'Cryptocurrency Trend Tracker',
    shortTitle: 'Crypto Trend Tracker',
    category: 'WEB APP',
    eyebrow: 'DATA VIZ · LIVE MARKET DASHBOARD',
    description:
      'A real-time cryptocurrency dashboard that visualizes price movements with interactive graphs, dynamic market insights, coin comparison tools, and live API updates for quick trend exploration.',
    highlights: [
      'Visualizes real-time cryptocurrency price movements with interactive graphs and dynamic market insights powered by live API data.',
      'Includes streamlined coin comparison and trend exploration workflows for fast, clear decision-making.',
      'Responsive UI crafted with React.js, JavaScript, HTML, and CSS for seamless browsing across screen sizes.',
    ],
    tech: ['React.js', 'JavaScript', 'REST APIs', 'HTML', 'CSS'],
    shortTech: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    image: '/images/crypto-tracker.png',
    link: 'https://cryptocurrency-tracker-theta-five.vercel.app/',
    linkLabel: 'View live',
    isLive: true,
    roleLabel: 'Frontend · API Integration',
    featured: true,
  },
];

export const TOOLKIT_GROUPS = [
  {
    heading: 'Core Stack · Languages, Frameworks & Cloud',
    columns: 3,
    items: [
      { name: 'Java', badge: 'JV', color: '#e76f00', category: 'Language' },
      { name: 'JavaScript', badge: 'JS', color: '#d4a017', category: 'Language' },
      { name: 'SQL', badge: 'SQ', color: '#2563eb', category: 'Database' },
      { name: 'Python', badge: 'PY', color: '#3776ab', category: 'Language' },
      { name: 'ReactJS', badge: 'Re', color: '#0891b2', category: 'Framework' },
      { name: 'Node.js', badge: 'No', color: '#15803d', category: 'Runtime' },
      { name: 'Express.js', badge: 'Ex', color: '#374151', category: 'Framework' },
      { name: 'FastAPI', badge: 'FA', color: '#059669', category: 'Framework' },
      { name: 'AWS', badge: 'AW', color: '#ea580c', category: 'Cloud' },
      { name: 'Vercel', badge: 'Ve', color: '#111827', category: 'Deployment' },
      { name: 'IPFS', badge: 'IP', color: '#0e7490', category: 'Web3 Storage' },
      { name: 'Polkadot', badge: 'Po', color: '#be185d', category: 'Blockchain' },
    ],
  },
  {
    heading: 'Developer Tools & Core CS Foundations',
    columns: 4,
    items: [
      { name: 'Git & GitHub', badge: 'GH', color: '#1f2937', category: 'Version Control' },
      { name: 'Android Studio', badge: 'AS', color: '#16a34a', category: 'IDE' },
      { name: 'VS Code', badge: 'VS', color: '#0284c7', category: 'Editor' },
      { name: 'IntelliJ IDEA', badge: 'IJ', color: '#7c3aed', category: 'IDE' },
      { name: 'Postman', badge: 'Pm', color: '#f97316', category: 'API Testing' },
      { name: 'REST APIs', badge: 'AP', color: '#0f7a55', category: 'Architecture' },
      { name: 'OOP & DSA', badge: 'CS', color: '#4f46e5', category: 'Foundations' },
      { name: 'Smart Contracts', badge: 'SC', color: '#6b33c9', category: 'Web3' },
    ],
  },
];

export const STATS = [
  { value: 2, suffix: '', label: 'Web development internships completed' },
  { value: 3, suffix: '', label: 'Featured full-stack, AI & Web3 builds' },
  { value: 2026, suffix: '', label: 'B.E. Computer Engineering graduation' },
  { value: 7.33, decimals: 2, suffix: '', label: 'Cumulative GPA out of 10' },
];

export const EXPERIENCE = [
  {
    period: 'Feb 2024 — Mar 2024',
    location: 'Remote',
    role: 'Web Development Intern',
    company: 'Vault of Codes',
    bullets: [
      'Enhanced UI/UX of existing websites across multiple web development projects to align with modern design standards.',
      'Implemented responsive, user-focused interfaces ensuring consistent performance across devices and screen sizes.',
      'Conducted testing and debugging to improve functionality, stability, and overall user experience.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Responsive UI', 'Debugging'],
  },
  {
    period: 'Jan 2024 — Feb 2024',
    location: 'Remote',
    role: 'Front End Developer Intern',
    company: 'Octanet Services Pvt. Ltd.',
    bullets: [
      'Designed and developed responsive, visually engaging user interfaces across multiple front-end projects using HTML, CSS, and JavaScript.',
      'Translated design requirements into clean, reusable UI components to improve visual consistency and usability.',
      'Applied modern UI/UX best practices to strengthen layout structure, hierarchy, and interaction flow.',
    ],
    tech: ['HTML', 'CSS', 'JavaScript', 'Reusable Components', 'UI/UX'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Engineering in Computer Engineering',
  school: 'Terna Engineering College, Nerul',
  location: 'Navi Mumbai, India',
  period: 'Graduated: 2026',
  cgpa: '7.33 / 10',
  softSkills: ['Communication', 'Teamwork', 'Adaptability'],
};

export const ABOUT = {
  paragraphs: [
    "I'm Rudraksha Kambale, a Computer Engineering graduate from Terna Engineering College, Nerul based in Kharghar, Navi Mumbai. My work sits at the intersection of crisp front-end engineering, reliable back-end APIs, and emerging technologies like applied AI and Polkadot Web3.",
    "Whether I'm designing an intuitive forensics dashboard for MetaTrace, computing live skeletal joint angles in Python, or crafting responsive interfaces for web products, I care about clarity, performance, and software that genuinely helps people.",
  ],
  pillars: [
    {
      title: 'Clean UI',
      text: 'Responsive, accessible layouts with reusable components and intentional hierarchy.',
    },
    {
      title: 'Full-Stack Thinking',
      text: 'Comfortable bridging React interfaces with FastAPI, Node.js, REST APIs, and SQL.',
    },
    {
      title: 'Curious Builder',
      text: 'Hands-on exploring computer vision, anomaly detection, IPFS, and smart contracts.',
    },
  ],
  techGrid: [
    { name: 'ReactJS', short: 'Re', color: '#06b6d4' },
    { name: 'JavaScript', short: 'JS', color: '#eab308' },
    { name: 'Java', short: 'Jv', color: '#ea580c' },
    { name: 'Python', short: 'Py', color: '#3b82f6' },
    { name: 'Node.js', short: 'No', color: '#16a34a' },
    { name: 'Express.js', short: 'Ex', color: '#334155' },
    { name: 'FastAPI', short: 'FA', color: '#059669' },
    { name: 'SQL', short: 'SQ', color: '#2563eb' },
    { name: 'Polkadot', short: 'Po', color: '#db2777' },
    { name: 'IPFS', short: 'IP', color: '#0891b2' },
    { name: 'OpenCV', short: 'CV', color: '#4f46e5' },
    { name: 'MediaPipe', short: 'MP', color: '#0d9488' },
    { name: 'AWS', short: 'AW', color: '#f97316' },
    { name: 'Vercel', short: 'Ve', color: '#101217' },
    { name: 'Git', short: 'Gi', color: '#dc2626' },
    { name: 'Postman', short: 'Pm', color: '#fb923c' },
  ],
};
