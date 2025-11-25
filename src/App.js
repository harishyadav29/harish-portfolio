import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Menu, X, Download, Code, Briefcase, GraduationCap, Award } from 'lucide-react';
import './App.css';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show scroll to top button
      setShowScrollTop(window.pageYOffset > 300);

      // Update active section
      const sections = ['home', 'about', 'education', 'experience', 'projects', 'skills', 'certifications', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const projects = [
    {
      title: "Freelance Job Matching Platform",
      tech: "React, Node.js, Express.js, MongoDB",
      description: "Full-stack marketplace for IT services with automated skill-testing, project bidding, and interactive dashboards.",
      features: ["User Authentication", "Project Management", "Real-time Messaging", "Skill Assessment"]
    },
    {
      title: "Spotify Clone",
      tech: "HTML, CSS, JavaScript",
      description: "Responsive music streaming interface with playback functionality and cross-device compatibility.",
      features: ["Responsive Design", "Music Playback", "DOM Manipulation"]
    },
    {
      title: "AI Legal Advice Chatbot",
      tech: "Python, NLP",
      description: "Intelligent chatbot for legal queries using natural language processing and knowledge base integration.",
      features: ["NLP Processing", "Legal Knowledge Base", "Real-time Response"]
    },
    {
      title: "To-Do List Manager",
      tech: "Linux, Bash Shell",
      description: "Command-line task management system with efficient automation using Linux utilities.",
      features: ["Task CRUD Operations", "Status Tracking", "File Storage"]
    }
  ];

  const experience = [
    {
      role: "Software Developer Intern",
      company: "6Origin",
      period: "Present",
      responsibilities: [
        "Working on Week 1 internship task - Personal Portfolio Website",
        "Building responsive web applications using modern frameworks",
        "Strengthening HTML, CSS, and JavaScript fundamentals"
      ]
    },
    {
      role: "Web Development Intern",
      company: "TechSonIx Solutions (Virtual)",
      period: "May 2025 – June 2025",
      responsibilities: [
        "Developed portfolio website using React and Node.js",
        "Implemented project showcase and resume management features",
        "Enhanced frontend-backend integration and user experience"
      ]
    },
    {
      role: "Front-End Development Intern",
      company: "Self-Initiated (Virtual)",
      period: "Oct 2024 – Dec 2024",
      responsibilities: [
        "Built Spotify Clone with responsive design",
        "Optimized page load performance",
        "Mastered JavaScript DOM manipulation"
      ]
    }
  ];

  const skills = {
    "Programming": ["Java", "C++", "Python", "JavaScript", "PHP", "SQL"],
    "Web Development": ["HTML", "CSS", "React.js", "Node.js", "Express.js"],
    "Databases": ["MongoDB", "MySQL"],
    "Tools": ["Git", "GitHub", "VS Code", "JIRA", "Selenium"]
  };

  const certifications = [
    "AWS Academy Cloud Foundations – September 2022",
    "AWS Academy Cloud Networking – November 2023",
    "Java Full Stack Developer Virtual Internship – September 2024",
    "Flipkart Grid 6.0 – Participant Certificate"
  ];

  return (
    <div className={`portfolio ${darkMode ? 'dark-mode' : ''}`}>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Harish Yadav</div>
          
          <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            {['home', 'about', 'education', 'experience', 'projects', 'skills', 'certifications', 'contact'].map(item => (
              <li key={item}>
                <button
                  onClick={() => scrollToSection(item)}
                  className={activeSection === item ? 'active' : ''}
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </button>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? '☀️' : '🌙'}
            </button>
            
            <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
        
  <img 
  src="/Harish1.jpg" 
  alt="Harish Yadav" 
  style={{
    width: '150px',
    height: '150px',
    borderRadius: '50%',
    objectFit: 'cover'
  }}
/>
          <h1>Hi, I'm <span className="gradient-text">Harish Yadav</span></h1>
          <p className="hero-subtitle">Software Developer | Full Stack Enthusiast | Problem Solver</p>
          
          <div className="btn-group">
            <button className="btn btn-primary" onClick={() => scrollToSection('contact')}>
              <Mail size={20} />
              Contact Me
            </button>
           <a href="/resume.pdf" download="Harish_Yadav_Resume.pdf" className="btn btn-secondary">
  <Download size={20} />
  Download Resume
</a>
            
          </div>
          
          <div className="social-links">
            <a href="https://linkedin.com/in/harish-yadav2" target="_blank" rel="noopener noreferrer">
              <Linkedin size={28} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github size={28} />
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <p>
              Ambitious and motivated B.Tech student in Computer Science and Engineering with a solid foundation in programming, 
              web development, and data structures. Currently maintaining a CGPA of 8.88/10.0 at Galgotias University.
            </p>
            <p>
              Proven ability to apply theoretical concepts to real-world projects through hands-on experience in internships. 
              Passionate about leveraging technology to build scalable and impactful solutions. Eager to contribute to innovative 
              teams while continuously learning and adopting emerging technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section alt-bg">
        <div className="container">
          <h2 className="section-title">
            <GraduationCap className="title-icon" size={40} />
            Education
          </h2>
          <div className="education-grid">
            <div className="card education-card">
              <h3>Bachelor of Technology (B.Tech)</h3>
              <p className="degree">Computer Science and Engineering</p>
              <p className="details">Galgotias University, Greater Noida, Uttar Pradesh</p>
              <p className="details">October 2021 – Present | Expected Graduation: 2025</p>
              <p className="cgpa">Current CGPA: 8.88 / 10.0</p>
            </div>
            
            <div className="card education-card">
              <h3>Senior Secondary (Class XII – CBSE)</h3>
              <p className="details">Graduated: June 2021</p>
              <p className="cgpa">CGPA: 8.55 / 10.0</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <h2 className="section-title">
            <Briefcase className="title-icon" size={40} />
            Professional Experience
          </h2>
          <div className="experience-grid">
            {experience.map((exp, idx) => (
              <div key={idx} className="card experience-card">
                <h3>{exp.role}</h3>
                <p className="company">{exp.company}</p>
                <p className="period">{exp.period}</p>
                <ul>
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section alt-bg">
        <div className="container">
          <h2 className="section-title">
            <Code className="title-icon" size={40} />
            Projects
          </h2>
          <div className="projects-grid">
            {projects.map((project, idx) => (
              <div key={idx} className="card project-card">
                <h3>{project.title}</h3>
                <p className="tech">{project.tech}</p>
                <p className="description">{project.description}</p>
                <div className="features">
                  {project.features.map((feature, i) => (
                    <span key={i} className="feature-tag">{feature}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <div className="container">
          <h2 className="section-title">Technical Skills</h2>
          <div className="skills-grid">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="card skill-category">
                <h3>{category}</h3>
                <div className="skill-tags">
                  {items.map((skill, idx) => (
                    <span key={idx} className="skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          <div className="soft-skills">
            <h3>Soft Skills</h3>
            <div className="soft-skill-tags">
              {["Leadership", "Teamwork", "Positivity", "Self-awareness"].map((skill, idx) => (
                <span key={idx} className="soft-skill-tag">{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section alt-bg">
        <div className="container">
          <h2 className="section-title">
            <Award className="title-icon" size={40} />
            Certifications
          </h2>
          <div className="cert-grid">
            {certifications.map((cert, idx) => (
              <div key={idx} className="card cert-card">
                <p>{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-grid">
            <div className="card contact-card">
              <div className="contact-icon">
                <Mail size={32} />
              </div>
              <div className="contact-info">
                <h4>Email</h4>
                <a href="mailto:harishyadav1922002@gmail.com">harishyadav1922002@gmail.com</a>
              </div>
            </div>
            
            <div className="card contact-card">
              <div className="contact-icon">
                <Phone size={32} />
              </div>
              <div className="contact-info">
                <h4>Phone</h4>
                <p>+91 79857 08152</p>
              </div>
            </div>
            
            <div className="card contact-card">
              <div className="contact-icon">
                <MapPin size={32} />
              </div>
              <div className="contact-info">
                <h4>Address</h4>
                <p>B-21, Sector 63A, Chotpur, Noida, Uttar Pradesh – 201301</p>
              </div>
            </div>
            
            <div className="card contact-card">
              <div className="contact-icon">
                <Linkedin size={32} />
              </div>
              <div className="contact-info">
                <h4>LinkedIn</h4>
                <a href="https://linkedin.com/in/harish-yadav2" target="_blank" rel="noopener noreferrer">
                  linkedin.com/in/harish-yadav2
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 Harish Yadav. Built with React for 6Origin Internship Week 1.</p>
      </footer>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button className="scroll-top" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
}