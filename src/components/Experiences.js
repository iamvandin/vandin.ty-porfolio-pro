import { useState } from 'react';
import Icon from './Icon';

const projects = [
  {
    name: 'Server Rack & Cat6 Cabling',
    category: 'LAN',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
        alt: 'Server racks in a data center',
      },
      {
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
        alt: 'Motherboard components and network circuitry',
      },
      {
        src: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=85',
        alt: 'Network equipment and cabling',
      },
    ],
  },
  {
    name: 'SNMP Uptime & Alerting',
    category: 'SYS',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85',
        alt: 'Team working together at a computer',
      },
      {
        src: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=85',
        alt: 'Abstract blue network and security visualization',
      },
      {
        src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
        alt: 'Laptop workstation with development tools',
      },
    ],
  },
];

function ProjectCard({ project }) {
  const [activeImage, setActiveImage] = useState(0);
  const image = project.images[activeImage];

  const showImage = (direction) => {
    setActiveImage((current) => (current + direction + project.images.length) % project.images.length);
  };

  return (
    <article className="project-card">
      <div className="project-image-wrap">
        <img className="project-image" src={image.src} alt={image.alt} loading="lazy" />
        <span className="project-category">{project.category}</span>
        <div className="project-controls" aria-label={`${project.name} image controls`}>
          <button type="button" className="icon-button" onClick={() => showImage(-1)} aria-label={`Previous image for ${project.name}`}>
            <Icon name="chevronLeft" />
          </button>
          <span className="image-count">{activeImage + 1} / {project.images.length}</span>
          <button type="button" className="icon-button" onClick={() => showImage(1)} aria-label={`Next image for ${project.name}`}>
            <Icon name="chevronRight" />
          </button>
        </div>
      </div>
      <div className="project-caption">
        <div>
          <p className="eyebrow">Featured work</p>
          <h3>{project.name}</h3>
        </div>
        <span className="project-arrow" aria-hidden="true"><Icon name="arrowUpRight" /></span>
      </div>
      <div className="carousel-dots" role="group" aria-label={`${project.name} slides`}>
        {project.images.map((item, index) => (
          <button
            type="button"
            className={index === activeImage ? 'carousel-dot is-active' : 'carousel-dot'}
            key={item.src}
            onClick={() => setActiveImage(index)}
            aria-label={`Show image ${index + 1} of ${project.name}`}
            aria-current={index === activeImage ? 'true' : undefined}
          />
        ))}
      </div>
    </article>
  );
}

function Experiences() {
  return (
    <section className="experiences-section section-wrap section-block" id="experiences" aria-labelledby="experiences-title">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">Selected work &amp; notes</p>
          <h2 id="experiences-title">Experiences</h2>
        </div>
        <a className="text-link all-work-link" href="https://docs.tyvandin.it" target="_blank" rel="noreferrer">
          IT Lab Notes <Icon name="arrowUpRight" />
        </a>
      </div>
      <div className="experience-layout">
        <aside className="social-panel" aria-label="Find me online">
          <p className="eyebrow">Find me online</p>
          <a href="https://github.com/tyvandin" target="_blank" rel="noreferrer">
            <span className="social-icon"><Icon name="terminal" /></span><span><strong>GitHub</strong><small>github.com/tyvandin</small></span><Icon className="social-arrow" name="arrowUpRight" />
          </a>
          <a href="https://linkedin.com/in/tyvandin" target="_blank" rel="noreferrer">
            <span className="social-icon"><Icon name="badge" /></span><span><strong>LinkedIn</strong><small>linkedin.com/in/tyvandin</small></span><Icon className="social-arrow" name="arrowUpRight" />
          </a>
          <a href="https://docs.tyvandin.it" target="_blank" rel="noreferrer">
            <span className="social-icon"><Icon name="network" /></span><span><strong>IT Lab Notes</strong><small>docs.tyvandin.it</small></span><Icon className="social-arrow" name="arrowUpRight" />
          </a>
          <div className="social-quote">
            <span aria-hidden="true">“</span>
            <p>Good systems should feel dependable — so people can focus on what they do best.</p>
          </div>
        </aside>
        <div className="project-grid">
          {projects.map((project) => <ProjectCard key={project.name} project={project} />)}
        </div>
      </div>
    </section>
  );
}

export default Experiences;
