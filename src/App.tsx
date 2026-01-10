import { useState, useEffect } from 'react'
import './App.css'
import resumePdf from './assets/resume.pdf'

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [isDarkMode, setIsDarkMode] = useState(true)

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark')
      document.documentElement.setAttribute('data-theme', savedTheme)
    }
  }, [])

  const toggleTheme = () => {
    const newTheme = isDarkMode ? 'light' : 'dark'
    setIsDarkMode(!isDarkMode)
    document.documentElement.setAttribute('data-theme', newTheme)
    localStorage.setItem('theme', newTheme)
  }

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const downloadResume = () => {
    // Open PDF in new tab - browser will handle download
    window.open(resumePdf, '_blank')
  }

  const projects = [
    {
      title: 'Cinch Home Services Agent Application',
      description: 'Comprehensive home warranty management platform guiding customers through service requests, warranty claims, and preventive maintenance with integrated payment and scheduling systems.',
      tech: ['.NET Core', 'Angular', 'Dapper', 'SQL Server', 'PrimeNG', 'Azure DevOps'],
      github: 'https://github.com/souravknath',
      demo: '#'
    },
    {
      title: 'Halcyon Still Water',
      description: 'Data automation and analytics platform for tax return preparation with OCR and AI integration for automated data extraction and secure client information processing.',
      tech: ['.NET Core', 'Angular', 'TypeScript', 'OCR', 'AI/ML APIs', 'Azure'],
      github: 'https://github.com/souravknath',
      demo: '#'
    },
    {
      title: 'GovTow Auctions',
      description: 'Nationwide auction platform for impounded and abandoned vehicles used by major cities across North America including Philadelphia, Houston, and Washington D.C.',
      tech: ['Angular', '.NET Core', 'SQL Server', 'Authorize.Net', 'Payment Gateway'],
      github: 'https://github.com/souravknath',
      demo: '#'
    },
    {
      title: 'Wrecker Tow',
      description: 'Cloud-based solution for towing companies with real-time driver tracking, dispatch management, billing, VSF management, and government agency collaboration.',
      tech: ['.NET Core', 'Angular', 'Google Maps API', 'SQL Server', 'Real-time Tracking'],
      github: 'https://github.com/souravknath',
      demo: '#'
    }
  ]

  const skills = {
    'Frontend': ['Angular (v5-v20)', 'React', 'TypeScript', 'RxJS', 'NgRx', 'Redux', 'HTML5', 'CSS3', 'SASS/SCSS', 'Bootstrap', 'Angular Material', 'PrimeNG', 'Tailwind CSS', 'jQuery'],
    'Backend & APIs': ['.NET Core', 'C#', 'Node.js', 'Express.js', 'RESTful APIs', 'Web API', 'Entity Framework', 'Dapper', 'Microservices'],
    'Database': ['SQL Server', 'PostgreSQL', 'MySQL', 'MongoDB', 'Cosmos DB'],
    'Cloud & DevOps': ['Microsoft Azure', 'Azure DevOps', 'CI/CD', 'Docker', 'App Services', 'Key Vault', 'Blob Storage'],
    'Authentication & Integration': ['Azure AD (SSO)', 'OAuth2', 'JWT', 'Authorize.Net', 'Fiserv', 'Twilio', 'Plaid', 'OpenFin'],
    'Tools & AI': ['Visual Studio', 'VS Code', 'Git', 'GitHub Copilot', 'ChatGPT', 'Postman', 'Jira', 'SonarQube', 'xUnit', 'Jasmine/Karma']
  }

  const experience = [
    {
      role: 'Principal Software Engineer',
      company: 'AccionLabs',
      period: 'Jan 2022 - Present',
      description: 'Leading full-stack development using .NET Core and Angular, architecting scalable solutions, integrating AI-powered services, implementing Azure AD SSO, and mentoring team members while delivering enterprise applications.'
    },
    {
      role: 'Software Developer',
      company: 'UR International (Trayi Consulting Pvt Ltd)',
      period: 'Jan 2020 - Dec 2021',
      description: 'Developed full-stack applications with .NET Core and Angular, integrated payment gateways and third-party APIs, implemented responsive UIs, and participated in Agile development cycles.'
    },
    {
      role: 'Technical Analyst',
      company: 'Siddha Development Research & Consultancy',
      period: 'Jun 2015 - Dec 2019',
      description: 'Analyzed business requirements, designed database architecture, developed web applications, and implemented comprehensive solutions from requirements gathering to deployment.'
    },
    {
      role: 'Dot Net Developer',
      company: 'AllonlineTeleservices Pvt. Ltd',
      period: 'Jan 2014 - May 2015',
      description: 'Developed .NET applications, implemented business logic, created database designs, and delivered quality software solutions following industry best practices.'
    }
  ]

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Sourav Keshari</div>
          <ul className="nav-menu">
            <li><a href="#home" onClick={() => scrollToSection('home')} className={activeSection === 'home' ? 'active' : ''}>Home</a></li>
            <li><a href="#about" onClick={() => scrollToSection('about')} className={activeSection === 'about' ? 'active' : ''}>About</a></li>
            <li><a href="#skills" onClick={() => scrollToSection('skills')} className={activeSection === 'skills' ? 'active' : ''}>Skills</a></li>
            <li><a href="#projects" onClick={() => scrollToSection('projects')} className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
            <li><a href="#experience" onClick={() => scrollToSection('experience')} className={activeSection === 'experience' ? 'active' : ''}>Experience</a></li>
            <li><a href="#contact" onClick={() => scrollToSection('contact')} className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
            <li><a href="#" onClick={(e) => { e.preventDefault(); downloadResume(); }} className="resume-link">Resume</a></li>
            <li>
              <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
                {isDarkMode ? (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </button>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="gradient-text">Sourav Keshari Nath</span>
          </h1>
          <h2 className="hero-subtitle">.NET Core / Angular / React Developer</h2>
          <p className="hero-description">
            Principal Software Engineer with 10+ years of experience building scalable enterprise applications.
            Specializing in .NET Core, Angular, React, Azure Cloud, and AI-integrated solutions.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
              View My Work
            </button>
            <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
              Get In Touch
            </button>
          </div>
          <div className="social-links">
            <a href="https://github.com/souravknath" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a href="https://www.linkedin.com/in/souravkesharinath/" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
              <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about-section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm an experienced .NET Core + Angular Full Stack Developer with a strong background in designing 
                and developing scalable, high-performance web applications. With 10+ years of professional experience, 
                I specialize in building enterprise solutions using modern technologies and cloud-native architectures.
              </p>
              <p>
                I have hands-on expertise in integrating AI-powered services (Azure Cognitive APIs, Chatbots, ML Models) 
                and leveraging AI-assisted development tools like GitHub Copilot to enhance productivity and code quality. 
                My experience spans Microsoft Azure services, SSO implementation, payment gateway integrations, and 
                comprehensive testing strategies.
              </p>
              <p>
                Following Agile/Scrum methodology, I actively contribute to sprint planning, code reviews, and mentoring 
                junior developers. I'm passionate about delivering secure, efficient, and maintainable solutions while 
                continuously learning and adopting modern technologies to drive innovation.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat-card">
                <div className="stat-number">100+</div>
                <div className="stat-label">Projects Delivered</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">10+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">4</div>
                <div className="stat-label">Organizations</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section skills-section">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="skill-category">
                <h3 className="skill-category-title">{category}</h3>
                <div className="skill-tags">
                  {items.map((skill) => (
                    <span key={skill} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section projects-section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card">
                <div className="project-content">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tech">
                    {project.tech.map((tech) => (
                      <span key={tech} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                  <div className="project-links">
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                      <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                      GitHub
                    </a>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer" className="project-link">
                      <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1 16.947v1.053c0 .553-.447 1-1 1s-1-.447-1-1v-1.053c-1.72-.447-3-2.014-3-3.947h2c0 1.104.896 2 2 2s2-.896 2-2c0-1.104-.896-2-2-2-2.209 0-4-1.791-4-4s1.791-4 4-4v-1.053c0-.553.447-1 1-1s1 .447 1 1v1.053c1.72.447 3 2.014 3 3.947h-2c0-1.104-.896-2-2-2s-2 .896-2 2c0 1.104.896 2 2 2 2.209 0 4 1.791 4 4s-1.791 4-4 4z"/></svg>
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section experience-section">
        <div className="container">
          <h2 className="section-title">Work Experience</h2>
          <div className="timeline">
            {experience.map((exp, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <h3 className="experience-role">{exp.role}</h3>
                  <div className="experience-company">{exp.company}</div>
                  <div className="experience-period">{exp.period}</div>
                  <p className="experience-description">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-content">
            <div className="contact-info">
              <h3>Let's work together!</h3>
              <p>
                I'm always interested in hearing about new projects and opportunities.
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
              <div className="contact-details">
                <div className="contact-item">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                  <span>souravknath@gmail.com</span>
                </div>
                <div className="contact-item">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                  <span>+91 8658675931</span>
                </div>
                <div className="contact-item">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                  <span>India</span>
                </div>
              </div>
            </div>
            <form className="contact-form">
              <div className="form-group">
                <input type="text" placeholder="Your Name" className="form-input" required />
              </div>
              <div className="form-group">
                <input type="email" placeholder="Your Email" className="form-input" required />
              </div>
              <div className="form-group">
                <textarea placeholder="Your Message" className="form-textarea" rows={5} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-block">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Sourav Keshari Nath. All rights reserved.</p>
          <div className="footer-links">
            <a href="https://github.com/souravknath" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/souravkesharinath/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
