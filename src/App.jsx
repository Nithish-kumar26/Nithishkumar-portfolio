import React from 'react';
import { useState } from 'react';
import axios from 'axios';
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Code2, Database, Globe, Menu, X, ExternalLink, Download, Send, Sparkles } from 'lucide-react';

const projects = [
  {
    number: '01', name: 'Social Media App', type: 'Full-stack application',
    description: 'A social platform where users can register, manage profiles, publish posts and interact through likes and comments.',
    stack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API'],
    points: ['User registration and login', 'Post CRUD operations', 'Likes, comments and profile management']
  },
  {
    number: '02', name: 'E-Commerce Web Application', type: 'Full-stack application',
    description: 'An online shopping application with product discovery, shopping cart and user/order management.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT'],
    points: ['JWT authentication and authorization', 'Product listing, search and filtering', 'Shopping cart and REST APIs']
  },
  {
    number: '03', name: 'Latest Blog App', type: 'Full-stack application',
    description: 'A responsive blogging platform for creating, discovering and managing blog content.',
    stack: ['MongoDB', 'Mongoose', 'Express.js', 'React', 'Node.js', 'Axios'],
    points: ['JWT-based registration and login', 'Blog CRUD and category filtering', 'Search and responsive reusable UI']
  }
];

const skills = [
  { title: 'Frontend', icon: Globe, items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap'] },
  { title: 'Backend', icon: Code2, items: ['Node.js', 'Express.js', 'Python', 'Django', 'FastAPI', 'Java', 'Spring Boot'] },
  { title: 'Database', icon: Database, items: ['MongoDB', 'Mongoose', 'MySQL'] },
  { title: 'Tools & Other', icon: Sparkles, items: ['Git', 'GitHub', 'VS Code', 'Postman', 'AWS CI/CD', 'Electrical CADD'] }
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const nav = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];

  const submit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/contact`, form);
      setStatus('Thanks! Your message has been sent.');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('Unable to send right now. Please email me directly at nithishkumar2614@gmail.com.');
    }
  };

  return <div className="site-shell">
    <header className="header">
      <a className="brand" href="#home"><span className="brand-mark">N</span> NITHISH<span className="brand-dot">.</span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
      <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={16}/></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> AVAILABLE FOR OPPORTUNITIES</div>
          <p className="hero-intro">Hello, I'm</p>
          <h1>Nithish Kumar<br/><span>Thiyagarajan.</span></h1>
          <h2>Full Stack Developer <i>building for the web.</i></h2>
          <p className="hero-description">I build responsive web applications and practical digital experiences using modern frontend and backend technologies. I enjoy turning ideas into useful, reliable products.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="/resume.pdf" target="_blank" rel="noreferrer"><Download size={17}/> View resume</a>
          </div>
          <div className="social-links">
            <a href="https://github.com/Nithish-kumar26" target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>
            <a href="https://www.linkedin.com/in/nithishkumar2604" target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>
            <a href="mailto:nithishkumar2614@gmail.com"><Mail size={18}/> Email</a>
          </div>
        </div>
        <div className="hero-art" aria-label="Developer profile graphic">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="code-card">
            <div className="code-top"><span/><span/><span/><small>developer.js</small></div>
            <div className="code-lines">
              <p><b>const</b> developer = {'{'}</p>
              <p className="indent"><em>name</em>: <strong>'Nithish Kumar'</strong>,</p>
              <p className="indent"><em>role</em>: <strong>'Full Stack Dev'</strong>,</p>
              <p className="indent"><em>passion</em>: <strong>'Building ideas'</strong></p>
              <p>{'}'};</p>
              <p className="code-comment">// always learning ✦</p>
            </div>
          </div>
          <div className="floating-tag tag-react">⚛ React</div>
          <div className="floating-tag tag-node">⬡ Node.js</div>
          <div className="floating-tag tag-mongo">◉ MongoDB</div>
          <div className="hero-number">01 <span>— PORTFOLIO</span></div>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO DISCOVER <span>↓</span></a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-label">01 / ABOUT ME</div>
        <div className="about-grid">
          <h2 className="section-heading">Curious mind.<br/><span>Practical builder.</span></h2>
          <div className="about-text">
            <p className="large-copy">I'm an Electrical Engineering graduate (2025) with hands-on experience in software development and core engineering.</p>
            <p>My software journey includes full-stack development using React, Node.js, Express, MongoDB, Python and Java. I enjoy developing clean interfaces, connecting APIs and working with databases to build complete applications.</p>
            <div className="about-facts">
              <div><strong>2025</strong><span>Engineering graduate</span></div>
              <div><strong>MERN</strong><span>Full-stack projects</span></div>
              <div><strong>India</strong><span>Based in Vellore</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-label">02 / TOOLKIT</div>
        <div className="section-title-row"><h2 className="section-heading">Technologies I <span>work with.</span></h2><p>A growing toolkit for building end-to-end applications.</p></div>
        <div className="skills-grid">{skills.map((group, i) => { const Icon = group.icon; return <article className="skill-card" key={group.title}><div className="skill-card-top"><span>0{i+1}</span><Icon size={22}/></div><h3>{group.title}</h3><div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article> })}</div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-label">03 / SELECTED WORK</div>
        <div className="section-title-row"><h2 className="section-heading">Things I've <span>built.</span></h2><p>Full-stack projects focused on useful features and clear user experiences.</p></div>
        <div className="projects-list">{projects.map(project => <article className="project-card" key={project.number}>
          <div className="project-number">{project.number}</div>
          <div className="project-main"><div className="project-type">{project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-points">{project.points.map(point => <span key={point}>↗ {point}</span>)}</div><div className="project-stack">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          <div className="project-arrow"><ArrowUpRight size={24}/></div>
        </article>)}</div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-label">04 / EXPERIENCE & EDUCATION</div>
        <h2 className="section-heading">Where I've <span>grown.</span></h2>
        <div className="timeline">
          <article className="timeline-item"><div className="timeline-date">JUN 2026 — PRESENT</div><div className="timeline-content"><span className="timeline-kind">TRAINING</span><h3>Python Full Stack & AI</h3><h4>HCL GUVI</h4><p>Learning Python full-stack development and AI integration; working with Python, Django/FastAPI, React, REST APIs, MySQL, Generative AI and prompt engineering.</p></div></article>
          <article className="timeline-item"><div className="timeline-date">SEP 2025 — MAR 2026</div><div className="timeline-content"><span className="timeline-kind">INTERNSHIP</span><h3>Full Stack Development</h3><h4>Vcodez Innovation and Ideas, Chennai</h4><p>Developed web applications using Java, Spring Boot and React; built REST APIs, responsive interfaces, CRUD features and worked with MySQL and Postman.</p></div></article>
          <article className="timeline-item"><div className="timeline-date">2021 — 2025</div><div className="timeline-content"><span className="timeline-kind">EDUCATION</span><h3>B.E. Electrical Engineering</h3><h4>Thanthai Periyar Government Institute of Technology</h4><p>Graduated in 2025 with a CGPA of 6.9.</p></div></article>
          <article className="timeline-item"><div className="timeline-date">CORE ENGINEERING</div><div className="timeline-content"><span className="timeline-kind">INTERNSHIP</span><h3>Electrical Testing</h3><h4>Rotork Pvt. Ltd.</h4><p>Hands-on exposure to electrical testing, quality assurance, troubleshooting and maintenance.</p></div></article>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-label">05 / GET IN TOUCH</div>
        <div className="contact-grid"><div><h2 className="section-heading">Have a project<br/>in <span>mind?</span></h2><p className="contact-lead">I'm open to entry-level opportunities and conversations about web development. Let's connect.</p>
          <div className="contact-details"><a href="mailto:nithishkumar2614@gmail.com"><Mail size={19}/> nithishkumar2614@gmail.com</a><a href="tel:+917200658855"><Phone size={19}/> +91 72006 58855</a><span><MapPin size={19}/> Vellore, India</span></div>
        </div>
        <form className="contact-form" onSubmit={submit}><label>Your name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Enter your name"/></label><label>Email address<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="you@example.com"/></label><label>Message<textarea required rows="4" value={form.message} onChange={e => setForm({...form, message:e.target.value})} placeholder="Tell me about your idea..."/></label><button className="button button-primary" type="submit">Send message <Send size={16}/></button>{status && <p className="form-status">{status}</p>}</form></div>
      </section>
    </main>
    <footer><a className="brand" href="#home"><span className="brand-mark">N</span> NITHISH<span className="brand-dot">.</span></a><p>Designed & built by Nithish Kumar · 2026</p><a className="back-top" href="#home">BACK TO TOP ↑</a></footer>
  </div>;
}

export default App;