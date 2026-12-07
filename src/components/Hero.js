import Icon from './Icon';

function Hero() {
  return (
    <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-eyebrow"><span className="availability-dot" /> Hey there!</p>
        <h1 id="hero-title">I’m <span>Ty Vandin</span></h1>
        <p className="hero-description">
          IT Technician &amp; Systems Support Specialist — Hardware Diagnostics, Network Infrastructure &amp; Workstation Reliability.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">Hire Me <Icon name="arrowRight" /></a>
          <a className="text-link" href="#experiences">Explore my work <span aria-hidden="true">↓</span></a>
        </div>
        <div className="hero-meta">
          <span><Icon name="pin" /> Russey Keo, Phnom Penh</span>
          <span><Icon name="clock" /> Available Mon–Sat</span>
        </div>
      </div>
      <div className="hero-portrait">
        <div className="portrait-orbit portrait-orbit-outer" />
        <div className="portrait-orbit portrait-orbit-inner" />
        <div className="portrait-frame">
          <img
            src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=90"
            alt="Portrait placeholder for Ty Vandin"
            fetchPriority="high"
          />
        </div>
        <div className="portrait-note"><span className="note-icon"><Icon name="network" /></span><span><strong>Tech, made human.</strong><small>Reliable support, every day.</small></span></div>
        <span className="hero-spark hero-spark-one" aria-hidden="true">✳</span>
        <span className="hero-spark hero-spark-two" aria-hidden="true">+</span>
      </div>
    </section>
  );
}

export default Hero;
