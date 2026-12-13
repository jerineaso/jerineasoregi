export const profile = {
  name: 'Jerin Easo Regi',
  firstName: 'Jerin',
  role: 'Angular Developer',
  location: 'Alleppey, Kerala, India',
  siteUrl: 'https://jerineaso.github.io/portfolio_2.0/',
  startDate: '2022-08-22',
  startLabel: 'Aug 2022',
  email: 'jerin.easo.20@gmail.com',
  emailSubject: 'Frontend Opportunity for Jerin',
  resumePath: 'src/assets/pdf/Jerin_Easo_Regi_Resume.pdf',
  oldPortfolioUrl: 'https://jerineaso.github.io/portfolio/',
  availability: 'Available for hire.',
  contactBlurb:
    'Open to frontend engineering roles across web and mobile, and freelance opportunities.',
  lookingFor:
    'Looking for a frontend role where I can own architecture decisions, mentor junior developers and help build products at scale, across web and mobile.',
};

// Headline numbers shown on the home page. Keep these in sync with LinkedIn.
export const stats = [
  { value: 'Up to 35%', label: 'faster page loads' },
  { value: '~30%', label: 'faster feature delivery' },
  { value: '20-25%', label: 'fewer frontend bugs' },
  { value: '~20%', label: 'better data retrieval' },
];

// Hero paragraph
export const heroIntro = [
  'I build scalable Angular applications end to end, from component architecture to performance tuning.',
  "I've cut page load times by up to 35% and new-feature development time by about 30%, and I work closely with backend teams on REST APIs while caring about code quality as much as user experience.",
  'Beyond Angular, I recently published a members-only community app for my parish on Google Play using React Native, with AI as my pair-programmer.',
];

export const skillGroups = [
  {
    title: 'Core',
    items: ['Angular', 'RxJS', 'TypeScript', 'JavaScript', 'REST APIs', 'SCSS'],
  },
  {
    title: 'Also',
    items: ['React Native', 'JWT', 'AI-Assisted Development'],
  },
  {
    title: 'Practices',
    items: ['Performance Optimization', 'Accessibility (WCAG)', 'Code Reviews', 'Git', 'Agile'],
  },
];

// ---- Pages -------------------------------------------------------------
// Sidebar entries. `path` is the hash route, e.g. "#/projects".
export const pages = [
  {
    path: '/',
    icon: 'fa-solid fa-house-chimney',
    label: 'Home',
    title: 'Jerin Easo Regi | Angular Developer (4+ Years)',
    blurb: 'Overview, key results and skills.',
  },
  {
    path: '/about',
    icon: 'fa-solid fa-user',
    label: 'About',
    title: 'About | Jerin Easo Regi',
    blurb: 'My story, what I am looking for, education and certifications.',
  },
  {
    path: '/projects',
    icon: 'fa-solid fa-suitcase',
    label: 'Projects',
    title: 'Projects | Jerin Easo Regi',
    blurb: 'A live Google Play app, an HR platform and client websites, with details on each.',
  },
  {
    path: '/experience',
    icon: 'fa-solid fa-laptop',
    label: 'Work experience',
    title: 'Experience | Jerin Easo Regi',
    blurb: 'Four years at Skizzle Technolabs, with the results I delivered.',
  },
  {
    path: '/contact',
    icon: 'fa-solid fa-envelope',
    label: 'Contact',
    title: 'Contact | Jerin Easo Regi',
    blurb: 'Email, LinkedIn and GitHub. Open to roles and freelance work.',
  },
];

// ---- About -------------------------------------------------------------
export const about = {
  paragraphs: [
    'I am a frontend developer with 4+ years of experience building scalable Angular applications end to end, from component architecture to performance tuning. I reduced page load times by up to 35% by optimizing rendering and data fetching, and cut new-feature development time by about 30% with reusable, modular component libraries.',
    'I work closely with backend teams to design and integrate REST APIs, turning complex requirements into clean, responsive interfaces with Angular, RxJS and SCSS. I care about code quality as much as user experience, and my code reviews and debugging work helped reduce frontend defects by 20-25%.',
    'Beyond Angular, I recently built and published a members-only community app for my parish on Google Play using React Native, with AI as my pair-programmer. I am an Angular developer first, so I treated it as a chance to learn a new platform. I owned the requirements, design decisions, device testing and release, used AI to speed up implementation, and reviewed and tested everything it produced.',
  ],
  principles: [
    {
      title: 'Performance first',
      text: 'Optimizing rendering and data fetching, lazy loading and change detection to keep applications fast.',
    },
    {
      title: 'Reusable by design',
      text: 'Modular component libraries that cut new-feature development time by about 30%.',
    },
    {
      title: 'Quality and accessibility',
      text: 'Code reviews, debugging and accessible interfaces (WCAG), including light and dark themes and large-font support.',
    },
    {
      title: 'Close to the backend',
      text: 'Designing and integrating REST APIs with backend teams so requirements turn into clean interfaces.',
    },
  ],
  education: [
    {
      title: 'B.Tech in Computer Science',
      place: 'Baselios Mathews II College of Engineering, Sasthamcotta',
      years: '2018 - 2022',
    },
    {
      title: 'XII, Computer and Information Sciences',
      place: 'Holy Trinity Vidyabhavan',
      years: '2017 - 2018',
    },
    {
      title: 'X',
      place: 'Holy Trinity Vidyabhavan',
      years: '2015 - 2016',
    },
  ],
  certifications: [
    'Full Stack Development Course',
    'Core Java Training',
    'Angular Basic',
    'Product Management Essentials',
    '7 Days JavaScript and ReactJs Bootcamp',
  ],
};

// ---- Projects ----------------------------------------------------------
// `slug` is used in the route (#/projects/<slug>). `image` paths are relative to /public.
// `href` is the live site (optional). `cta` adds a button on the detail page (optional).
export const projects = [
  {
    slug: 'parish-community-app',
    title: 'Parish Community App',
    kind: 'React Native · Google Play',
    summary: 'A members-only community app for my parish, published on Google Play.',
    tags: ['React Native', 'JWT', 'Accessibility', 'AI-assisted development', 'Google Play'],
    problem: 'The parish needed a members-only app with a secure, searchable member directory.',
    built:
      'A cross-platform app with secure sign-in and token refresh, a searchable member directory, accessible light and dark themes, large-font support, and loading, empty and error states throughout.',
    impact: 'Published on Google Play after passing closed testing with volunteers from the parish.',
    highlights: [
      'Secure sign-in with token refresh',
      'Searchable member directory',
      'Accessible light and dark themes',
      'Large-font support',
      'Loading, empty and error states throughout',
      "Passed Google Play's closed testing with volunteers from the parish",
    ],
    role: 'I owned the requirements, design decisions, device testing and release. I used AI as a pair-programmer to speed up implementation, and reviewed and tested everything it produced. As an Angular developer first, I treated it as a chance to learn a new platform.',
    cta: { label: 'View on Google Play', href: 'https://play.google.com/store/apps/details?id=com.entearazhy&pcampaignid=web_share'},
  },
  {
    slug: 'hr-management-platform',
    title: 'HR Management Platform',
    kind: 'Angular · Skizzle Technolabs',
    summary: 'An HR product covering HR operations and employee management workflows.',
    tags: ['Angular', 'RxJS', 'TypeScript', 'REST APIs', 'Reactive forms'],
    problem: 'HR teams needed one product for HR operations and employee management workflows.',
    built:
      'Responsive, scalable Angular UI modules with business workflows for HR operations and employee management, reusable components and complex form validations, integrated with backend APIs and services.',
    impact:
      'Hands-on exposure to almost every module of the product, plus debugging, issue fixing and release support.',
    highlights: [
      'Responsive and scalable UI modules in Angular',
      'Business workflows for HR operations and employee management',
      'Reusable components and complex form validations',
      'Frontend modules integrated with backend APIs and services',
      'Debugging, issue fixing and release support',
    ],
    role: 'Frontend developer on the product at Skizzle Technolabs, with exposure to almost all of its modules.',
  },
  {
    slug: 'church-website',
    title: 'Church Website Platform',
    kind: 'Client website',
    summary: 'A modern, fast, mobile-first website for a church community.',
    tags: ['Responsive design', 'Mobile-first', 'Client project'],
    href: 'https://stmarysharipad.com/',
    hrefLabel: 'Visit stmarysharipad.com',
    problem: 'Client needed a modern, fast, and mobile-first web presence.',
    built: 'A responsive landing experience with clean information hierarchy and optimized media.',
    impact: 'Improved brand presentation and smoother mobile navigation for community updates.',
    highlights: [
      'Modern, fast, mobile-first design',
      'Clean information hierarchy',
      'Optimized media',
      'Smoother mobile navigation for community updates',
    ],
    role: 'Built the website for a client.',
    image: 'src/assets/images/church.png',
    imageAlt: 'Church website preview',
  },
  {
    slug: 'air-kerala-website',
    title: 'Air Kerala Marketing Website',
    kind: 'Landing page',
    summary: 'A scroll-driven landing page telling the story of a new airline concept.',
    tags: ['GSAP', 'Scroll animations', 'Responsive design'],
    href: 'https://jerineaso.github.io/air-kerala-landing/',
    hrefLabel: 'View the landing page',
    problem: 'Needed an engaging visual narrative for a new airline concept.',
    built: 'A scroll-driven landing page with GSAP animations and responsive content sections.',
    impact: 'Better storytelling flow and stronger first impression for stakeholders.',
    highlights: [
      'Scroll-driven landing page',
      'GSAP animations',
      'Responsive content sections',
      'Visual narrative for a new airline concept',
    ],
    role: 'Built the landing page.',
    image: 'src/assets/images/air_kerala.png',
    imageAlt: 'Air kerala website preview',
  },
];

// ---- Experience --------------------------------------------------------
export const job = {
  title: 'Associate Software Developer',
  company: 'Skizzle Technolabs',
  location: 'Kochi, Kerala, India',
  summary:
    'Building Angular applications since August 2022, from reusable components to performance tuning and API integration.',
  achievements: [
    {
      metric: '25-35%',
      title: 'Faster page loads',
      text: 'Rebuilt core UI components using Angular and RxJS, improving performance for 50-1K monthly active users.',
    },
    {
      metric: '~20%',
      title: 'Better data retrieval',
      text: 'Integrated REST APIs with backend teams and refactored data-fetching logic, improving data retrieval efficiency by about 20%.',
    },
    {
      metric: '20-25%',
      title: 'Fewer frontend bugs',
      text: 'Refactored data fetching and ran code reviews and debugging that reduced frontend defects.',
    },
    {
      metric: '~30%',
      title: 'Faster feature delivery',
      text: 'Built a reusable, modular component library adopted across the team, cutting new-feature development time.',
    },
  ],
  responsibilities: [
    'Build responsive Angular modules with RxJS, TypeScript and SCSS.',
    'Design and integrate REST APIs with backend teams.',
    'Maintain a reusable component library used across the team.',
    'Review code and debug issues to keep quality high.',
    'Work on an HR management product, with exposure to almost all of its modules and release support.',
  ],
  stack: ['Angular', 'RxJS', 'TypeScript', 'SCSS', 'REST APIs'],
};

// ---- Contact -----------------------------------------------------------
export const openTo = [
  'Frontend engineering roles across web and mobile',
  'Roles with ownership of architecture decisions',
  'Mentoring junior developers',
  'Freelance opportunities',
];

export const socials = [
  { icon: 'fa-brands fa-github', href: 'https://github.com/jerineaso', label: 'GitHub', aria: 'Open GitHub profile' },
  { icon: 'fa-brands fa-linkedin-in', href: 'https://www.linkedin.com/in/jerineasoregi/', label: 'LinkedIn', aria: 'Open LinkedIn profile' },
  { icon: 'fa-brands fa-instagram', href: 'https://www.instagram.com/_easochayen_/', label: 'Instagram', aria: 'Open Instagram profile' },
];
