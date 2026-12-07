import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

const skills = [
  { name: 'Hardware Repair', rating: 5 },
  { name: 'Network & TCP/IP', rating: 5 },
  { name: 'Windows & Linux', rating: 4 },
  { name: 'Active Directory', rating: 4 },
  { name: 'Cabling & Routing', rating: 5 },
  { name: 'Help Desk Support', rating: 5 },
];

function SkillRating({ rating, name }) {
  return (
    <span className="skill-rating" aria-label={`${name}: ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <span className={index < rating ? 'star is-filled' : 'star'} key={index} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}

function About() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.12 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`about-section section-wrap section-block${isVisible ? ' is-visible' : ''}`}
      id="about"
      aria-labelledby="about-title"
    >
      <div className="section-heading about-reveal-item">
        <p className="eyebrow">A little about me</p>
        <h2 id="about-title">About Me</h2>
        <p className="section-intro">Practical support. Thoughtful solutions. I enjoy solving the problems that slow people down — from a stubborn workstation to the network it depends on.</p>
      </div>
      <div className="about-grid">
        <article className="info-card about-reveal-item">
          <div className="card-heading"><span className="card-icon"><Icon name="school" /></span><h3>Education</h3></div>
          <ul className="detail-list">
            <li>Bachelor of Information Technology — Network &amp; Systems Administration</li>
            <li>CompTIA A+ &amp; Network+ Certified IT Support Technician</li>
            <li>Graduated High School Diploma — Russey Keo High School</li>
          </ul>
        </article>
        <article className="info-card about-reveal-item">
          <div className="card-heading"><span className="card-icon"><Icon name="work" /></span><h3>Job Experience</h3></div>
          <ul className="detail-list">
            <li><strong>IT Technician</strong> at Mekong Tech Solutions <span className="detail-muted">— Workstation deployment, LAN/VLAN troubleshooting &amp; hardware repair (Present)</span></li>
            <li><strong>Junior Helpdesk &amp; Lab Support Technician</strong> <span className="detail-muted">— PC imaging, printer networking &amp; user onboarding (2023–2024)</span></li>
          </ul>
        </article>
        <article className="info-card skills-card about-reveal-item">
          <div className="card-heading"><span className="card-icon"><Icon name="tools" /></span><h3>Skills</h3></div>
          <ul className="skills-list">
            {skills.map((skill) => (
              <li key={skill.name}><span>{skill.name}</span><SkillRating name={skill.name} rating={skill.rating} /></li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}

export default About;
