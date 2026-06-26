import React from 'react';
import ReactDOM from 'react-dom/client';
import { Download, ExternalLink, Link, Mail, MapPin, Phone } from 'lucide-react';
import { resume } from './data/resume';
import './styles/global.css';

function App() {
  return (
    <main>
      <section className="hero">
        <div className="heroContent">
          <p className="eyebrow">Online Resume Portfolio</p>
          <h1>{resume.name}</h1>
          <h2>{resume.title}</h2>
          <p className="tagline">{resume.tagline}</p>
          <p className="summary">{resume.summary}</p>
          <div className="ctaRow" aria-label="Resume download links">
            <a className="button primary" href="./resume/Thomas-Lee-Resume.pdf" download>
              <Download size={18} /> Download PDF
            </a>
            <a className="button" href="./resume/Thomas-Lee-Resume.docx" download>
              <Download size={18} /> Download Word
            </a>
            <a className="button" href="#contact">
              <Mail size={18} /> Contact
            </a>
          </div>
        </div>
      </section>

      <section className="gridTwo">
        <article className="card">
          <h3>Core Skills</h3>
          <div className="skillGrid">
            {resume.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </article>

        <article className="card" id="contact">
          <h3>Contact</h3>
          <div className="contactList">
            <p><MapPin size={17} /> {resume.location}</p>
            <p><Mail size={17} /> <a href={`mailto:${resume.email}`}>{resume.email}</a></p>
            <p><Phone size={17} /> {resume.phone}</p>
            <p><Link size={17} /> <a href={resume.links.github}>GitHub</a></p>
            <p><Link size={17} /> <a href={resume.links.linkedin}>LinkedIn</a></p>
          </div>
        </article>
      </section>

      <section className="section">
        <h3>Experience</h3>
        <div className="stack">
          {resume.experience.map((job) => (
            <article className="card" key={`${job.company}-${job.role}`}>
              <div className="itemHeader">
                <div>
                  <h4>{job.role}</h4>
                  <p>{job.company}</p>
                </div>
                <span>{job.period}</span>
              </div>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h3>Featured Projects</h3>
        <div className="projectGrid">
          {resume.projects.map((project) => (
            <article className="card project" key={project.name}>
              <h4>{project.name}</h4>
              <p>{project.description}</p>
              <div className="techRow">
                {project.tech.map((tech) => <span key={tech}>{tech}</span>)}
              </div>
              <a className="projectLink" href={project.link}>
                View Project <ExternalLink size={15} />
              </a>
            </article>
          ))}
        </div>
      </section>

      <footer>
        <p>Built with React, TypeScript, Vite, GitHub Pages, and Playwright.</p>
      </footer>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<App />);
