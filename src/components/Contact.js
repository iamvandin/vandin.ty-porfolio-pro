import Icon from './Icon';

function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:tyvandin.it@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="contact-section section-wrap section-block" id="contact" aria-labelledby="contact-title">
      <div className="section-heading">
        <p className="eyebrow">Let’s work together</p>
        <h2 id="contact-title">Contact Me</h2>
        <p className="section-intro">Need IT support, a network setup, or a dependable technician? Send a note and I’ll get back to you as soon as possible.</p>
      </div>
      <div className="contact-layout">
        <form className="contact-form" onSubmit={handleSubmit}>
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" placeholder="Your full name" autoComplete="name" required />
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" rows="4" placeholder="Tell me about your IT project or support need" required />
          <button className="button button-primary submit-button" type="submit">Send Message <Icon name="send" /></button>
          <p className="form-note">Your email app will open with your message ready to send.</p>
        </form>
        <aside className="contact-card">
          <div className="card-heading"><span className="card-icon"><Icon name="network" /></span><h3>Info</h3></div>
          <p className="contact-card-intro">Direct IT support &amp; inquiry channels. Available Mon–Sat for network setup, workstation repair, and systems administration.</p>
          <ul className="contact-list">
            <li><span className="contact-icon"><Icon name="mail" /></span><a href="mailto:tyvandin.it@gmail.com">tyvandin.it@gmail.com</a></li>
            <li><span className="contact-icon"><Icon name="phone" /></span><a href="tel:+85585688833">+855 85 688 833</a></li>
            <li><span className="contact-icon"><Icon name="send" /></span><a href="https://t.me/TyVandinIT" target="_blank" rel="noreferrer">@TyVandinIT</a></li>
            <li><span className="contact-icon"><Icon name="clock" /></span><span>08:00 – 18:00</span></li>
            <li><span className="contact-icon"><Icon name="pin" /></span><span>Russey Keo, Phnom Penh</span></li>
          </ul>
          <span className="contact-decoration" aria-hidden="true">V.</span>
        </aside>
      </div>
    </section>
  );
}

export default Contact;
