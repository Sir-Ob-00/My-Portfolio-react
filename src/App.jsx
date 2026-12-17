import { useEffect, useMemo, useState } from 'react';
import './App.css';
import { profile } from './data/profile';
import { projects } from './data/projects';

const projectGroups = [
  { id: 'production', title: 'Projects Live in Production', description: 'Public websites and services currently live.' },
  { id: 'development', title: 'Other Development Projects', description: 'Projects deployed to Vercel while development continues.' },
  { id: 'completed', title: 'Additional Completed Projects', description: 'Previously completed work and its preserved screenshots.' },
];

function getProjectsByGroup(groupId, items = projects) {
  return items.filter((project) => project.portfolioGroup === groupId).sort((a, b) => a.groupOrder - b.groupOrder);
}

const icons = {
  menu: 'M4 6h16M4 12h16M4 18h16',
  close: 'M6 6l12 12M18 6L6 18',
  sun: 'M12 3v2M12 19v2M3 12h2M19 12h2M5.64 5.64l1.42 1.42M16.94 16.94l1.42 1.42M18.36 5.64l-1.42 1.42M7.06 16.94l-1.42 1.42M12 8a4 4 0 100 8 4 4 0 000-8z',
  moon: 'M20 15.3A9 9 0 118.7 4 7 7 0 0020 15.3z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  download: 'M12 3v12M7 10l5 5 5-5M5 21h14',
  github: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 3.77 5.07 5.07 0 0019.91 0S18.73-.35 16 1.48a13.38 13.38 0 00-7 0C6.27-.35 5.09 0 5.09 0A5.07 5.07 0 005 3.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 21.13V25',
  mail: 'M3 5h18v14H3zM3 7l9 7 9-7',
  linkedin: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 3a2 2 0 110 4 2 2 0 010-4z',
  external: 'M14 3h7v7M10 14L21 3M21 14v5a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h5',
  code: 'M8 9l-4 3 4 3M16 9l4 3-4 3M14 5l-4 14',
  search: 'M21 21l-4.35-4.35M10.5 18a7.5 7.5 0 100-15 7.5 7.5 0 000 15z',
  check: 'M20 6L9 17l-5-5',
};

function Icon({ name, size = 20, className = '' }) {
  return <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name] || icons.code} /></svg>;
}

function navigate(path) {
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function Link({ to, children, className = '', onClick, ...props }) {
  return <a href={to} className={className} {...props} onClick={(event) => { event.preventDefault(); onClick?.(); navigate(to); }}>{children}</a>;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{text && <p className="section-lead">{text}</p>}</div>;
}

function Navigation() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => localStorage.getItem('ob-theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  const [active, setActive] = useState('home');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ob-theme', theme);
  }, [theme]);

  useEffect(() => {
    const items = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
    const handleScroll = () => {
      let current = 'home';
      items.forEach((id) => { const element = document.getElementById(id); if (element && element.getBoundingClientRect().top <= 180) current = id; });
      setActive(current);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const items = [
    ['home', 'Home'], ['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'],
    ['experience', 'Experience'], ['contact', 'Contact'],
  ];

  const go = (id) => {
    setOpen(false);
    if (window.location.pathname !== '/') navigate('/');
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 40);
  };

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Primary navigation">
        <button className="brand" onClick={() => go('home')} aria-label="Go to home"><span>OB</span></button>
        <div className="nav-links">
          {items.map(([id, label]) => <button key={id} className={active === id ? 'active' : ''} onClick={() => go(id)}>{label}</button>)}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <a className="button button-sm" href={profile.cvPath} target="_blank" rel="noreferrer">Download CV</a>
          <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><Icon name={open ? 'close' : 'menu'} /></button>
        </div>
      </nav>
      {open && <div className="mobile-menu">{items.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}<a href={profile.cvPath} target="_blank" rel="noreferrer">Download CV</a></div>}
    </header>
  );
}

function Hero() {
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  return (
    <section id="home" className="hero section">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Hello, I'm</p>
          <h1>Owusu <span>Boateng</span></h1>
          <h2>{profile.title}</h2>
          <p className="hero-support">Building Software. Solving Problems. Creating Impact.</p>
          <p className="hero-description">I develop web applications, intelligent systems and digital platforms that solve real-world problems, combining frontend and backend development, artificial intelligence and creative design.</p>
          <div className="button-row">
            <button className="button" onClick={() => go('projects')}>Explore My Work <Icon name="arrow" /></button>
            <a className="button button-secondary" href={profile.cvPath} download>Download CV <Icon name="download" /></a>
            <button className="text-button" onClick={() => go('contact')}>Let's Connect</button>
          </div>
          <div className="social-row">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">WA</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Portrait of Owusu Boateng">
          <div className="portrait-frame"><img src="/images/profile/profile-photo.jpg" alt="Owusu Boateng" width="520" height="620" /></div>
        </div>
      </div>
    </section>
  );
}

function About() {
  const capabilities = [
    ['Full-Stack Development', 'Building responsive frontend interfaces, reliable backend systems, RESTful APIs and database-driven web applications.'],
    ['Artificial Intelligence', 'Exploring and developing intelligent applications using machine learning, natural language processing and computer vision.'],
    ['Software Solutions', 'Developing practical management systems, digital platforms and automation solutions for organisations and businesses.'],
    ['Graphic Design', 'Creating visual identities, branding materials and digital designs that combine creativity, clarity and communication.'],
  ];
  const learning = ['Advanced Machine Learning', 'Computer Vision', 'Software Architecture', 'System Design', 'Backend Engineering', 'Algorithms and Data Structures', 'Intelligent Automation', 'Advanced Database Management'];
  return (
    <section id="about" className="section">
      <SectionHeading eyebrow="About" title="Developer, educator and creative thinker." />
      <div className="about-grid">
        <div className="about-photo"><img src="/images/IMG_2640.JPG" alt="Owusu Boateng at work" loading="lazy" width="720" height="900" /></div>
        <div className="about-copy">
          <p>I am Owusu Boateng, a full-stack software developer, graphic designer and IT educator based in Ghana, currently pursuing a Bachelor of Science in Information Technology Education.</p>
          <p>My journey began with a passion for graphic design and frontend development. Over time, I expanded into backend development, database management, API integration and artificial intelligence, developing practical software solutions for different industries.</p>
          <p>I have worked on projects ranging from examination results checker platforms and international recipe websites to real estate management systems, intelligent chatbots, biometric attendance systems and retail management applications.</p>
          <p>My background in education has strengthened my communication, analytical thinking and problem-solving abilities. It also shapes my approach to developing software that is accessible, intuitive and relevant to users.</p>
          <div className="capability-grid">
            {capabilities.map(([title, text], index) => <article className="capability" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className="learning-block"><p className="eyebrow">Currently Exploring</p><div>{learning.map((item) => <span key={item}>{item}</span>)}</div></div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const categories = [
    ['Programming', ['JavaScript', 'TypeScript', 'Python', 'SQL']],
    ['Frontend', ['HTML5', 'CSS3', 'React.js', 'TypeScript', 'Tailwind CSS', 'Vite', 'Responsive Web Design', 'REST API Integration']],
    ['Backend', ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'JWT', 'Role-Based Access Control', 'Server-Sent Events', 'Email API Integration']],
    ['Database Management', ['PostgreSQL', 'MongoDB', 'MongoDB Atlas', 'Prisma ORM', 'Database Design', 'Database Migrations', 'SQL Queries', 'Data Modelling']],
    ['AI / ML', ['Scikit-learn', 'PyTorch', 'OpenCV', 'Computer Vision', 'Facial Recognition', 'Natural Language Processing', 'Intent Classification', 'Deep Learning', 'Retrieval-Augmented Generation', 'Generative AI Integration', 'Model Training and Evaluation']],
    ['Hosting and Deployment Tools', ['Vercel', 'Render', 'GitHub Pages', 'Cloudinary', 'Aiven', 'MongoDB Atlas']],
    ['Tools', ['Git', 'GitHub', 'VS Code', 'npm', 'pnpm', 'Swagger/OpenAPI', 'Browser DevTools', 'API Testing', 'Debugging']],
    ['Design & Creative', ['Graphic Design', 'Visual Branding', 'User Interface Design', 'Responsive Layout Design', 'Digital Marketing Materials', 'Typography and Composition']],
    ['Professional', ['Analytical Thinking', 'Problem Solving', 'Technical Communication', 'Team Collaboration', 'Research', 'Teaching and Mentoring', 'Technical Documentation', 'Project Planning', 'Adaptability']],
  ];
  const [selected, setSelected] = useState('All');
  const visible = selected === 'All' ? categories : categories.filter(([name]) => name === selected);
  return (
    <section id="skills" className="section section-tint">
      <SectionHeading eyebrow="Technical Ecosystem" title="Tools organised by practical capability." text="A category-based view of demonstrated skills. It does not imply identical proficiency across every item." />
      <div className="filter-row" aria-label="Skill categories">{['All', ...categories.map(([name]) => name)].map((name) => <button key={name} className={selected === name ? 'active' : ''} onClick={() => setSelected(name)}>{name}</button>)}</div>
      <div className="skill-grid">{visible.map(([name, items]) => <article className="skill-card" key={name}><h3>{name}</h3><div>{items.map((item) => <span key={item}>{item}</span>)}</div></article>)}</div>
    </section>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      {project.thumbnail && <Link to={`/projects/${project.slug}`} className="project-visual" aria-label={`View ${project.title} case study`}>
        <img src={project.thumbnail} alt={project.screenshots[0]?.alt || `${project.title} project screenshot`} loading="lazy" decoding="async" width="800" height="500" />
      </Link>}
      <div className="project-body">
        <div className="project-meta-row"><p className="project-category">{project.categories[0]}</p><span className={`status status-${project.status.toLowerCase().replaceAll(' ', '-')}`}>{project.status}</span></div>
        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
        <div className="tag-row">{project.technologies.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div>
        <div className="project-actions">
          <Link to={`/projects/${project.slug}`} className="text-link">View Case Study <Icon name="arrow" /></Link>
          {project.liveUrl && <a className="text-link project-external-link" href={project.liveUrl} target="_blank" rel="noreferrer"><Icon name="external" />Live Website</a>}
          {project.githubUrl && <a className="text-link project-external-link" href={project.githubUrl} target="_blank" rel="noreferrer"><Icon name="github" />GitHub</a>}
        </div>
      </div>
    </article>
  );
}

function ScreenshotGallery({ project }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [touchStartX, setTouchStartX] = useState(null);
  const screenshots = project.screenshots;

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowLeft') setSelectedIndex((index) => (index - 1 + screenshots.length) % screenshots.length);
      if (event.key === 'ArrowRight') setSelectedIndex((index) => (index + 1) % screenshots.length);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, screenshots.length]);

  if (!screenshots.length) return null;
  const selectedScreenshot = selectedIndex === null ? null : screenshots[selectedIndex];
  const navigateBySwipe = (event) => {
    if (touchStartX === null || screenshots.length < 2) return;
    const distance = event.changedTouches[0].clientX - touchStartX;
    if (Math.abs(distance) > 50) {
      setSelectedIndex((index) => (index + (distance < 0 ? 1 : -1) + screenshots.length) % screenshots.length);
    }
    setTouchStartX(null);
  };

  return (
    <div className="case-gallery" aria-label={`${project.title} screenshots`}>
      {screenshots.map((screenshot, index) => (
        <button className="screenshot-tile" key={screenshot.src} onClick={() => setSelectedIndex(index)} aria-label={`Enlarge screenshot: ${screenshot.caption}`}>
          <img src={screenshot.src} alt={screenshot.alt} loading="lazy" decoding="async" />
          <span>{screenshot.caption}</span>
        </button>
      ))}
      {selectedScreenshot && <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${project.title} screenshot preview`} onClick={(event) => { if (event.target === event.currentTarget) setSelectedIndex(null); }}>
        <button className="lightbox-close" onClick={() => setSelectedIndex(null)} aria-label="Close screenshot preview">×</button>
        {screenshots.length > 1 && <button className="lightbox-nav lightbox-prev" onClick={() => setSelectedIndex((index) => (index - 1 + screenshots.length) % screenshots.length)} aria-label="Previous screenshot">‹</button>}
        <figure className="lightbox-figure" onTouchStart={(event) => setTouchStartX(event.touches[0].clientX)} onTouchEnd={navigateBySwipe}>
          <img src={selectedScreenshot.src} alt={selectedScreenshot.alt} />
          <figcaption>{selectedScreenshot.caption}</figcaption>
        </figure>
        {screenshots.length > 1 && <button className="lightbox-nav lightbox-next" onClick={() => setSelectedIndex((index) => (index + 1) % screenshots.length)} aria-label="Next screenshot">›</button>}
      </div>}
    </div>
  );
}

function FeaturedProjects() {
  const featuredGroups = projectGroups
    .filter((group) => group.id !== 'completed')
    .map((group) => ({ ...group, projects: getProjectsByGroup(group.id, projects.filter((project) => project.featured)) }))
    .filter((group) => group.projects.length > 0);
  return (
    <section id="projects" className="section">
      <SectionHeading eyebrow="Selected Work" title="Live products and development work." text="Explore production websites, active Vercel projects and selected completed work." />
      <div className="project-groups">{featuredGroups.map((group) => <section className="project-group" key={group.id}>
        <div className="project-group-heading"><h3>{group.title}</h3><p>{group.description}</p></div>
        <div className="featured-grid">{group.projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
      </section>)}</div>
      <div className="section-cta"><Link to="/projects" className="button button-secondary">Explore All Projects <Icon name="arrow" /></Link></div>
    </section>
  );
}

function Experience() {
  const timeline = [
    { period: '2025', title: 'Software Development Projects', place: 'Independent and Collaborative Work', text: 'Practical experience developing websites, backend APIs, database-driven platforms, intelligent systems and deployed applications.', tags: ['Full-stack', 'AI', 'Software'] },
    { period: '2019 — Present', title: 'Teacher', place: 'Aduonya AME Zion Basic School, Nsoatre, Ghana', text: 'Lesson preparation and delivery, learner assessment, classroom management, communication, problem solving and collaborative working.', tags: ['Education', 'Teaching'] },
    { period: 'Teaching Practice', title: 'Information and Communication Technology', place: 'Senior High School', text: 'ICT instruction, spreadsheet applications, practical demonstrations, troubleshooting, emerging technologies and digital literacy.', tags: ['ICT', 'Mentoring'] },
    { period: '2018 — 2019', title: 'National Service', place: 'Chiraa S.D.A. Junior High School', text: 'Teaching, learner support, lesson preparation and educational activities.', tags: ['National Service'] },
  ];
  return (
    <section id="experience" className="section">
      <SectionHeading eyebrow="Experience" title="Education and engineering, connected." />
      <div className="timeline">{timeline.map((item) => <article key={item.title}><div className="timeline-period">{item.period}</div><div className="timeline-line"><span /></div><div className="timeline-content"><p>{item.place}</p><h3>{item.title}</h3><p>{item.text}</p><div>{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
    </section>
  );
}

function Education() {
  const education = [
    ['Currently pursuing', 'Bachelor of Science in Information Technology Education', 'USTED, Kumasi, Ghana'],
    ['2015 — 2018', 'Diploma in Basic Education', 'Atebubu College of Education'],
    ['2011 — 2014', 'West African Senior School Certificate Examination', 'Chiraa Senior High School'],
  ];
  return (
    <section className="section section-tint">
      <SectionHeading eyebrow="Education" title="Academic foundation." />
      <div className="education-grid">{education.map(([period, title, place]) => <article key={title}><p>{period}</p><h3>{title}</h3><span>{place}</span></article>)}</div>
    </section>
  );
}

function Services() {
  const services = [
    ['Website Design and Development', 'Developing modern, responsive and accessible websites for individuals, businesses and organisations.', 'projects'],
    ['Full-Stack Web Development', 'Building integrated applications with interactive interfaces, backend services and database functionality.', 'projects'],
    ['Backend and API Development', 'Developing RESTful APIs, authentication systems, database integrations and application business logic.', 'projects'],
    ['Business Management Systems', 'Developing software for inventory, sales, membership management and business operations.', 'projects/skillbridge'],
    ['AI and Chatbot Integration', 'Integrating intelligent chatbots, machine learning models and AI-powered features into applications.', 'projects/prinbot'],
    ['Graphic Design and Branding', 'Creating logos, promotional materials, brand identities and professional digital graphics.', 'projects'],
  ];
  return (
    <section className="section">
      <SectionHeading eyebrow="Services" title="What I Can Build." text="Practical software and creative services grounded in real project experience." />
      <div className="services-grid">{services.map(([title, text, route], index) => <Link to={route.startsWith('projects/') ? `/${route}` : `/${route}`} className="service-card" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{text}</p><b>Explore <Icon name="arrow" /></b></Link>)}</div>
    </section>
  );
}

function ProjectsPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [technology, setTechnology] = useState('All');
  const [status, setStatus] = useState('All');
  const categories = useMemo(() => ['All', ...Array.from(new Set(projects.flatMap((project) => project.categories)))], []);
  const technologies = useMemo(() => ['All', ...Array.from(new Set(projects.flatMap((project) => project.technologies)))], []);
  const statuses = useMemo(() => ['All', ...Array.from(new Set(projects.map((project) => project.status)))], []);
  const filtered = projects.filter((project) =>
    (category === 'All' || project.categories.includes(category)) &&
    (technology === 'All' || project.technologies.includes(technology)) &&
    (status === 'All' || project.status === status) &&
    (`${project.title} ${project.shortDescription} ${project.technologies.join(' ')}`).toLowerCase().includes(search.toLowerCase())
  );
  const visibleGroups = projectGroups
    .map((group) => ({ ...group, projects: getProjectsByGroup(group.id, filtered) }))
    .filter((group) => group.projects.length > 0);
  const clear = () => { setSearch(''); setCategory('All'); setTechnology('All'); setStatus('All'); };
  useEffect(() => { document.title = 'Projects | Owusu Boateng'; }, []);
  return (
    <main className="page-main">
      <section className="page-hero"><p className="eyebrow">Project Archive</p><h1>Work across software, AI and the web.</h1><p>Browse live production sites, Vercel development projects and selected completed work.</p></section>
      <section className="section project-directory">
        <div className="project-tools">
          <label className="search-field"><Icon name="search" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects" aria-label="Search projects" /></label>
          <label><span>Category</span><select value={category} onChange={(event) => setCategory(event.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Technology</span><select value={technology} onChange={(event) => setTechnology(event.target.value)}>{technologies.map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Status</span><select value={status} onChange={(event) => setStatus(event.target.value)}>{statuses.map((item) => <option key={item}>{item}</option>)}</select></label>
          <button className="clear-button" onClick={clear}>Clear filters</button>
        </div>
        {visibleGroups.length ? <div className="project-groups">{visibleGroups.map((group) => <section className="project-group" key={group.id}>
          <div className="project-group-heading"><h2>{group.title}</h2><p>{group.description}</p></div>
          <div className="featured-grid">{group.projects.map((project) => <ProjectCard key={project.id} project={project} />)}</div>
        </section>)}</div> : <div className="empty-state"><h3>No matching projects</h3><p>Try clearing a filter or using a broader search.</p><button className="button" onClick={clear}>Clear filters</button></div>}
      </section>
    </main>
  );
}

function ProjectDetails() {
  const slug = window.location.pathname.split('/').filter(Boolean)[1];
  const project = projects.find((item) => item.slug === slug);
  useEffect(() => {
    if (project) {
      document.title = `${project.title} | Owusu Boateng`;
      const description = document.querySelector('meta[name="description"]');
      if (description) description.setAttribute('content', project.shortDescription);
    }
  }, [project]);
  if (!project) return <NotFound />;
  const related = projects.filter((item) => project.relatedProjects.includes(item.slug));
  return (
    <main className="page-main">
      <section className="case-hero">
        <Link to="/projects" className="back-link">← All projects</Link>
        <p className="eyebrow">{project.categories.join(' / ')}</p>
        <h1>{project.title}</h1>
        <h2>{project.subtitle}</h2>
        <p>{project.shortDescription}</p>
        <div className="button-row">
          {project.liveUrl && <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">Visit Live Website <Icon name="external" /></a>}
          {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">View GitHub <Icon name="github" /></a>}
        </div>
      </section>
      <section className="case-content">
        <aside className="case-meta">
          <div><span>Status</span><b>{project.status}</b></div><div><span>Role</span><b>{project.role}</b></div><div><span>Year</span><b>{project.year}</b></div>
        </aside>
        <div className="case-main">
          <ScreenshotGallery project={project} />
          <section><p className="eyebrow">Overview</p><h2>What this project addresses</h2><p>{project.shortDescription}</p></section>
          {project.features.length > 0 && <section><p className="eyebrow">Implemented scope</p><h2>Core features</h2><div className="check-grid">{project.features.map((feature) => <span key={feature}><Icon name="check" />{feature}</span>)}</div></section>}
          {project.plannedFeatures.length > 0 && <section><p className="eyebrow">Development scope</p><h2>Planned or ongoing</h2><div className="check-grid planned">{project.plannedFeatures.map((feature) => <span key={feature}>{feature}</span>)}</div></section>}
          <section><p className="eyebrow">Technology</p><h2>Technology stack</h2><div className="tag-row large">{project.technologies.map((item) => <span key={item}>{item}</span>)}</div></section>
          <section><p className="eyebrow">Contribution</p><h2>My role</h2><p>{project.role} — {project.contributions.join('. ')}</p></section>
          <section><p className="eyebrow">Engineering</p><h2>Architecture and challenges</h2><p><strong>Architecture:</strong> {project.architecture}</p>{project.challenges.map((challenge) => <p key={challenge}><strong>Challenge:</strong> {challenge}</p>) }{project.solutions.map((solution) => <p key={solution}><strong>Solution:</strong> {solution}</p>)}</section>
          <section><p className="eyebrow">Lessons</p><h2>What I learned</h2><p>{project.lessonsLearned}</p></section>
          {related.length > 0 && <section><p className="eyebrow">Related work</p><h2>Explore next</h2><div className="featured-grid compact">{related.map((item) => <ProjectCard key={item.id} project={item} />)}</div></section>}
        </div>
      </section>
    </main>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', category: 'General Enquiry', subject: '', message: '', website: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });
  const submit = async (event) => {
    event.preventDefault();
    setStatus({ type: '', message: '' });
    if (form.name.trim().length < 2 || form.subject.trim().length < 3 || form.message.trim().length < 10) {
      setStatus({ type: 'error', message: 'Please add a valid name, subject and message.' });
      return;
    }
    setSending(true);
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'The message could not be sent.');
      setStatus({ type: 'success', message: 'Your message was accepted. Thank you for reaching out.' });
      setForm({ name: '', email: '', category: 'General Enquiry', subject: '', message: '', website: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error.message });
    } finally {
      setSending(false);
    }
  };
  return (
    <section id="contact" className="section contact-section">
      <div className="contact-copy">
        <p className="eyebrow">Contact</p><h2>Let's Build Something Together</h2>
        <p>Have a project in mind, a collaboration opportunity or a technical challenge? I'd love to hear from you.</p>
        <div className="contact-details"><a href={`mailto:${profile.email}`}><Icon name="mail" /><span><small>Email</small>{profile.email}</span></a><a href={`tel:${profile.phone}`}><span className="contact-symbol">T</span><span><small>Phone</small>{profile.phoneDisplay}</span></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /><span><small>LinkedIn</small>Owusu Boateng</span></a></div>
      </div>
      <form className="contact-form" onSubmit={submit} noValidate>
        <div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex="-1" autoComplete="off" value={form.website} onChange={update} /></label></div>
        <div className="form-grid">
          <label><span>Full name</span><input name="name" value={form.name} onChange={update} required placeholder="Your name" /></label>
          <label><span>Email address</span><input type="email" name="email" value={form.email} onChange={update} required placeholder="you@example.com" /></label>
          <label><span>Enquiry category</span><select name="category" value={form.category} onChange={update}>{['Software Development', 'Website Development', 'Graphic Design', 'AI and Automation', 'Employment Opportunity', 'Internship Opportunity', 'Project Collaboration', 'General Enquiry'].map((item) => <option key={item}>{item}</option>)}</select></label>
          <label><span>Subject</span><input name="subject" value={form.subject} onChange={update} required placeholder="How can I help?" /></label>
          <label className="full"><span>Message</span><textarea name="message" value={form.message} onChange={update} required rows="6" placeholder="Tell me about your project or opportunity." /></label>
        </div>
        {status.message && <p className={`form-status ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.message}</p>}
        <button className="button" type="submit" disabled={sending}>{sending ? 'Sending...' : 'Send Message'} {!sending && <Icon name="arrow" />}</button>
      </form>
    </section>
  );
}

function Footer() {
  const links = [['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'], ['Experience', 'experience'], ['Contact', 'contact']];
  const go = (id) => {
    if (window.location.pathname !== '/') navigate('/');
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 40);
  };
  return (
    <footer className="footer">
      <div className="footer-grid"><div><button className="footer-brand" onClick={() => go('home')}>OB</button><p>Full-stack software developer, graphic designer and IT educator building practical digital solutions through technology, creativity and innovation.</p></div>
        <div><h3>Navigate</h3>{links.map(([label, id]) => <button key={id} onClick={() => go(id)}>{label}</button>)}</div>
        <div><h3>Connect</h3><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={`mailto:${profile.email}`}>Email</a><a href={profile.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Owusu Boateng</span><a href={profile.cvPath} target="_blank" rel="noreferrer">View CV</a></div>
    </footer>
  );
}

function NotFound() {
  useEffect(() => { document.title = 'Page Not Found | Owusu Boateng'; }, []);
  return <main className="not-found"><p className="eyebrow">404</p><h1>This page could not be found.</h1><p>The link may have changed or the content may no longer be available.</p><Link to="/" className="button">Return Home</Link></main>;
}

function HomePage() {
  useEffect(() => {
    document.title = 'Owusu Boateng | Full-Stack Software Developer & Graphic Designer';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute('content', 'Explore the portfolio of Owusu Boateng, a Ghana-based full-stack software developer, graphic designer and IT educator building web applications, intelligent systems and digital business solutions.');
  }, []);
  return <main><Hero /><About /><Skills /><FeaturedProjects /><Experience /><Education /><Services /><Contact /></main>;
}

function ContactPage() {
  useEffect(() => { document.title = 'Contact Owusu Boateng'; }, []);
  return <main className="page-main"><section className="page-hero"><p className="eyebrow">Contact</p><h1>Start a conversation.</h1></section><Contact /></main>;
}

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener('popstate', update);
    return () => window.removeEventListener('popstate', update);
  }, []);
  let content;
  if (path === '/') content = <HomePage />;
  else if (path === '/projects') content = <ProjectsPage />;
  else if (path === '/contact') content = <ContactPage />;
  else if (path.startsWith('/projects/')) content = <ProjectDetails />;
  else content = <NotFound />;
  return <><Navigation />{content}<Footer /><BackToTop /></>;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const handle = () => setVisible(window.scrollY > 700);
    window.addEventListener('scroll', handle, { passive: true });
    return () => window.removeEventListener('scroll', handle);
  }, []);
  if (!visible) return null;
  return <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">↑</button>;
}
