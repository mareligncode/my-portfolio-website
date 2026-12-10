import profilePhoto from '../assets/marelign.png'
import resumePdf from '../assets/marelign yimer.pdf'

// Project images
import erp from '../assets/erp.jpg'
import ai from '../assets/ai.jpg'
import logo from '../assets/logo.png'
import student from '../assets/student.jpg'
import job from '../assets/job.webp'
import car from '../assets/car.png'
import farmer from '../assets/farmer.webp'
import hotel from '../assets/r1unison.webp'
import transport from '../assets/transport.webp'

// Certificate images
import hackathon from '../assets/hackaton.jpg'
import demera from '../assets/demera-mern.png'
import codedeva from '../assets/code.png'
import tempo from '../assets/tempo.jpg'

export const BUNDLED_ASSETS = {
  'asset:profile': profilePhoto,
  'asset:cv': resumePdf,
  'asset:erp': erp,
  'asset:ai': ai,
  'asset:logo': logo,
  'asset:student': student,
  'asset:job': job,
  'asset:car': car,
  'asset:farmer': farmer,
  'asset:hotel': hotel,
  'asset:transport': transport,
  'asset:hackathon': hackathon,
  'asset:demera': demera,
  'asset:codedeva': codedeva,
  'asset:tempo': tempo,
}

export function resolveAsset(value, fallbackKey = '') {
  if (!value && fallbackKey) return BUNDLED_ASSETS[fallbackKey] || ''
  if (!value) return ''
  if (BUNDLED_ASSETS[value]) return BUNDLED_ASSETS[value]
  return value
}

export const DEFAULT_PORTFOLIO_CONTENT = {
  profile: {
    brandInitials: 'MY',
    brandSubtitle: 'Full-Stack Dev',
    firstName: 'Marelign',
    lastName: 'Yimer',
    tagline: 'Full-Stack Developer • MERN Architect • AI Engineer',
    availability: 'Available for Hire • Addis Ababa • Remote',
    roles: [
      'Full-Stack Developer',
      'MERN Stack Architect',
      'Software Engineer',
      'AI Solutions Developer',
      'Enterprise ERP Architect',
    ],
    heroBio:
      'Software Engineer based in Addis Ababa with 3+ years delivering production-grade enterprise systems, scalable web applications, and autonomous AI agents. Specializing in high-performance backends, modern React architectures, and robust cloud services.',
    metrics: [
      { value: '15+', label: 'Projects' },
      { value: '3+ Years', label: 'Experience' },
      { value: '🏆 1st', label: 'AI Hackathon' },
    ],
    profileImage: 'asset:profile',
    cvUrl: 'asset:cv',
  },
  about: {
    headingPrefix: 'Engineering Systems That',
    headingHighlight: 'Make An Impact',
    bioIntro:
      'I hold a BSc in Computer Science at BahirDar University, and specialized as a Full Stack & MERN Developer, mastering algorithms, scalable distributed systems, and modern web application development. That foundation combined with real-world project experience lets me architect solutions that are both technically sound and user-centric.',
    ramaHighlight: {
      role: 'Full-Stack Developer',
      company: 'RAMA Software & IT Solutions',
      period: '2026 – Present',
      summary:
        'Architecting & shipping production-grade enterprise ERP systems powering daily manufacturing, inventory, HR, and finance operations.',
    },
    quote:
      "I don't just write code I solve problems, lead with empathy, and build with the end-user always in mind.",
    bioClosing:
      'My passion lies in bridging design and developing turning complex requirements into clean, maintainable systems that scale.',
    stats: [
      { value: '15+', label: 'Projects' },
      { value: '3+', label: 'Years Exp.' },
    ],
  },
  skills: [
    {
      title: 'Frontend',
      icon: 'Code2',
      items: [
        { name: 'React', level: 95 },
        { name: 'JavaScript', level: 95 },
        { name: 'HTML/CSS', level: 95 },
        { name: 'Tailwind CSS', level: 95 },
        { name: 'Bootstrap', level: 80 },
      ],
    },
    {
      title: 'Backend',
      icon: 'Server',
      items: [
        { name: 'Node.js', level: 95 },
        { name: 'Express.js', level: 95 },
        { name: 'REST APIs', level: 90 },
        { name: 'go', level: 75 },
        { name: 'golang gin', level: 80 },
      ],
    },
    {
      title: 'Database',
      icon: 'Database',
      items: [
        { name: 'MongoDB', level: 90 },
        { name: 'MySQL', level: 90 },
        { name: 'orm  and gorm', level: 85 },
      ],
    },
    {
      title: 'Tools & DevOps',
      icon: 'Terminal',
      items: [
        { name: 'Git', level: 90 },
        { name: 'Docker', level: 80 },
        { name: 'Postman', level: 75 },
        { name: 'Soft Skills', isHeader: true },
        { name: 'Communication', level: 90 },
        { name: 'Teamwork', level: 95 },
        { name: 'Problem Solving', level: 90 },
      ],
    },
  ],
  projects: [
    {
      id: 10,
      title: 'Vector Advert & Manufacturing – Complete ERP System',
      shortTitle: 'Vector Advert ERP Platform',
      subtitle: 'Enterprise Resource Planning',
      role: 'Enterprise ERP Architect',
      badge: 'Production ERP',
      shortDescription:
        'Production-grade ERP platform digitizing inventory, supply chain, manufacturing, HR, finance, and real-time operations actively running company-wide.',
      description:
        'A full-scale Enterprise Resource Planning (ERP) system I built and deployed with my team for Vector Advert & Manufacturing Company. The platform digitizes the entire business workflow  from manufacturing production tracking, inventory & warehouse management, and supply chain operations to advertising campaign management, employee HR, finance & accounting, CRM, and real-time analytics dashboards. This was one of my proudest achievements: architecting and delivering a production-grade enterprise system that is actively used by the company to run their day-to-day operations.',
      image: 'asset:erp',
      techStack: [
        'React',
        'Node.js',
        'Express',
        'postgress with orm',
        'REST API',
        'Role-Based Access',
        'Real-Time Analytics',
        'web sockets',
        'supbase',
        'micro services with supabase and node backend service',
      ],
      live: 'https://vectoradvert.com/erp',
      github: '',
      youtube: '',
    },
    {
      id: 1,
      title: 'Amazon ethiopia Platform',
      shortTitle: 'Amazon Ethiopia Platform',
      subtitle: 'E-Commerce & Microservices',
      role: 'Distributed Systems & Go Developer',
      badge: 'High-Scale Go',
      shortDescription:
        'High-scale e-commerce architecture with 4 distinct actor portals (admin/seller/buyer/courier), Chapa payments, and Kafka messaging queues.',
      description:
        'A full cloned amazon e-commerce platform with user authentication, payment integration with chapa , and admin,seller,buyer,delivery dashboard. Built with React, golang with gin, and mysql with gorm',
      image: 'asset:logo',
      techStack: ['React', 'golang,gin', 'mysql,gorm', 'chapa', 'rest api', 'kafka', 'docker-container'],
      github: 'https://github.com/mareligncode/ethiopian-amazon',
      live: '',
      youtube: '',
    },
    {
      id: 2,
      title: 'car rental system',
      shortTitle: 'Car Rental System',
      subtitle: 'Fleet & Booking Platform',
      role: 'Full-Stack Web Developer',
      badge: 'Full-Stack Web',
      shortDescription:
        'Full-featured enterprise vehicle rental application with real-time availability tracking, dynamic invoicing, and Chapa payment integration.',
      description:
        'A cpmplet car rental system for  for company that have car rent service  can give service based on tis full fetured system with payment integration.',
      image: 'asset:car',
      techStack: ['React,boostatrap', 'Socket.io', 'Node.js', 'express', 'monogdb', 'REST-API', 'chapa'],
      github: 'https://github.com/mareligncode/car-Rental-system-web-application',
      live: 'https://car-rental-system-web-application-2.onrender.com/',
      youtube: '',
    },
    {
      id: 3,
      title: 'ethiopian student assitant',
      shortTitle: 'Student AI Assistant',
      subtitle: 'Curriculum-Trained AI',
      role: 'AI Backend & Mobile Lead',
      badge: 'AI + Mobile',
      shortDescription:
        'Curriculum-aligned AI student tutor integrating Google Gemini and ChatGPT via LangChain and LangGraph for web and mobile.',
      description:
        'A comprehensive AI-powered Student Assistant project integrating Google Gemini and OpenAI ChatGPT using LangChain and LangGraph. The system includes both web and mobile applications designed to support Ethiopian students, trained based on the Ethiopian curriculum. This was a team project, and I contributed 50% across backend development, web frontend, and mobile app development.',
      image: 'asset:student',
      techStack: [
        'node.js',
        'express',
        'react',
        'Tailwind CSS',
        'react native',
        'expo',
        'rest-API',
        'langchain',
        'mongo databse',
        'vector databse using mongodb atlas',
      ],
      github: 'https://github.com/fsr-software-solution/School-eAssistant',
      live: '',
      youtube: '',
    },
    {
      id: 9,
      title: 'future impact ai tutore ',
      shortTitle: 'Future Impact AI Tutor',
      subtitle: '1st Place Hackathon Winner',
      role: 'AI & Full-Stack Developer',
      badge: '🏆 1st Place Winner',
      shortDescription:
        'Autonomous AI learning agents for study planning, course synthesis, and real-time tutoring — built in 48hrs and awarded 1st Place at BDU.',
      description:
        'Our 3-member team built a fully anonymous AI-powered learning platform from scratch in 48 hours and won first place at the Bahir Dar University AI Hackathon. The system uses AI agents for study planning, course creation, presentations, learning materials, and web/YouTube search. My role included frontend development, backend support, system design, version control, and payment integration.',
      image: 'asset:ai',
      techStack: ['React', 'fast api', 'mysql with sequelize orm', 'socket.io', 'REST-API', 'tailwind css'],
      github: 'https://github.com/mareligncode/complete_ai_tutor',
      youtube: 'https://youtu.be/eFTHgxV-pUI',
      live: '',
    },
    {
      id: 4,
      title: 'hotel human resource management(hr)',
      shortTitle: 'Hotel HR Management',
      subtitle: '6-Actor Digital Workflow',
      role: 'Full-Stack Systems Engineer',
      badge: 'Enterprise HR',
      shortDescription:
        'Comprehensive hotel human resource operations system orchestrating 6 distinct user tiers, staff scheduling, payroll, and auditing.',
      description:
        'This is a hotel Human Resource Management System with six distinct actors, each having their own roles and responsibilities. The system manages the entire HR process digitally, improving organization and efficiency within hotel operations.',
      image: 'asset:hotel',
      techStack: ['React', 'express', 'Node.js', 'mysql with sequelize orm', 'socket.io', 'REST-API', 'tailwind css'],
      github: 'https://github.com/mareligncode/hr-system',
      live: '',
      youtube: '',
    },
    {
      id: 5,
      title: 'job recruitment',
      shortTitle: 'AI Job Recruitment',
      subtitle: 'Talent & Resume Matcher',
      role: 'Full-Stack & AI Engineer',
      badge: 'AI Recruiter',
      shortDescription:
        'Next-gen freelance recruitment platform utilizing Gemini AI to automatically validate candidate resumes, tiers, and technical credentials.',
      description:
        'A real AI-powered job recruitment platform that connects clients and freelancers in Ethiopia. The AI performs job and skill validation and evaluates freelancers based on their tier, profile, and CV.',
      image: 'asset:job',
      techStack: ['react', 'supabse ', 'express', 'nodejs', 'gemini', 'REST-API'],
      github: 'https://github.com/mareligncode/resume-scout-pro',
      live: 'https://cve-finder-mobile-ui.lovable.app',
      youtube: '',
    },
    {
      id: 6,
      title: 'transportaion system',
      shortTitle: 'Transit Ticketing System',
      subtitle: 'Digital Anti-Fraud Transit',
      role: 'Backend Systems Architect',
      badge: 'Backend Architecture',
      shortDescription:
        'Digital public transit management system built to modernize station paper ticketing, eliminate fraud, and stream real-time passenger queues.',
      description:
        'This is a Computer Science graduating project that is almost complete. The project is a real transportation system for Ethiopia designed to replace the manual ticketing system used in stations. It helps store data securely, reduce passenger queues, prevent ticket scams, and save time for both passengers and transport operators. The project includes both a mobile app and a web application. My role was developing the entire backend.',
      image: 'asset:transport',
      techStack: ['React', 'nodejs', 'express', 'REST-API', 'MONGODB', 'bootstarp'],
      github: 'https://github.com/mareligncode/bahirdar-transportsion-system',
      live: '',
      youtube: '',
    },
    {
      id: 7,
      title: 'farmer',
      shortTitle: 'FarmLink AI Agri',
      subtitle: 'AgTech & Expert Advisor',
      role: 'AI & Full-Stack Developer',
      badge: 'AgTech AI',
      shortDescription:
        'AI agricultural advisor aiding Ethiopian farmers with real-time crop disease diagnosis, market pricing intelligence, and climate forecasts.',
      description:
        ' A real AI-powered farmer platform that assist sessionally  farmers  as agriculture expert.to prevent crop disease and pests and to increase crop yield. it also provide market price information and weather information.',
      image: 'asset:farmer',
      techStack: ['react', 'supabse ', 'express', 'nodejs', 'gemini', 'REST-API', 'monogdb'],
      github: 'https://github.com/mareligncode/farmlink-ethiopia',
      live: 'https://professor-agri.lovable.app',
      youtube: '',
    },
  ],
  education: [
    {
      year: '2023 - 2026',
      degree: 'Bachelor of Science in Computer Science',
      institution: 'Bahir Dar University',
      description: 'Specialized in Full-Stack Development & Distributed Systems',
      cgpa: '3.65',
    },
  ],
  experience: [
    {
      year: '2026 June – Present',
      position: 'Full-Stack Developer',
      company: 'RAMA Software and IT Solutions',
      description: [
        'Architected and developed a production-grade ERP system with a team for Vector Advert & Manufacturing Company, digitizing manufacturing, inventory, HR, finance, CRM, and business operations.',
        'Built scalable frontend and backend services using React.js, Node.js, Express.js, PostgreSQL, and ORM, with REST APIs and role-based access control.',
        'Implemented real-time analytics and system updates using WebSockets, Supabase, and microservices-based backend architecture.',
        'Deployed and supported the system for real-world daily business operations, from development through testing and production use.',
      ],
    },
    {
      year: '2025 – 2026',
      position: 'Full-Stack Developer',
      company: 'Freelance & Contract',
      description:
        'Advanced development of scalable web and mobile applications using React, React Native with Expo, Node.js, Express, Golang, MySQL, and ORM. Mentoring junior developers and implementing best practices.',
    },
    {
      year: '2024 – 2025',
      position: 'Junior Full-Stack Developer',
      company: 'Bahir Dar University',
      description:
        'Developed and maintained multiple projects. Worked with various technologies including MongoDB, Express, React, and Node.js.',
    },
    {
      year: '2023',
      position: 'Algorithm, Programming & Machine Learning Basics',
      company: 'Bahir Dar University',
      description:
        'Started my professional journey studying the logic of programming and learning industry best practices.',
    },
  ],
  certificates: [
    {
      id: 1,
      title: 'AI Hackaton',
      issuer: 'BDU computing assocation and partners',
      date: ' 2026',
      description:
        'Winner of 1st Place at the Bahir Dar University Computing Association AI Hackathon. Collaborated with a team to build an autonomous AI-powered learning system during an intensive and highly competitive hackathon.',
      image: 'asset:hackathon',
      link: '',
    },
    {
      id: 2,
      title: '3-Month Dedicated Full Stack Development Training',
      issuer: 'Demera Percipio Tech',
      date: 'December 2025',
      description: 'Earned certification for completing the full path 3-month dedicated full stack development training.',
      image: 'asset:demera',
      link: '',
    },
    {
      id: 3,
      title: 'MERN full stack web development ',
      issuer: 'codveda',
      date: 'November 2025',
      description:
        'Successfully completed a comprehensive bootcamp and projects in modern web development, covering React.js, Node.js, and database technologies.',
      image: 'asset:codedeva',
      link: '',
    },
    {
      id: 4,
      title: 'Bachlor of Computer Science ',
      issuer: 'Bahirdar University',
      date: 'june 2026',
      description:
        'Successfully completed a Bachelor of Science in Computer Science from Bahir Dar University with a CGPA of 3.65 and an Exit Exam score of 78%. Throughout my studies, I gained strong theoretical knowledge and extensive hands-on practical experience in software development, data structures and algorithms, database systems, operating systems, computer networks, software engineering, web and mobile application development, and problem-solving through real-world academic and personal projects.',
      image: 'asset:tempo',
      link: '',
    },
  ],
  contact: {
    email: 'yimermarelign@gmail.com',
    phone: '+251 945 342 453',
    location: 'Addis Ababa, Ethiopia (Open for on-site & remote worldwide)',
    github: 'https://github.com/mareligncode',
    linkedin: 'https://www.linkedin.com/in/marelign-yimer-298635369/',
    telegram: 'https://t.me/marelignY',
    facebook: 'https://www.facebook.com/profile.php?id=100070214702976&mibextid=rS40aB7S9Ucbxw6v',
  },
  blogs: [
    {
      id: 'blog-1',
      title: 'Architecting Scalable Multi-Tenant ERP Systems with the MERN Stack',
      date: '2026-12-10',
      category: 'Engineering',
      readTime: '5 min read',
      coverImage: 'asset:erp',
      tags: ['MERN', 'MongoDB', 'System Design', 'ERP'],
      featured: true,
      published: true,
      excerpt:
        'Lessons learned from designing modular accounting, inventory, and HR pipelines that stay fast and maintainable as enterprise data grows.',
      content: `Building an enterprise ERP platform from scratch teaches you very quickly that database schema decisions made on day one ripple through every module later.

## 1. Modular Boundaries First
Instead of tightly coupling inventory, invoicing, and HR into one monolithic service, I structure domain boundaries around clear event contracts. When a sales order is confirmed, inventory reservation and ledger entries stay predictable and auditable.

## 2. Indexing & Aggregation Discipline
In MongoDB, compound indexes aligned with your most frequent tenant + date-range queries make dashboards feel instantaneous. Paired with lean projections on list endpoints, API response times stay consistently under 80ms.

## 3. Role-Based Access Control
Enterprise teams need granular permissions without slowing down the UI. Centralizing permission checks in middleware and mirroring capability flags in the React context keeps both security and UX clean.`,
    },
    {
      id: 'blog-2',
      title: 'Integrating Practical AI Assistants into Production Web Apps',
      date: '2026-12-08',
      category: 'AI & Tech',
      readTime: '4 min read',
      coverImage: 'asset:ai',
      tags: ['AI', 'RAG', 'Groq', 'Gemini'],
      featured: false,
      published: true,
      excerpt:
        'How to combine fast inference, retrieval-augmented context, and graceful fallbacks so an AI assistant actually helps visitors instead of hallucinating.',
      content: `An AI chatbot on a portfolio or SaaS product is only as useful as the context it receives. Rather than sending generic prompts, grounding responses in structured knowledge gives visitors accurate, instant answers.

## Key Principles I Follow
- Keep a lightweight client-side or server-side retrieval step so only relevant facts enter the prompt.
- Always configure a primary fast model with a reliable fallback provider so users never hit a dead end.
- Design the chat UI to feel native to the brand—clean typography, quick starter prompts, and zero clutter.`,
    },
    {
      id: 'blog-3',
      title: 'Daily Engineering Log: Why Shipping Small Improvements Beats Waiting for Perfect',
      date: '2026-12-05',
      category: 'Daily Log',
      readTime: '3 min read',
      coverImage: 'asset:codedeva',
      tags: ['Productivity', 'Full-Stack', 'Career'],
      featured: false,
      published: true,
      excerpt:
        'Reflections on maintaining daily momentum across client projects, open-source tooling, and continuous learning.',
      content: `Consistency compounds faster than intensity. Whether it is refactoring a slow query, polishing a mobile layout, or documenting an API endpoint, shipping one meaningful improvement every day keeps projects alive and sharp.

## My Daily Checklist
- Review yesterday's commits and note any edge cases left behind.
- Tackle the hardest architectural or debugging task in the first 90 minutes.
- Write down one takeaway—turning daily work into reusable knowledge for future builds.`,
    },
  ],
}
