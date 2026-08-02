import React, { useEffect, useState } from 'react';
import profilePhoto from '../public/Profile_Photo.jpg';
import cvFile from '../public/CV - Achintha Perera.pdf';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Arsenal', href: '#arsenal' },
  { label: 'Publications', href: '#publications' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

const experience = [
  {
    company: 'IFS R&D International (Pvt) Ltd',
    role: 'Associate Software Engineer & Trainee',
    period: 'Aug 2025 - Present',
    status: 'Hybrid',
    domain: 'R&D Aerospace & Defense - Aviation Maintenance Solution',
    highlights: [
      'Contributed to enterprise-level software solutions across development and testing responsibilities.',
      'Presented an AI POC for automatically generating TAR scripts during an IFS Tech Talk, reducing manual effort and accelerating testing cycles.',
      'Developed an AI-powered test coverage monitoring tool to improve engineering efficiency and quality.',
      'Collaborated effectively in Agile teams with a strong focus on reliability and accountability.',
    ],
    skills: ['Aurena', 'PL/SQL', 'Java', 'Selenium E2E', 'Grafana', 'Agile', 'AI Automation'],
  },
  {
    company: 'Digital Mobility Solutions Lanka PLC (PickMe)',
    role: 'Software Engineer Intern',
    period: 'Aug 2024 - Aug 2025',
    status: 'On-site',
    domain: 'Driver Application - Backend Developer',
    highlights: [
      'Delivered scalable backend solutions using Golang and PHP for a leading mobility platform.',
      'Worked with real-time ride-matching logic, live driver heartbeat processing, and H3 hexagonal mapping.',
      'Contributed to full-cycle development, system enhancements, and debugging in a fast-paced Agile team.',
    ],
    skills: ['Go', 'PHP', 'Laravel', 'GCP', 'Jenkins', 'Kibana', 'Grafana'],
  },
  {
    company: 'Bellvantage (Pvt) Ltd',
    role: 'Software Engineer Intern',
    period: 'Jun 2024 - Aug 2024',
    status: 'Hybrid',
    domain: 'Insurance Brokers System, SLIC System',
    highlights: [
      'Contributed to a browser-based enterprise application managing clients, agents, and insurance workflows.',
      'Digitized core brokerage processes and improved operational efficiency across the business flow.',
      'Worked across .NET, C#, ASP.NET, SQL Server, and QA responsibilities.',
    ],
    skills: ['.NET Framework', 'C#', 'ASP.NET', 'SQL Server', 'QA'],
  },
];

const projects = [
  {
    title: 'LAWrence',
    subtitle: 'Legal AI Research Assistant',
    summary: 'University of Westminster SDGP project built with React and Flask, with a RAG chatbot, glossary, templates, and newsletters.',
    details: [
      'Built to reduce legal research friction with a personalized precedent and case-law assistant.',
      'Included a RAG model, editable document templates, and a term glossary for legal workflows.',
      'Designed as a polished prototype for academic and practical legal assistance scenarios.',
    ],
    skills: ['React', 'Flask', 'Python', 'JavaScript', 'RAG', 'LLM Fine-tuning'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'green',
  },
  {
    title: 'MailSentry',
    subtitle: 'Spam Detection Engine',
    summary: 'End-to-end ML system classifying emails with 97%+ accuracy using NLP pipelines and model comparison.',
    details: [
      'Processed 6,000+ emails using tokenization, lemmatization, stopword removal, and TF-IDF.',
      'Compared Naive Bayes, SVM, Random Forest, Logistic Regression, and Gradient Boosting.',
      'Optimized with GridSearchCV and 5-fold cross-validation for a production-ready prediction flow.',
    ],
    skills: ['Python', 'LangChain', 'scikit-learn', 'NLTK', 'NLP', 'Text Classification'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'blue',
  },
  {
    title: 'IBS',
    subtitle: 'Insurance Brokers System',
    summary: 'Enterprise web application for branch networks that automated settlements, receipts, commissions, incentives, and renewals.',
    details: [
      'Streamlined workflows for broker operations and reduced manual workload.',
      'Built with .NET Framework, ASP.NET, C#, and SQL Server.',
      'Focused on digitizing insurance brokerage processes end to end.',
    ],
    skills: ['.NET Framework', 'ASP.NET', 'C#', 'SQL Server'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'cyan',
  },
  {
    title: 'HealthFlow',
    subtitle: 'Management API',
    summary: 'Java RESTful API covering patient and doctor management, scheduling, records, prescriptions, and billing.',
    details: [
      'Implemented strict resource mapping and API testing via Postman.',
      'Structured with OOP and JAX-RS for scalable service design.',
      'Focused on maintainable API boundaries and enterprise-style backend patterns.',
    ],
    skills: ['Java', 'REST API', 'JAX-RS', 'HTTP', 'Maven', 'Postman'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'violet',
  },
  {
    title: 'Sliding Grid Pathfinding Engine',
    subtitle: 'Algorithmic Java Puzzle Solver',
    summary: 'Java application where movement continues until obstacles are hit, focusing on pathfinding logic and performance.',
    details: [
      'Focused on optimal movement calculations across cardinal directions.',
      'Explored pathfinding logic, data structures, algorithms, and testing.',
      'Built as a performance-oriented Java problem-solving exercise.',
    ],
    skills: ['Java', 'OOP', 'Data Structures', 'Algorithms', 'Performance Testing'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'blue',
  },
  {
    title: 'ShopCore E-Commerce Platform',
    subtitle: 'Java Swing Retail System',
    summary: 'Java-based e-commerce application with a manager console and Swing GUI for browsing, carting, and pricing workflows.',
    details: [
      'Included add, delete, and save product operations in the manager console.',
      'Provided a Java Swing GUI for browsing items and viewing pricing.',
      'Reliably tested using JUnit for unit-level validation.',
    ],
    skills: ['Java', 'OOP', 'Java Swing', 'JUnit', 'Unit Testing'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'green',
  },
  {
    title: 'Online Bookstore Management System',
    subtitle: 'Full-stack Bookstore Platform',
    summary: 'Full-stack platform with secure authentication and dynamic content handling for bookstore operations.',
    details: [
      'Used JWT and Spring Security for authentication.',
      'Built with MySQL, Spring Boot, and Node.js.',
      'Focused on secure and dynamic administrative workflows.',
    ],
    skills: ['MySQL', 'Spring Boot', 'Node.js', 'JWT', 'Spring Security'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'cyan',
  },
  {
    title: 'GDSE Academic Records Platform',
    subtitle: 'Java CLI Student Records Tool',
    summary: 'Java CLI application for tracking student marks and academic records.',
    details: [
      'Built as a practical academic records management exercise.',
      'Focused on command-line interaction and data handling.',
    ],
    skills: ['Java', 'CLI', 'Data Handling'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'violet',
  },
  {
    title: 'SeatFlow Theatre System',
    subtitle: 'Java CLI Ticket Allocation System',
    summary: 'Java CLI system for managing ticket and seat allocations with real-time tracking.',
    details: [
      'Focused on allocation logic and transactional workflow handling.',
      'Built as part of early systems development practice.',
    ],
    skills: ['Java', 'CLI', 'Seat Allocation', 'Tracking'],
    repo: 'https://github.com/AchinthaPerera21',
    demo: 'https://github.com/AchinthaPerera21',
    accent: 'blue',
  },
];

const mainProjects = projects.slice(0, 4);
const secondaryProjects = projects.slice(4);

const publications = [
  {
    title: 'CLEAN ARCHITECTURE IN GO: THE PRACTICAL GUIDE',
    source: 'Medium',
    url: 'https://medium.com/p/clean-architecture-in-go-the-practical-guide-78222fbcdc12?source=social.linkedin&_nonce=79zNTYuN',
    summary: 'Practical implementation of clean architecture in Go, explaining the Domain layer, application orchestration, interface adapters, explicit dependency wiring, singleflight-based database protection, and graceful shutdown.',
  },
  {
    title: 'BUILDING SCALABLE GO SERVICES WITH CLEAN ARCHITECTURE',
    source: 'Medium',
    url: 'https://medium.com/p/building-scalable-go-services-with-clean-architecture-bd887f34b242?source=social.linkedin&_nonce=hejlgURU',
    summary: 'Explores how decoupling core business rules from technical details helps solve testing difficulties and rigid dependencies while scaling Go applications.',
  },
];

const arsenal = {
  'Core Languages': ['Go', 'Java', 'Python', 'C#', 'PHP', 'JavaScript', 'SQL', 'HTML/CSS'],
  'Backend & Architecture': ['Clean Architecture', 'Spring Boot', 'Laravel', '.NET Framework', 'Node.js', 'Flask', 'JAX-RS'],
  'AI / ML': ['LangChain', 'RAG', 'LLM Fine-tuning', 'Prompt Engineering', 'Gemini API', 'OpenAI APIs'],
  'DevOps & Tools': ['GCP', 'AWS', 'Jenkins', 'Grafana', 'Selenium', 'Appium', 'JUnit', 'Git', 'GitHub'],
};

const badges = [
  'CODEDROP Hackathon',
  'CodeSprint 8',
  'AI Bootcamp Series & Hackathon',
  'Comprehensive Master Java Developer',
  'GIT 101',
  'Cloud Computing with AWS',
  'CodeSprint 7.0',
  'Create Hotstar Clone HTML, CSS & JS',
  'GitHub & Version Control',
  'React & React Native Cross-Platform Bootcamp',
];

const communities = {
  technical: [
    'IEEE Student Branch of IIT - Member',
    'Mozilla Campus Club IIT - Volunteer, Events & Logistics Team',
    'Women in FOSS & Mozilla Campus Club - CODEDROP Hackathon organizing committee',
  ],
  social: [
    'Rotaract Club of IIT - Active Member',
    'Panadura Health & Wellness Program - Project Planner & Coordinator',
    'Lyceum International Schools - Editor, Sinhala Literary Society / Subhasa Magazine',
  ],
};

const testimonials = [
  {
    quote: 'What truly set Achintha apart was his ability to effectively contribute across multiple roles... actively involved in several AI-focused proof-of-concept initiatives.',
    author: 'Dinul Dassanayake, Project Manager at Predictiv AI',
  },
  {
    quote: 'Demonstrated strong backend development skills, particularly in Golang and PHP, delivering high-quality and scalable solutions.',
    author: 'Kasun Madushanka, Platform Backend Engineer',
  },
  {
    quote: 'What stood out most was his ability to contribute across multiple roles handling both developer and QA responsibilities with confidence and efficiency... Achintha is also a creative thinker who approaches problems with a fresh perspective.',
    author: 'Tharuka Nisal, Software Engineer at IFS',
  },
  {
    quote: 'Achintha contributed to both automation initiatives and core software development tasks with strong ownership and accountability... demonstrated solid fundamentals in coding, debugging, and test automation, along with a good understanding of Agile practices.',
    author: 'Theja Jayarathne, Senior Technical Project Manager',
  },
  {
    quote: 'He is a dedicated and responsible individual who consistently demonstrated a strong willingness to learn and grow. Achintha is always open to exploring new technologies and quickly adapts to new environments.',
    author: 'Ruwan Dissanayake, Architect / Director Software Engineering',
  },
  {
    quote: 'He is highly dedicated when entrusted with responsibilities and consistently demonstrates enthusiasm in taking on new challenges and exploring new technologies.',
    author: 'Bisandi Jayasundera, QA Engineer',
  },
  {
    quote: 'He actively supported development activities, contributed to unit testing efforts, and showed a clear understanding of the importance of delivering reliable, high-quality software... He collaborated effectively with cross-functional teams, communicated clearly... and was always open to feedback.',
    author: 'Kanchana Jayalath, Head of Operations, Products and SQA',
  },
];

const education = [
  {
    institution: 'University of Westminster / IIT',
    degree: 'BSc (Hons) Computer Science',
    period: 'Sep 2022 - Sep 2027',
  },
  {
    institution: 'IJSE - Institute of Software Engineering',
    degree: 'Comprehensive Master Java Developer (CMJD)',
    period: 'Dec 2022 - Oct 2023',
  },
  {
    institution: 'Informatics Institute of Technology',
    degree: 'Preparatory Course in Higher Education (PCHE)',
    period: 'Jun 2022 - Sep 2022',
  },
  {
    institution: 'Lyceum International School',
    degree: 'Advanced Level (Mathematics Stream)',
    period: 'May 2009 - Jul 2020',
  },
];

const referees = [
  {
    name: 'Dr. Prasad Samarasinghe',
    role: 'Managing Director / Director',
    organization: 'Bellvantage (Pvt) Ltd / HNB PLC',
    email: 'prasad_samarasinghe@yahoo.com',
  },
  {
    name: 'Nilantha Wijayanatha',
    role: 'Vice President Engineering Excellence',
    organization: 'IFS R&D International Pvt Ltd',
    email: 'nilantha.wijayanatha@ifs.com',
  },
];

function Icon({ name }) {
  const icons = {
    github: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .5C5.73.5.5 5.84.5 12.44c0 5.28 3.44 9.76 8.21 11.35.6.12.82-.27.82-.58v-2.1c-3.34.75-4.04-1.66-4.04-1.66-.55-1.45-1.34-1.84-1.34-1.84-1.1-.78.09-.76.09-.76 1.22.09 1.86 1.28 1.86 1.28 1.08 1.93 2.83 1.37 3.52 1.05.11-.8.42-1.37.76-1.68-2.67-.31-5.48-1.38-5.48-6.13 0-1.35.47-2.46 1.24-3.33-.13-.31-.54-1.57.12-3.27 0 0 1.01-.33 3.31 1.27.96-.27 1.98-.4 3-.4s2.04.13 3 .4c2.3-1.6 3.31-1.27 3.31-1.27.66 1.7.25 2.96.12 3.27.77.87 1.24 1.98 1.24 3.33 0 4.76-2.81 5.81-5.49 6.11.43.39.81 1.15.81 2.32v3.44c0 .31.22.7.82.58 4.77-1.59 8.21-6.07 8.21-11.35C23.5 5.84 18.27.5 12 .5Z" />
      </svg>
    ),
    linkedin: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5ZM.25 8.4h4.5V23h-4.5V8.4Zm7.31 0h4.31v1.99h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.02 5.42 6.95V23h-4.5v-7.55c0-1.8-.03-4.11-2.5-4.11-2.5 0-2.88 1.95-2.88 3.98V23h-4.49V8.4Z" />
      </svg>
    ),
    mail: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5L4 8V6l8 5 8-5v2Z" />
      </svg>
    ),
  };

  return icons[name];
}

function App() {
  const [communityTab, setCommunityTab] = useState('technical');
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTestimonialIndex((index) => (index + 1) % testimonials.length);
    }, 4000);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="logo" href="#top" aria-label="Go to top">
          AP
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-socials">
          <a href="https://github.com/AchinthaPerera21" target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <Icon name="github" />
          </a>
          <a href="https://www.linkedin.com/in/achintha-perera-dev" target="_blank" rel="noreferrer" aria-label="LinkedIn profile">
            <Icon name="linkedin" />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero section-grid">
          <div className="hero-copy">
            <span className="eyebrow">Associate Software Engineer at IFS</span>
            <h1>Achintha Perera</h1>
            <p className="subtitle">Associate Software Engineer | Computer Science Undergraduate</p>
            <p className="hero-text">
              Final-year BSc (Hons) Computer Science undergraduate at IIT, affiliated with the University of Westminster, and a Diploma holder in Comprehensive Master Java Development from IJSE. I engineer scalable backend systems, AI-driven automation, and dependable enterprise software with a sharp focus on quality, speed, and maintainability.
            </p>
            <div className="hero-contact">
              <a href="mailto:achinthaperera02@gmail.com">
                <Icon name="mail" /> achinthaperera02@gmail.com
              </a>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href={cvFile} download="CV - Achintha Perera.pdf" target="_blank" rel="noreferrer">
                Download CV
              </a>
              <a className="btn btn-secondary" href="https://github.com/AchinthaPerera21" target="_blank" rel="noreferrer">
                <Icon name="github" /> Explore My Code
              </a>
              <a className="btn btn-ghost" href="#projects">
                View My Work
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="frame">
              <img src={profilePhoto} alt="Achintha Perera" />
            </div>
          </div>
        </section>

        <section id="about" className="section split-layout">
          <div className="section-heading">
            <span>About</span>
            <h2>The 360° View</h2>
          </div>
          <div className="about-cards">
            <article className="glass-card">
              <h3>Professional Drive</h3>
              <p>
                Final-year BSc (Hons) Computer Science undergraduate at the Informatics Institute of Technology (IIT), affiliated with the University of Westminster, UK. I hold a Comprehensive Master Java Developer diploma from IJSE and currently work at IFS contributing to enterprise-level solutions. My journey spans full-cycle development, debugging, system enhancement, and AI-driven automation across IFS, PickMe, and Bellvantage.
              </p>
            </article>
            <article className="glass-card">
              <h3>Culture & Precision</h3>
              <p>
                Outside the IDE, I stay sharp through basketball and chess, enjoy Western music, and take part in student organizations such as Rotaract, Drama, IEEE, and Mozilla Club events and logistics. I love to travel, connect with new people, and make the most out of every moment given to me in life.
              </p>
            </article>
          </div>
        </section>

        <section id="experience" className="section">
          <div className="section-heading">
            <span>Experience</span>
            <h2>Interactive Timeline</h2>
          </div>
          <div className="timeline">
            {experience.map((job) => (
              <article key={job.company} className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3>{job.company}</h3>
                    <p>
                      {job.role} <span>• {job.period}</span>
                    </p>
                  </div>
                  <span className={`status ${job.status === 'Hybrid' ? 'status-hybrid' : 'status-onsite'}`}>
                    {job.status}
                  </span>
                </div>
                <p className="domain">{job.domain}</p>
                <ul>
                  {job.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="chip-row">
                  {job.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <div className="section-heading">
            <span>Projects</span>
            <h2>All Projects</h2>
          </div>
          <div className="project-row project-row--primary">
            {mainProjects.map((project) => (
              <article key={project.title} className={`project-card accent-${project.accent}`}>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <small>{project.summary}</small>
                <ul className="project-bullets">
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <div className="chip-row">
                  {project.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
                <div className="hero-actions compact">
                  <a className="btn btn-secondary" href={project.repo} target="_blank" rel="noreferrer">
                    View Repo
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="project-row project-row--secondary">
            {secondaryProjects.map((project) => (
              <article key={project.title} className={`project-card accent-${project.accent}`}>
                <h3>{project.title}</h3>
                <p>{project.subtitle}</p>
                <small>{project.summary}</small>
                <ul className="project-bullets">
                  {project.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
                <div className="chip-row">
                  {project.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
                <div className="hero-actions compact">
                  <a className="btn btn-secondary" href={project.repo} target="_blank" rel="noreferrer">
                    View Repo
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="publications" className="section">
          <div className="section-heading">
            <span>Publications</span>
            <h2>Technical Writing</h2>
          </div>
          <div className="project-grid publication-grid">
            {publications.map((item) => (
              <article key={item.title} className="glass-card publication-card">
                <span className="project-kicker">{item.source}</span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                <a className="btn btn-ghost" href={item.url} target="_blank" rel="noreferrer">
                  Read Article
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="arsenal" className="section">
          <div className="section-heading">
            <span>Arsenal</span>
            <h2>Technical Matrix</h2>
          </div>
          <div className="skill-matrix">
            {Object.entries(arsenal).map(([label, items]) => (
              <article key={label} className="glass-card skill-card">
                <h3>{label}</h3>
                <div className="chip-row wrap">
                  {items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <span>Credentials</span>
            <h2>Licenses & Community Impact</h2>
          </div>
          <div className="badge-row">
            {badges.map((badge) => (
              <span key={badge} className="badge">
                {badge}
              </span>
            ))}
          </div>
          <div className="community-shell">
            <div className="tab-bar">
              <button className={communityTab === 'technical' ? 'active' : ''} onClick={() => setCommunityTab('technical')}>
                Tech / Engineering
              </button>
              <button className={communityTab === 'social' ? 'active' : ''} onClick={() => setCommunityTab('social')}>
                Social Impact
              </button>
            </div>
            <div className="glass-card">
              <ul className="community-list">
                {communities[communityTab].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <span>Social Proof</span>
            <h2>Testimonial Carousel</h2>
          </div>
          <div className="testimonial-shell">
            <div className="testimonial-track" style={{ transform: `translateX(-${testimonialIndex * 100}%)` }}>
              {testimonials.map((item) => (
                <article className="testimonial-card" key={item.author}>
                  <p>“{item.quote}”</p>
                  <strong>{item.author}</strong>
                </article>
              ))}
            </div>
          </div>
          <div className="testimonial-dots" aria-label="Testimonial controls">
            {testimonials.map((item, index) => (
              <button
                key={item.author}
                className={index === testimonialIndex ? 'active' : ''}
                onClick={() => setTestimonialIndex(index)}
                aria-label={`View testimonial from ${item.author}`}
              />
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <div className="section-heading">
            <span>Education</span>
            <h2>Academic Credentials</h2>
          </div>
          <div className="timeline">
            {education.map((item) => (
              <article key={item.institution} className="timeline-card">
                <div className="timeline-header">
                  <div>
                    <h3>{item.institution}</h3>
                    <p>
                      {item.degree} <span>• {item.period}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <span>Referees</span>
            <h2>Non-Related Referees</h2>
          </div>
          <div className="skill-matrix referee-grid">
            {referees.map((referee) => (
              <article key={referee.name} className="glass-card skill-card">
                <h3>{referee.name}</h3>
                <p>{referee.role}</p>
                <p>{referee.organization}</p>
                <div className="chip-row wrap">
                  <span>{referee.email}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact-section">
          <div className="section-heading">
            <span>Contact</span>
            <h2>Let’s Build Something Sharp</h2>
          </div>
          <div className="contact-card">
            <a className="btn btn-primary" href="mailto:achinthaperera02@gmail.com">
              <Icon name="mail" /> Send Email
            </a>
            <a className="btn btn-ghost" href={cvFile} download="CV - Achintha Perera.pdf" target="_blank" rel="noreferrer">
              Download CV
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <div className="footer-brand">Achintha Perera</div>
          <p>Associate Software Engineer • Computer Science Undergraduate</p>
        </div>
        <div className="footer-links">
          <a href="https://github.com/AchinthaPerera21" target="_blank" rel="noreferrer">
            <Icon name="github" /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/achintha-perera-dev" target="_blank" rel="noreferrer">
            <Icon name="linkedin" /> LinkedIn
          </a>
          <a href={cvFile} download="CV - Achintha Perera.pdf" target="_blank" rel="noreferrer">
            CV
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
