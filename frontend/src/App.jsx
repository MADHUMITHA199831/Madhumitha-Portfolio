import { useState, useEffect } from 'react';
import profilePhoto from './assets/profile.jpg';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const projects = [
  {
    id: '01',
    category: 'Full-Stack & AI Concept',
    title: 'Madhu Bridal Henna — Discovery & Booking Platform',
    description:
      'A full-stack wedding mehndi discovery application with personalized design recommendations, artist portfolio directory, and an integrated reservation workflow.',
    highlights: [
      'Personalized recommendation logic matching bridal preferences with design portfolios',
      'Integrated consultation scheduling and booking workflow',
      'React frontend connected with Node.js and Express RESTful API endpoints'
    ],
    tags: ['React', 'Node.js', 'Express', 'MySQL', 'REST API', 'AI Matching'],
    github: 'https://github.com/MADHUMITHA199831/Mehandi-website'
  },
  {
    id: '02',
    category: 'AI & Research',
    title: 'Mind-Controlled Password Authentication System',
    description:
      'Research on Brain-Computer Interfaces (BCI) using electroencephalogram (EEG) signals and machine learning to evaluate secure, password-free cognitive authentication.',
    highlights: [
      'Multi-channel raw EEG dataset processing and signal filtering',
      'Machine learning classification for unique cognitive thought pattern recognition',
      'Exploration of hands-free biometric verification methods'
    ],
    tags: ['Python', 'Machine Learning', 'EEG / BCI', 'Signal Processing'],
    github: 'https://github.com/MADHUMITHA199831'
  },
  {
    id: '03',
    category: 'Frontend Engineering',
    title: 'Modern E-Commerce Storefront',
    description:
      'A responsive web shopping platform featuring dynamic product filtering, cart state management, structured forms, and mobile-optimized layouts.',
    highlights: [
      'Real-time product filtering, search, and category sorting',
      'Persistent shopping cart state using browser storage APIs',
      'Fast-loading responsive interface designed with clean semantic HTML and modern CSS'
    ],
    tags: ['JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Design'],
    github: 'https://github.com/MADHUMITHA199831/ecommerce'
  },
  {
    id: '04',
    category: 'Full-Stack Application',
    title: 'Full-Stack Portfolio & Recruiter Inquiry System',
    description:
      'A production-ready web application with an in-browser ATS resume preview, structured showcase, and an Express REST API saving recruiter messages to MySQL.',
    highlights: [
      'Built using React 18, Vite, and minimal glassmorphism design styling',
      'Node.js REST API with security headers, CORS, and connection pooling',
      'Relational MySQL schema for validated recruiter inquiry persistence'
    ],
    tags: ['React', 'Vite', 'Node.js', 'Express', 'MySQL', 'REST API'],
    github: 'https://github.com/MADHUMITHA199831'
  }
];

const skillCategories = [
  {
    title: 'Frontend Development',
    skills: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Responsive Layouts', 'State Management', 'Vite']
  },
  {
    title: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Middleware', 'Input Validation', 'Error Handling']
  },
  {
    title: 'Databases',
    skills: ['MySQL 8', 'Relational Schema Design', 'SQL Queries & Joins', 'Connection Pooling', 'CRUD Operations']
  },
  {
    title: 'AI & Machine Learning',
    skills: ['Machine Learning Fundamentals', 'Large Language Models (LLMs)', 'Prompt Engineering', 'EEG / BCI Research']
  },
  {
    title: 'Tools & Workflow',
    skills: ['Git & GitHub', 'VS Code', 'Postman', 'npm / pnpm', 'Chrome DevTools']
  },
  {
    title: 'Professional Strengths',
    skills: ['Technical Recruitment Knowledge', 'Cross-Functional Communication', 'Agile Mindset', 'Business Strategy (MBA)']
  }
];

const experiences = [
  {
    role: 'AI & Machine Learning Intern',
    company: 'R Sun Technologies',
    period: 'Jun 2026 — Jun 2026',
    location: 'Hybrid',
    type: 'Internship',
    points: [
      'Explored machine learning algorithm implementation and data evaluation workflows.',
      'Studied dataset preprocessing, feature extraction, and model accuracy benchmarking.',
      'Investigated practical applications of generative AI and prompt design in modern web platforms.'
    ]
  },
  {
    role: 'Full-Stack Developer Intern',
    company: 'KevellGuru',
    period: 'Apr 2024 — Jan 2025',
    location: 'Madurai, India',
    type: 'Internship (10 Months)',
    points: [
      'Developed responsive, accessible user interfaces and web forms with structured validation.',
      'Implemented component-based frontend structures and consumed backend REST APIs.',
      'Assisted in relational database updates and tested cross-browser compatibility.'
    ]
  },
  {
    role: 'IT Recruiter',
    company: 'Smiligence',
    period: 'Feb 2022 — Aug 2022',
    location: 'Madurai, India',
    type: 'Professional Experience',
    points: [
      'Screened and sourced software engineering candidates across diverse development stacks.',
      'Interacted with hiring managers to analyze technical job descriptions and project requirements.',
      'Gained clear insight into corporate recruitment expectations, team dynamics, and agile delivery.'
    ]
  }
];

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'NPR College of Engineering',
    period: 'Currently Pursuing',
    details: 'Postgraduate focus on Advanced Software Engineering, Relational Database Systems, and Web Application Architectures.'
  },
  {
    degree: 'Master of Business Administration (MBA)',
    institution: 'KLN College of Engineering',
    period: '2018 — 2020',
    details: 'Postgraduate degree covering Strategic Management, Business Analytics, Project Planning, and Team Communication.'
  },
  {
    degree: 'B.Sc. Computer Applications',
    institution: 'Lady Doak College',
    period: '2015 — 2018',
    details: 'Undergraduate study in Computer Science Fundamentals, Data Structures, Relational Databases, and Programming.'
  }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [copiedType, setCopiedType] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: 'Opportunity Discussion', message: '' });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'recruiter', 'projects', 'skills', 'experience', 'education', 'contact'];
      const scrollPosition = window.scrollY + 140;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
    setMenuOpen(false);
  };

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2500);
  };

  async function submitContact(e) {
    e.preventDefault();
    setSending(true);
    setStatus({ type: '', message: '' });

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: `[Subject: ${form.subject}] ${form.message.trim()}`
    };

    try {
      const response = await fetch(`${API}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Could not send message.');
      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been received and saved.'
      });
      setForm({ name: '', email: '', subject: 'Opportunity Discussion', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        message: `${err.message} (Please verify the backend server is running on http://localhost:5000)`
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="portfolio-app">
      {/* FLOATING COMPACT GLASS DOCK NAVBAR */}
      <div className="header-wrapper">
        <header className="header-dock">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <button
              className={activeSection === 'home' ? 'active' : ''}
              onClick={() => goTo('home')}
            >
              Overview
            </button>
            <button
              className={activeSection === 'recruiter' ? 'active' : ''}
              onClick={() => goTo('recruiter')}
            >
              Recruiter Hub
            </button>
            <button
              className={activeSection === 'projects' ? 'active' : ''}
              onClick={() => goTo('projects')}
            >
              Projects
            </button>
            <button
              className={activeSection === 'skills' ? 'active' : ''}
              onClick={() => goTo('skills')}
            >
              Skills
            </button>
            <button
              className={activeSection === 'experience' ? 'active' : ''}
              onClick={() => goTo('experience')}
            >
              Experience
            </button>
            <button
              className={activeSection === 'education' ? 'active' : ''}
              onClick={() => goTo('education')}
            >
              Education
            </button>
            <button
              className={activeSection === 'contact' ? 'active' : ''}
              onClick={() => goTo('contact')}
            >
              Contact
            </button>
          </nav>

          <span className="dock-separator"></span>

          <div className="header-actions">
            <button className="btn-resume-preview" onClick={() => setResumeModalOpen(true)}>
              Resume
            </button>
            <button className="btn-header-hire" onClick={() => goTo('contact')}>
              Hire Me
            </button>
          </div>
        </header>
      </div>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="status-pill">
                <span className="live-dot"></span>
                <span>OPEN TO IMMEDIATE HIRING &middot; FULL-TIME ROLES</span>
              </div>

              <h1 className="hero-title">
                Madhumitha P N
              </h1>

              <h2 className="hero-roles">
                Full-Stack Developer &middot; AI/ML Enthusiast &middot; MCA + MBA
              </h2>

              <p className="hero-lead">
                I build clean, responsive web applications using React, Node.js, Express, and MySQL. With a dual Master&rsquo;s background (MCA and MBA) and prior technical recruitment experience, I bring reliable code, clear communication, and an understanding of product priorities.
              </p>

              {/* Quick Profile Summary Box */}
              <div className="glass-summary-card">
                <div className="summary-item">
                  <span className="summary-label">Target Roles</span>
                  <span className="summary-val">Full-Stack Developer &middot; Frontend React &middot; Node.js Backend</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Qualifications</span>
                  <span className="summary-val">MCA (Pursuing) + MBA + B.Sc Computer Applications</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Availability</span>
                  <span className="summary-val">Immediate Joiner</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Location</span>
                  <span className="summary-val">Madurai &middot; Open to Bangalore, Chennai, Hyderabad, Remote</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="hero-actions">
                <button className="btn-primary" onClick={() => goTo('projects')}>
                  View Projects &rarr;
                </button>
                <button className="btn-secondary" onClick={() => goTo('contact')}>
                  Contact Me &rarr;
                </button>
              </div>

              {/* Direct Links */}
              <div className="contact-links-row">
                <a
                  href="https://www.linkedin.com/in/madhu-mitha-100742342"
                  target="_blank"
                  rel="noreferrer"
                  className="clean-link"
                >
                  LinkedIn Profile &rarr;
                </a>
                <a
                  href="https://github.com/MADHUMITHA199831"
                  target="_blank"
                  rel="noreferrer"
                  className="clean-link"
                >
                  GitHub Repos &rarr;
                </a>
                <button
                  className="clean-copy-btn"
                  onClick={() => copyToClipboard('madhupn3198@gmail.com', 'email')}
                  title="Click to copy email address"
                >
                  {copiedType === 'email' ? 'Email Copied!' : 'madhupn3198@gmail.com'}
                </button>
                <button
                  className="clean-copy-btn"
                  onClick={() => copyToClipboard('+919342631343', 'phone')}
                  title="Click to copy phone number"
                >
                  {copiedType === 'phone' ? 'Phone Copied!' : '+91 93426 31343'}
                </button>
              </div>
            </div>

            {/* Profile Photo Display */}
            <div className="hero-photo-wrap">
              <div className="photo-glass-frame">
                <div className="photo-container">
                  <img
                    src={profilePhoto}
                    alt="Madhumitha P N - Full-Stack Developer"
                    className="profile-photo"
                  />
                </div>
                <div className="photo-caption">
                  <div className="caption-name">Madhumitha P N</div>
                  <div className="caption-sub">Full-Stack Developer &middot; MCA + MBA</div>
                  <div className="caption-status">
                    <span className="status-dot-green"></span>
                    <span>Available Immediately</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RECRUITER & HR FAST-TRACK SUMMARY */}
        <section className="section-wrap" id="recruiter">
          <div className="section-heading">
            <span className="kicker">RECRUITER OVERVIEW</span>
            <h2>Summary for Hiring Managers</h2>
            <p className="heading-sub">Key candidate information organized for quick review.</p>
          </div>

          <div className="glass-card recruiter-box">
            <div className="recruiter-columns">
              <div className="recruiter-col">
                <h3>Candidate Profile</h3>
                <ul className="clean-list">
                  <li><strong>Full Name:</strong> Madhumitha P N</li>
                  <li><strong>Primary Stack:</strong> React, JavaScript, Node.js, Express, MySQL, HTML5, CSS3</li>
                  <li><strong>Notice Period:</strong> 0 Days (Immediate Joining)</li>
                  <li><strong>Education:</strong> MCA (Pursuing), MBA (2020), B.Sc. Computer Applications (2018)</li>
                  <li><strong>Location:</strong> Madurai (Open to Relocation / Hybrid / Remote)</li>
                  <li><strong>Contact:</strong> madhupn3198@gmail.com &middot; +91 93426 31343</li>
                </ul>
              </div>

              <div className="recruiter-col">
                <h3>Why Consider Madhumitha?</h3>
                <ul className="clean-list">
                  <li><strong>Full-Stack Balance:</strong> Proficient in creating responsive user interfaces and building backend REST APIs with database models.</li>
                  <li><strong>Business &amp; Technical Hybrid:</strong> The MBA qualification provides strong organizational understanding, project management discipline, and clear stakeholder communication.</li>
                  <li><strong>Recruiting Experience:</strong> 7 months as an IT Recruiter at Smiligence brings understanding of software team roles, technical expectations, and hiring workflows.</li>
                  <li><strong>Research Background:</strong> Hands-on AI internship at R Sun Technologies and Brain-Computer Interface (EEG) authentication project.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section-wrap" id="projects">
          <div className="section-heading">
            <span className="kicker">SELECTED WORK</span>
            <h2>Featured Projects</h2>
            <p className="heading-sub">Practical projects demonstrating frontend engineering, backend development, and applied AI.</p>
          </div>

          <div className="projects-grid">
            {projects.map((p) => (
              <div className="glass-card project-card" key={p.id}>
                <div className="project-header">
                  <span className="project-category">{p.category}</span>
                  <span className="project-id">{p.id}</span>
                </div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-description">{p.description}</p>

                <div className="project-bullet-list">
                  <span className="bullets-title">Key Elements:</span>
                  <ul>
                    {p.highlights.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </div>

                <div className="project-tags">
                  {p.tags.map(t => (
                    <span className="tag-pill" key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn-link">
                    View on GitHub &rarr;
                  </a>
                  <button onClick={() => goTo('contact')} className="btn-link secondary">
                    Discuss Project &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section-wrap" id="skills">
          <div className="section-heading">
            <span className="kicker">TECHNICAL CAPABILITIES</span>
            <h2>Skills &amp; Technologies</h2>
            <p className="heading-sub">Core competencies applied in development and project delivery.</p>
          </div>

          <div className="skills-grid">
            {skillCategories.map((cat) => (
              <div className="glass-card skill-card" key={cat.title}>
                <h3>{cat.title}</h3>
                <div className="skill-pills">
                  {cat.skills.map(s => (
                    <span className="skill-badge" key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section-wrap" id="experience">
          <div className="section-heading">
            <span className="kicker">CAREER PROGRESSION</span>
            <h2>Experience</h2>
            <p className="heading-sub">Practical industry experience and development internships.</p>
          </div>

          <div className="experience-list">
            {experiences.map((exp, index) => (
              <div className="glass-card exp-card" key={index}>
                <div className="exp-header">
                  <div>
                    <span className="exp-period">{exp.period}</span>
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company">{exp.company} &middot; {exp.location}</h4>
                  </div>
                  <span className="exp-type-tag">{exp.type}</span>
                </div>
                <ul className="exp-points">
                  {exp.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="section-wrap" id="education">
          <div className="section-heading">
            <span className="kicker">ACADEMIC BACKGROUND</span>
            <h2>Education</h2>
            <p className="heading-sub">Postgraduate and undergraduate academic credentials.</p>
          </div>

          <div className="education-grid">
            {education.map((edu, idx) => (
              <div className="glass-card edu-card" key={idx}>
                <span className="edu-period">{edu.period}</span>
                <h3 className="edu-degree">{edu.degree}</h3>
                <h4 className="edu-inst">{edu.institution}</h4>
                <p className="edu-details">{edu.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="section-wrap" id="contact">
          <div className="section-heading">
            <span className="kicker">GET IN TOUCH</span>
            <h2>Contact &amp; Inquiries</h2>
            <p className="heading-sub">Reach out directly for interviews, full-time positions, or project discussions.</p>
          </div>

          <div className="contact-layout">
            <div className="glass-card contact-info-card">
              <h3>Direct Contact Details</h3>
              <p className="contact-sub">Available for technical discussions and immediate scheduling.</p>

              <div className="contact-item">
                <span className="ci-label">Email Address</span>
                <a href="mailto:madhupn3198@gmail.com" className="ci-val">madhupn3198@gmail.com</a>
                <button
                  className="ci-copy-btn"
                  onClick={() => copyToClipboard('madhupn3198@gmail.com', 'c-email')}
                >
                  {copiedType === 'c-email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="contact-item">
                <span className="ci-label">Phone &amp; WhatsApp</span>
                <a href="tel:9342631343" className="ci-val">+91 93426 31343</a>
                <button
                  className="ci-copy-btn"
                  onClick={() => copyToClipboard('+919342631343', 'c-phone')}
                >
                  {copiedType === 'c-phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div className="contact-item">
                <span className="ci-label">Current Base</span>
                <span className="ci-val">Madurai, Tamil Nadu, India</span>
                <span className="ci-note">Open to Relocation</span>
              </div>

              <div className="external-links-block">
                <a
                  href="https://www.linkedin.com/in/madhu-mitha-100742342"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-link"
                >
                  LinkedIn Profile &rarr;
                </a>
                <a
                  href="https://github.com/MADHUMITHA199831"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-link"
                >
                  GitHub Profile &rarr;
                </a>
                <a
                  href="https://wa.me/919342631343?text=Hi%20Madhumitha,%20I%20reviewed%20your%20portfolio%20and%20would%20like%20to%20connect."
                  target="_blank"
                  rel="noreferrer"
                  className="btn-link"
                >
                  Message on WhatsApp &rarr;
                </a>
              </div>
            </div>

            <div className="glass-card contact-form-card">
              <h3>Send a Message</h3>
              <p className="form-sub">Submissions are saved directly to the database.</p>

              <form onSubmit={submitContact} className="contact-form">
                <div className="form-field">
                  <label>Your Name *</label>
                  <input
                    required
                    minLength={2}
                    type="text"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. John Doe"
                  />
                </div>

                <div className="form-field">
                  <label>Email Address *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="e.g. recruiter@company.com"
                  />
                </div>

                <div className="form-field">
                  <label>Subject *</label>
                  <input
                    required
                    type="text"
                    value={form.subject}
                    onChange={e => setForm({ ...form, subject: e.target.value })}
                    placeholder="e.g. Full-Stack Developer Opening"
                  />
                </div>

                <div className="form-field">
                  <label>Message *</label>
                  <textarea
                    required
                    minLength={10}
                    rows={4}
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Provide details about the role, team, or opportunity..."
                  />
                </div>

                <button type="submit" className="btn-primary full-width" disabled={sending}>
                  {sending ? 'Sending...' : 'Send Message'}
                </button>

                {status.message && (
                  <div className={`form-status ${status.type}`}>
                    {status.message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-brand">Madhumitha P N</div>
            <p className="footer-copy">&copy; {new Date().getFullYear()} Madhumitha P N &middot; Full-Stack Developer</p>
          </div>

          <div className="footer-nav">
            <button onClick={() => goTo('home')}>Home</button>
            <button onClick={() => goTo('recruiter')}>Recruiter Summary</button>
            <button onClick={() => goTo('projects')}>Projects</button>
            <button onClick={() => goTo('skills')}>Skills</button>
            <button onClick={() => goTo('experience')}>Experience</button>
            <button onClick={() => goTo('education')}>Education</button>
            <button onClick={() => goTo('contact')}>Contact</button>
            <button onClick={() => goTo('home')}>Back to Top &uarr;</button>
          </div>
        </div>
      </footer>

      {/* ATS RESUME MODAL */}
      {resumeModalOpen && (
        <div className="modal-backdrop" onClick={() => setResumeModalOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>Resume Preview</h3>
                <span className="modal-sub">Madhumitha P N &middot; Formatted for recruitment review</span>
              </div>
              <div className="modal-btns">
                <button className="btn-print" onClick={() => window.print()}>
                  Print / Save PDF
                </button>
                <button className="btn-close" onClick={() => setResumeModalOpen(false)}>
                  Close
                </button>
              </div>
            </div>

            <div className="modal-body">
              <div className="resume-sheet">
                <div className="r-head">
                  <h2>MADHUMITHA P N</h2>
                  <p className="r-title">Full-Stack Software Developer &middot; MCA + MBA</p>
                  <p className="r-contact">
                    Madurai, Tamil Nadu, India | (+91) 93426 31343 | madhupn3198@gmail.com
                  </p>
                  <p className="r-links">
                    LinkedIn: <a href="https://www.linkedin.com/in/madhu-mitha-100742342" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-indigo)' }}>linkedin.com/in/madhu-mitha-100742342</a> | GitHub: <a href="https://github.com/MADHUMITHA199831" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-indigo)' }}>github.com/MADHUMITHA199831</a>
                  </p>
                </div>

                <div className="r-sec">
                  <h4>PROFESSIONAL SUMMARY</h4>
                  <p>
                    Full-Stack Developer with practical experience engineering responsive web applications using React, Node.js, Express, and MySQL. Dual postgraduate credentials (Master of Computer Applications candidate + Master of Business Administration graduate) complemented by prior IT recruitment experience. Skilled in responsive design, RESTful API architecture, relational database modeling, and applied machine learning fundamentals. Available immediately for full-time software engineering roles.
                  </p>
                </div>

                <div className="r-sec">
                  <h4>TECHNICAL SKILLS</h4>
                  <p><strong>Frontend:</strong> React.js, JavaScript (ES6+), HTML5, CSS3, Responsive Web Design, Vite</p>
                  <p><strong>Backend:</strong> Node.js, Express.js, RESTful APIs, Middleware, Validation, Error Handling</p>
                  <p><strong>Database:</strong> MySQL, Relational Database Modeling, SQL Queries, Connection Pooling</p>
                  <p><strong>AI &amp; ML:</strong> Machine Learning Concepts, LLM Prompt Engineering, EEG / BCI Research</p>
                  <p><strong>Tools &amp; Methodology:</strong> Git, GitHub, VS Code, Postman, Agile Principles, Talent Acquisition Acumen</p>
                </div>

                <div className="r-sec">
                  <h4>EXPERIENCE</h4>
                  <div className="r-item">
                    <div className="r-item-head">
                      <strong>AI &amp; Machine Learning Intern</strong> &mdash; R Sun Technologies
                      <span>Jun 2026 &mdash; Jun 2026</span>
                    </div>
                    <ul>
                      <li>Studied machine learning algorithms, model implementation, and data evaluation processes.</li>
                      <li>Performed dataset preprocessing, noise reduction, and model accuracy benchmarking.</li>
                      <li>Explored generative AI prompt workflows and conversational interfaces.</li>
                    </ul>
                  </div>

                  <div className="r-item">
                    <div className="r-item-head">
                      <strong>Full-Stack Developer Intern</strong> &mdash; KevellGuru, Madurai
                      <span>Apr 2024 &mdash; Jan 2025 (10 Months)</span>
                    </div>
                    <ul>
                      <li>Developed responsive frontend layouts and interactive user interfaces with form validations.</li>
                      <li>Connected React frontend components to backend RESTful APIs for real-time data handling.</li>
                      <li>Assisted in database testing, cross-browser compatibility, and application optimization.</li>
                    </ul>
                  </div>

                  <div className="r-item">
                    <div className="r-item-head">
                      <strong>IT Recruiter</strong> &mdash; Smiligence, Madurai
                      <span>Feb 2022 &mdash; Aug 2022</span>
                    </div>
                    <ul>
                      <li>Sourced and screened candidates across various technical stacks according to hiring criteria.</li>
                      <li>Communicated with hiring managers to map technical requirements and evaluate team fit.</li>
                      <li>Acquired practical knowledge of hiring workflows, candidate evaluation, and team structures.</li>
                    </ul>
                  </div>
                </div>

                <div className="r-sec">
                  <h4>PROJECTS</h4>
                  <div className="r-item">
                    <div className="r-item-head">
                      <strong>Madhu Bridal Henna &mdash; AI Discovery &amp; Booking Platform</strong>
                      <span>React &middot; Node.js &middot; Express &middot; MySQL</span>
                    </div>
                    <p>Designed a bridal mehndi discovery platform with personalized styling recommendations and booking workflows.</p>
                  </div>

                  <div className="r-item">
                    <div className="r-item-head">
                      <strong>Mind-Controlled Password Authentication System</strong>
                      <span>Python &middot; Machine Learning &middot; EEG/BCI</span>
                    </div>
                    <p>Conducted research utilizing Brain-Computer Interfaces (BCI) and EEG signals to explore password-free cognitive authentication.</p>
                  </div>

                  <div className="r-item">
                    <div className="r-item-head">
                      <strong>Modern E-Commerce Storefront</strong>
                      <span>HTML5 &middot; CSS3 &middot; JavaScript</span>
                    </div>
                    <p>Built a responsive shopping interface featuring real-time product filtering, search, and persistent cart state.</p>
                  </div>
                </div>

                <div className="r-sec">
                  <h4>EDUCATION</h4>
                  <div className="r-edu">
                    <strong>Master of Computer Applications (MCA)</strong> &mdash; NPR College of Engineering
                    <span>Currently Pursuing</span>
                  </div>
                  <div className="r-edu">
                    <strong>Master of Business Administration (MBA)</strong> &mdash; KLN College of Engineering
                    <span>2018 &mdash; 2020</span>
                  </div>
                  <div className="r-edu">
                    <strong>Bachelor of Science in Computer Applications (B.Sc.)</strong> &mdash; Lady Doak College
                    <span>2015 &mdash; 2018</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
