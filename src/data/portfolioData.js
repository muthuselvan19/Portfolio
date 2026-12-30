/**
 * Centralized Portfolio Configuration for MUTHUSELVAN
 * Update any field below to customize the entire website.
 */
export const portfolioData = {
  personal: {
    name: 'MUTHUSELVAN',
    initials: 'MS',
    role: 'Software Developer',
    roles: [
      'Full Stack Developer',
      'Golang Developer',
      'Backend Developer'
    ],
    headline: 'Turning complex ideas into fast, reliable web products.',
    summary:
      'I am a B.E CSE graduate working as a Software Developer at Flattrade Broking Pvt. Ltd. in Chennai, where I build trading software with Vue.js, Golang, REST APIs, MariaDB, and MySQL — alongside personal full-stack projects in React and Node.js.',
    availability: 'Available for Software Developer Roles',
    location: 'Chennai, Tamil Nadu',
    email: 'm.muthuselvan.cse.sjcet@gmail.com',
    phone: '9361885858',
    resumeFileName: 'MUTHUSELVAN_BE(CSE)_Software_Developer.pdf',
    resumeUrl: `${import.meta.env.BASE_URL}MUTHUSELVAN_BE(CSE)_Software_Developer.pdf`,
  },

  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/muthuselvan-m/',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/muthuselvan19',
      icon: 'github',
    },
    {
      label: 'Email',
      href: 'mailto:m.muthuselvan.cse.sjcet@gmail.com',
      icon: 'mail',
    },
  ],

  resume: {
    badge: 'ATS-Ready CV · Updated',
    headline: 'Software Developer at Flattrade Broking Pvt. Ltd. · Full-Stack (Golang, Vue.js, React, Node.js)',
    experience: 'Flattrade Broking Pvt. Ltd. (June 2026 – Present)',
    education: ['B.E. CSE (2022 – 2026)', 'CGPA: 7.3 / 10'],
    coreStack: 'Golang · Vue.js · React.js · Node.js · REST APIs',
    databases: 'MariaDB · MySQL · MongoDB · GitHub · Postman',
    highlights: [
      'Builds production trading software interfaces in Vue.js integrated with Golang REST APIs.',
      'Designs relational and document schemas across MariaDB, MySQL, and MongoDB.',
      'Delivered end-to-end Bus Ticket Booking and Food Ordering platforms.',
    ],
  },

  about: {
    title: 'A builder who ships clean interfaces and dependable backends.',
    paragraphs: [
      "I'm MUTHUSELVAN, a B.E Computer Science and Engineering graduate based in Chennai, Tamil Nadu, currently working as a Software Developer at Flattrade Broking Pvt. Ltd.",
      'In my day-to-day work, I develop trading software solutions with Vue.js, Golang, REST APIs, MariaDB, and MySQL. Outside work, I also build projects using React, Node.js, and MongoDB.',
    ],
    pillars: [
      {
        title: 'User-First Frontends',
        description: 'Crafting smooth, mobile-friendly experiences in Vue.js and React.',
        tags: ['Vue.js', 'React', 'HTML5', 'CSS3'],
      },
      {
        title: 'Scalable APIs',
        description: 'Engineering clean, fast REST APIs in Golang and Node.js.',
        tags: ['Golang', 'Node.js', 'REST APIs'],
      },
      {
        title: 'Solid Data Modeling',
        description: 'Structuring reliable schemas and queries across MariaDB, MySQL, and MongoDB.',
        tags: ['MariaDB', 'MySQL', 'MongoDB'],
      },
      {
        title: 'Ownership & Growth',
        description: 'Quick to learn new stacks, debug issues, and deliver features with a team.',
        tags: ['Flattrade', 'B.E CSE'],
      },
    ],
  },

  skillGroups: [
    {
      id: 'frontend',
      category: 'Frontend Engineering',
      summary: 'Responsive, interactive UI across modern frameworks',
      items: [
        { name: 'Vue.js', level: 'Frontend', detail: 'Production UI development at Flattrade & Bus Booking App' },
        { name: 'React.js', level: 'Frontend', detail: 'Modular SPA architecture used in Food Booking App & this portfolio' },
        { name: 'JavaScript (ES6+)', level: 'Core', detail: 'Async logic, state management, and clean browser APIs' },
        { name: 'HTML5 & CSS3', level: 'Core', detail: 'Semantic layouts, Flexbox/Grid, and responsive styling' },
        { name: 'Responsive UI Design', level: 'Core', detail: 'Consistent experience across mobile, tablet, and desktop' },
      ],
    },
    {
      id: 'backend',
      category: 'Backend & Databases',
      summary: 'High-speed APIs and relational & NoSQL data persistence',
      items: [
        { name: 'Golang (Go)', level: 'Core Backend', detail: 'High-performance backend services and APIs at Flattrade & Bus Booking App' },
        { name: 'Node.js', level: 'Backend', detail: 'Server-side API development used in Food Booking App' },
        { name: 'REST APIs', level: 'Production', detail: 'Structured endpoint design, validation, and JSON integration' },
        { name: 'MariaDB', level: 'SQL', detail: 'Relational schema design and query optimization' },
        { name: 'MySQL', level: 'SQL', detail: 'Transactional queries, joins, and structured data management' },
        { name: 'MongoDB', level: 'NoSQL', detail: 'Flexible document schemas and collection queries' },
      ],
    },
    {
      id: 'tools',
      category: 'CS & Workflow',
      summary: 'Strong B.E CSE fundamentals and shipping habits',
      items: [
        { name: 'Data Structures & OOP', level: 'B.E CSE', detail: 'Strong algorithmic and object-oriented engineering foundation' },
        { name: 'Git & GitHub', level: 'Workflow', detail: 'Version control, branching, and clean commit history' },
        { name: 'Postman & API Testing', level: 'Tooling', detail: 'Endpoint verification, payload debugging, and API contracts' },
        { name: 'Debugging & Performance', level: 'Practice', detail: 'Troubleshooting full-stack bugs across UI, API, and DB layers' },
      ],
    },
  ],

  projects: [
    {
      id: 'routeone',
      number: '01',
      category: 'Vue.js + Golang',
      status: 'Live on Vercel',
      title: 'RouteOne',
      icon: 'bus',
      description:
        'An intercity bus ticket booking application featuring a Vue 2, Vuetify 2, Vuex, and Vue Router frontend paired with a full Golang (Go) backend. Since no backend server is hosted yet, the live Vercel deployment runs standalone via localStorage.',
      tech: ['Vue.js', 'Vuetify', 'Vuex', 'Vue Router', 'Golang'],
      highlights: [
        'Full Golang (Go) backend built successfully (currently not hosted — live UI runs standalone via localStorage with optional API mode)',
        '1+2 Lower & Upper deck seat selection with female-only adjacent seat enforcement and reserved seats (L3, L4)',
        'Built-in promo codes, UPI/Card/Net Banking checkout with live card preview, and refresh-safe state',
        'Offline SVG QR boarding passes per seat, print support, automatic EXPIRED overlay, and one-click seat-releasing cancellation',
      ],
      repoUrl: 'https://github.com/muthuselvan19/Bus-Booking-Project',
      liveUrl: 'https://bus-booking-project-muthuselvan.vercel.app',
      accent: 'indigo',
    },
    {
      id: 'food-booking-app',
      number: '02',
      category: 'Full-Stack Web App',
      status: 'In Progress',
      statusTone: 'building',
      title: 'Food Booking App',
      icon: 'food',
      description:
        'A full-stack food ordering web application allowing users to browse menus, filter dishes, manage their cart, and place orders through React and a Node.js backend.',
      tech: ['React', 'Node.js'],
      highlights: [
        'Browse menus and filter dishes with a responsive React component UI',
        'Cart management and end-to-end order placement workflow',
        'REST API integration powered by a Node.js backend',
      ],
      repoUrl: '', // TODO: Add Food Booking App GitHub repo URL later
      liveUrl: '',
      accent: 'emerald',
    },
  ],

  experience: [
    {
      id: 'flattrade',
      type: 'work',
      period: 'June 2026 — Present',
      badge: 'Current Role',
      role: 'Software Developer',
      organization: 'Flattrade Broking Pvt. Ltd.',
      location: 'Chennai, Tamil Nadu',
      points: [
        'Developing trading software solutions and responsive web interfaces using Vue.js.',
        'Building reliable core backend services and REST APIs using Golang.',
        'Working with MariaDB and MySQL databases for structured application data and API integration.',
      ],
      tags: ['Vue.js', 'Golang', 'REST APIs', 'MariaDB', 'MySQL'],
    },
    {
      id: 'sjcet',
      type: 'education',
      period: '2022 – 2026',
      badge: 'Education',
      role: 'B.E. in Computer Science and Engineering (CSE)',
      organization: "St. Joseph's College of Engineering and Technology",
      location: 'Thanjavur, Tamil Nadu',
      points: [
        'Graduated in Computer Science and Engineering with strong foundations in algorithms, OOP, and databases.',
        'CGPA: 7.3 / 10',
      ],
      tags: ['B.E CSE', 'Data Structures', 'OOP', 'Databases'],
    },
    {
      id: 'hsc',
      type: 'education',
      period: '2020 – 2022',
      badge: 'Education',
      role: 'Higher Secondary Certificate (HSC)',
      organization: 'Bana Durai Higher Secondary School',
      location: 'Kumbakonam, Tamil Nadu',
      points: [
        'Percentage: 69.17%',
      ],
      tags: ['HSC', '2020 – 2022', '69.17%'],
    },
  ],
};
