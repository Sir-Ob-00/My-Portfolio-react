export const projects = [
  {
    id: 'resulta', slug: 'resulta', title: 'Resulta',
    subtitle: 'Digital Examination Results Checker Platform',
    shortDescription: 'A Ghana-focused digital platform for purchasing examination result checker vouchers through web and USSD channels.',
    categories: ['E-Commerce', 'Educational Technology', 'Digital Services'],
    technologies: ['Web Platform', 'USSD', 'Digital Payments'],
    features: ['Individual voucher purchases', 'Bulk voucher purchases', 'Multiple examination categories', 'Voucher distribution'],
    plannedFeatures: [],
    status: 'Live', portfolioGroup: 'production', groupOrder: 3, featured: true, year: '2025',
    thumbnail: '/images/projects/resulta/thumbnail.webp', screenshots: [
      { src: '/images/projects/resulta/homepage.webp', alt: 'Resulta examination results checker homepage', caption: 'Resulta live homepage' }
    ],
    liveUrl: 'https://resultagh.com', githubUrl: null,
    role: 'Software Developer',
    contributions: ['Developed digital service workflows', 'Integrated web and USSD access', 'Supported voucher distribution experiences'],
    challenges: ['Simplifying voucher access across web and USSD channels.'],
    solutions: ['Presented a clear digital purchasing journey and channel-specific access.'],
    architecture: 'Web storefront with digital voucher and USSD service integrations.',
    lessonsLearned: 'Reliable educational services require careful status messaging and resilient delivery workflows.',
    relatedProjects: ['civic-tree']
  },
  {
    id: 'urbandrop', slug: 'urbandrop', title: 'Urbandrop.io',
    subtitle: 'UK Recipe Discovery Website',
    shortDescription: 'A recipe discovery platform for a United Kingdom audience, built around ethnic groceries and cooking information.',
    categories: ['Web Development', 'Food and Lifestyle', 'International Projects'],
    technologies: ['React', 'Cloudinary'], features: ['Recipe discovery', 'Ethnic grocery context'], plannedFeatures: [],
    status: 'Live', portfolioGroup: 'production', groupOrder: 1, featured: true, year: '2025', thumbnail: '/images/projects/urbandrop/thumbnail.webp', screenshots: [
      { src: '/images/projects/urbandrop/homepage.webp', alt: 'UrbanDrop recipe discovery homepage', caption: 'UrbanDrop live homepage' }
    ],
    liveUrl: 'https://urbandrop.io', githubUrl: null, role: 'Software Developer',
    contributions: ['Contributed to the digital platform experience'],
    challenges: ['Presenting recipes and grocery content clearly for an international audience.'],
    solutions: ['Used a content-led responsive interface and clear visual hierarchy.'],
    architecture: 'React-based web platform with external media delivery.',
    lessonsLearned: 'International products benefit from clear content structure and localised user journeys.',
    relatedProjects: []
  },
  {
    id: 'civic-tree', slug: 'civic-tree', title: 'CivicTree Ghana',
    subtitle: 'Exam Checker Vouchers and USSD Sales',
    shortDescription: 'A Ghana-focused platform for buying BECE, WASSCE/NOVDEC and CTVET/NABTEX exam vouchers online or through USSD.',
    categories: ['Educational Technology', 'Digital Services'],
    technologies: ['Web Platform', 'USSD', 'Digital Payments'],
    features: ['Exam voucher information', 'Online voucher purchase', 'USSD purchase flow', 'Mobile money and card payments'],
    plannedFeatures: [], status: 'Live', portfolioGroup: 'production', groupOrder: 2, featured: true, year: '2026',
    thumbnail: '/images/projects/civic-tree/thumbnail.webp', screenshots: [
      { src: '/images/projects/civic-tree/homepage.webp', alt: 'CivicTree exam voucher homepage with navigation and voucher purchase options', caption: 'CivicTree live homepage' }
    ],
    liveUrl: 'https://civictreegh.com', githubUrl: null, role: 'Software Developer',
    contributions: ['Developed the public digital voucher experience'],
    challenges: ['Making exam vouchers accessible to users with and without internet access.'],
    solutions: ['Presenting online purchase information alongside a USSD purchase flow.'],
    architecture: 'Public web platform with online and USSD voucher journeys.',
    lessonsLearned: 'Public service platforms should make purchase steps and supported channels easy to understand.',
    relatedProjects: ['resulta']
  },
  {
    id: 'prince-b-realty', slug: 'prince-b-realty', title: 'Prince B Realty Consult',
    subtitle: 'Real Estate Website and Content Management System',
    shortDescription: 'A real estate platform with dynamic property listings, an administration interface and an independently deployed backend.',
    categories: ['Full-Stack Applications', 'Real Estate', 'Content Management'],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express.js', 'PostgreSQL', 'Aiven', 'Render', 'GitHub Pages', 'Gmail API'],
    features: ['Dynamic property listings', 'Property detail galleries', 'Website content management', 'Administrative authentication', 'FAQs', 'Contact form integration', 'Automated email', 'AI chatbot integration'],
    plannedFeatures: [], status: 'Live', portfolioGroup: 'production', groupOrder: 4, featured: true, year: '2025', thumbnail: '/images/projects/prince-b-realty/production-thumbnail.webp', screenshots: [
      { src: '/images/projects/prince-b-realty/production-homepage.webp', alt: 'Prince B Realty Consult production homepage with property listings', caption: 'Prince B Realty Consult production homepage' },
      { src: '/images/projects/prince-b-realty/homepage.webp', alt: 'Prince B Realty Consult original website homepage screenshot', caption: 'Previously captured Prince B Realty homepage' }
    ],
    liveUrl: 'https://princebrealty.com', githubUrl: null,
    role: 'Full-Stack Developer', contributions: ['Built REST API integrations', 'Integrated PostgreSQL with Aiven', 'Deployed backend services on Render', 'Configured cross-origin communication and SSL', 'Connected Gmail API and the AI chatbot'],
    challenges: ['Coordinating a static frontend, independent API and managed database across multiple hosting providers.'],
    solutions: ['Separated the frontend and backend, configured environment variables and CORS, and tested deployed API flows.'],
    architecture: 'GitHub Pages frontend -> REST API on Render -> PostgreSQL on Aiven.',
    lessonsLearned: 'Production integrations need explicit environment, origin and data-validation boundaries.',
    relatedProjects: ['prinbot']
  },
  {
    id: 'prinbot', slug: 'prinbot', title: 'Prinbot',
    subtitle: 'AI-Powered Real Estate Chatbot',
    shortDescription: 'A conversational real estate assistant using intent classification, catalogue retrieval and a generative AI fallback.',
    categories: ['Artificial Intelligence', 'Machine Learning', 'Natural Language Processing', 'Backend Development'],
    technologies: ['Python', 'FastAPI', 'Scikit-learn', 'Gemini API', 'REST APIs', 'Render', 'JavaScript'],
    features: ['Intent classification', 'Conversational property search', 'Context-aware follow-up', 'Property catalogue integration', 'FAQ responses', 'Content moderation'],
    plannedFeatures: ['Expanded retrieval coverage'], status: 'Completed', portfolioGroup: 'completed', groupOrder: 1, featured: false, year: '2025', thumbnail: '/images/projects/prinbot/thumbnail.webp', screenshots: [
      { src: '/images/projects/prinbot/homepage.webp', alt: 'Prince B Realty Consult homepage with the Prinbot chat panel open', caption: 'Prinbot integrated into the live real estate website' },
      { src: '/images/projects/prinbot/chatbot.webp', alt: 'Prinbot chat interface shown on the Prince B Realty Consult website', caption: 'Prinbot chat interface' }
    ],
    liveUrl: null, githubUrl: null, role: 'AI and Backend Developer',
    contributions: ['Designed the hybrid response flow', 'Integrated ML intent classification and Gemini API', 'Connected property catalogue data'],
    challenges: ['Providing helpful answers without relying on generative output for structured property queries.'],
    solutions: ['Combined predefined responses, catalogue retrieval and machine-learning classification with a generative fallback.'],
    architecture: 'Chat interface -> FastAPI -> classifier/retrieval -> Gemini fallback.',
    lessonsLearned: 'Hybrid response architectures improve predictability while retaining conversational flexibility.',
    relatedProjects: ['prince-b-realty']
  },
  {
    id: 'chiraa-district-sda', slug: 'chiraa-district-sda', title: 'Chiraa District SDA Church',
    subtitle: 'Church Website and District Management System',
    shortDescription: 'A public website and administrative system supporting communication and management across multiple congregations.',
    categories: ['Management Systems', 'Full-Stack Applications', 'Content Management'],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Aiven', 'Cloudinary', 'Vercel', 'REST APIs'],
    features: ['Public website', 'Administrative dashboard', 'Membership and congregation management', 'Role-based permissions', 'Department administration', 'Email activation', 'Cloudinary media management'],
    plannedFeatures: ['Additional reporting workflows'],
    status: 'In Development', portfolioGroup: 'development', groupOrder: 3, featured: true, year: '2025', thumbnail: null, screenshots: [],
    liveUrl: 'https://chiraa-sda-website.vercel.app/', githubUrl: null, role: 'Full-Stack Developer',
    contributions: ['Developed management workflows', 'Migrated and verified 12 website images on Cloudinary', 'Integrated REST APIs and PostgreSQL'],
    challenges: ['Managing district-wide permissions and media across independent website and API components.'],
    solutions: ['Separated public and administrative concerns and introduced role-based district and congregation boundaries.'],
    architecture: 'React public/admin frontend -> REST API -> PostgreSQL and Cloudinary.',
    lessonsLearned: 'Large organisational systems need clearly documented permissions and staged delivery.',
    relatedProjects: []
  },
  {
    id: 'quiz-app', slug: 'quiz-app', title: 'Quiz App',
    subtitle: 'Interactive HTML Quiz Platform',
    shortDescription: 'A browser-based quiz application organized around HTML topics, including forms, links, media and tables.',
    categories: ['Education Technology', 'Web Development'],
    technologies: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    features: ['Topic-based quiz categories', 'Guided quiz flow', 'Progress tracking'],
    plannedFeatures: [], status: 'In Development', portfolioGroup: 'development', groupOrder: 2, featured: false, year: '2026',
    thumbnail: null, screenshots: [],
    liveUrl: 'https://quiz-app-gray-theta.vercel.app/', githubUrl: null, role: 'Developer',
    contributions: ['Developed a topic-based browser quiz'],
    challenges: ['Organizing questions by subject while keeping the quiz easy to navigate.'],
    solutions: ['Grouped questions into clear subject categories.'],
    architecture: 'Browser-based HTML, CSS and JavaScript application.',
    lessonsLearned: 'Clear category structure helps users navigate learning content.',
    relatedProjects: []
  },
  {
    id: 'mp-edem-agbana', slug: 'mp-edem-agbana', title: 'MP Edem Agbana Website',
    subtitle: 'Constituency Information and Community Updates',
    shortDescription: 'A public website for Hon. Edem Agbana featuring constituency information, events and community updates.',
    categories: ['Web Development', 'Public Information'],
    technologies: ['Web Application', 'Vercel'],
    features: ['Public information', 'Events', 'Community project information'],
    plannedFeatures: [], status: 'In Development', portfolioGroup: 'development', groupOrder: 4, featured: false, year: '2026',
    thumbnail: null, screenshots: [],
    liveUrl: 'https://mp-edem-agbana-website.vercel.app/', githubUrl: null, role: 'Developer',
    contributions: ['Developed the public-facing website'],
    challenges: ['Presenting constituency information and community updates in one place.'],
    solutions: ['Organized public information into clear website sections.'],
    architecture: 'Vercel-hosted web application.',
    lessonsLearned: 'Public information sites need clear navigation and reliable content delivery.',
    relatedProjects: []
  },
  {
    id: 'skillbridge', slug: 'skillbridge', title: 'SkillBridge',
    subtitle: 'Artisan Platform Administration',
    shortDescription: 'An administration portal for managing a platform that connects users with artisans.',
    categories: ['Business Systems', 'Web Development'],
    technologies: ['Web Application', 'Vercel'],
    features: ['Administrator sign-in', 'Artisan platform management'],
    plannedFeatures: [], status: 'In Development', portfolioGroup: 'development', groupOrder: 5, featured: false, year: '2026',
    thumbnail: null, screenshots: [],
    liveUrl: 'https://skill-bridge-admin-web.vercel.app/', githubUrl: null, role: 'Developer',
    contributions: ['Developed the administration portal'],
    challenges: ['Providing administrators with a secure entry point to platform tools.'],
    solutions: ['Created a dedicated administration interface.'],
    architecture: 'Vercel-hosted administration web application.',
    lessonsLearned: 'Administrative portals should clearly separate management tools from public-facing experiences.',
    relatedProjects: []
  },
  {
    id: 'wedding-direction', slug: 'wedding-direction', title: 'Wedding Direction',
    subtitle: 'Wedding Information and Directions Web App',
    shortDescription: 'A wedding information page presenting ceremony details, schedule and directions for guests.',
    categories: ['Web Development', 'Event Websites'],
    technologies: ['Web Application', 'Vercel'],
    features: ['Ceremony schedule', 'Location information', 'Directions'],
    plannedFeatures: [], status: 'In Development', portfolioGroup: 'development', groupOrder: 7, featured: false, year: '2026',
    thumbnail: '/images/projects/wedding-direction/thumbnail.webp', screenshots: [
      { src: '/images/projects/wedding-direction/homepage.webp', alt: 'Wedding Direction homepage with event details and ceremony schedule', caption: 'Wedding Direction live homepage' }
    ],
    liveUrl: 'https://wedding-direction.vercel.app/', githubUrl: null, role: 'Developer',
    contributions: ['Developed a public wedding information and directions page'],
    challenges: ['Making schedule and location information easy for guests to find.'],
    solutions: ['Presented ceremony details and directions in a single responsive page.'],
    architecture: 'Vercel-hosted web application.',
    lessonsLearned: 'Event sites work best when schedules and directions are easy to scan.',
    relatedProjects: []
  },
  {
    id: 'assignment-submission', slug: 'assignment-submission', title: 'Mini Assignment Submission App',
    subtitle: 'AssignHub Assignment Management System',
    shortDescription: 'A student assignment portal with sign-in and account registration entry points.',
    categories: ['Education Technology', 'Web Development'],
    technologies: ['Web Application', 'Vercel'],
    features: ['Account sign-in', 'Account registration'],
    plannedFeatures: [], status: 'In Development', portfolioGroup: 'development', groupOrder: 8, featured: false, year: '2026',
    thumbnail: null, screenshots: [],
    liveUrl: 'https://assignment-submission-frontend.vercel.app/', githubUrl: null, role: 'Developer',
    contributions: ['Developed the assignment portal frontend'],
    challenges: ['Providing a clear entry point for users to access assignment tools.'],
    solutions: ['Presented account sign-in and registration options.'],
    architecture: 'Vercel-hosted web application.',
    lessonsLearned: 'Assignment systems should keep account access straightforward.',
    relatedProjects: []
  },
  {
    id: 'miami-walker', slug: 'miami-walker', title: 'Miami Walker Landing Page',
    subtitle: 'Responsive Brand Landing Page', shortDescription: 'A sleek responsive landing page with bold brand visuals and a focused presentation.',
    categories: ['Frontend Projects', 'Web Development'], technologies: ['HTML', 'CSS'], features: ['Responsive layout', 'Brand showcase'],
    plannedFeatures: [], status: 'Completed', portfolioGroup: 'completed', groupOrder: 2, featured: false, year: '2024',
    thumbnail: '/images/projects/miami-walker/thumbnail.webp', screenshots: [
      { src: '/images/projects/miami-walker/homepage.webp', alt: 'Miami Walker landing page screenshot', caption: 'Miami Walker landing page' }
    ],
    liveUrl: null, githubUrl: 'https://github.com/Sir-Ob-00/Miami_Walker', role: 'Frontend Developer',
    contributions: ['Designed and implemented the landing page'], challenges: ['Creating a strong brand presentation with lightweight frontend technology.'],
    solutions: ['Used semantic HTML, CSS layout and responsive visual treatment.'],
    architecture: 'Static HTML and CSS website.', lessonsLearned: 'Strong typography and spacing can create a polished experience without a heavy framework.',
    relatedProjects: ['andy-b-studio', 'abi-kitchen']
  },
  {
    id: 'andy-b-studio', slug: 'andy-b-studio', title: 'Andy-B Studios',
    subtitle: 'Creative Photography Portfolio', shortDescription: 'An interactive photography portfolio designed to present creative visual work in a clean gallery.',
    categories: ['Frontend Projects', 'Web Development'], technologies: ['HTML', 'CSS', 'JavaScript'], features: ['Interactive gallery', 'Responsive portfolio'],
    plannedFeatures: [], status: 'In Development', portfolioGroup: 'development', groupOrder: 1, featured: true, year: '2024',
    thumbnail: '/images/projects/photography-studio/thumbnail.webp', screenshots: [
      { src: '/images/projects/photography-studio/homepage.webp', alt: 'Andy-B Studio photography portfolio homepage', caption: 'Andy-B Studio live homepage' },
      { src: '/images/projects/photography-studio/portfolio-original.webp', alt: 'Original Andy-B Studio project portfolio screenshot', caption: 'Original project portfolio screenshot' }
    ],
    liveUrl: 'https://andy-b-studio.vercel.app/', githubUrl: 'https://github.com/Sir-Ob-00/And-B-Studio', role: 'Frontend Developer',
    contributions: ['Designed and developed the photography portfolio'], challenges: ['Presenting visual work without overwhelming the interface.'],
    solutions: ['Used structured galleries and restrained layout treatment.'],
    architecture: 'Static frontend deployed on Vercel.', lessonsLearned: 'Creative portfolios benefit from consistent image ratios and accessible navigation.',
    relatedProjects: ['miami-walker']
  },
  {
    id: 'abi-kitchen', slug: 'abi-kitchen', title: "Abi's Kitchen",
    subtitle: 'Restaurant App', shortDescription: 'A restaurant website for presenting menus, services and a vibrant food-focused brand experience.',
    categories: ['Frontend Projects', 'E-Commerce'], technologies: ['HTML', 'Tailwind CSS', 'JavaScript'], features: ['Menu presentation', 'Responsive restaurant layout'],
    plannedFeatures: [], status: 'In Development', portfolioGroup: 'development', groupOrder: 6, featured: false, year: '2024',
    thumbnail: '/images/projects/restaurant-app/thumbnail.webp', screenshots: [
      { src: '/images/projects/restaurant-app/homepage.webp', alt: "Abi's Kitchen restaurant website homepage", caption: "Abi's Kitchen live homepage" },
      { src: '/images/projects/restaurant-app/menu-original.webp', alt: "Original Abi's Kitchen restaurant project screenshot", caption: "Original restaurant project screenshot" }
    ],
    liveUrl: 'https://abi-kitchen-app.vercel.app/', githubUrl: 'https://github.com/Sir-Ob-00/abi_kitchen_app', role: 'Frontend Developer',
    contributions: ['Built the restaurant interface'], challenges: ['Making menu and service content visually inviting across devices.'],
    solutions: ['Used responsive Tailwind layouts and clear content grouping.'],
    architecture: 'Static frontend deployed on Vercel.', lessonsLearned: 'Food-focused products need strong imagery, concise hierarchy and fast mobile access.',
    relatedProjects: ['miami-walker']
  }
];
