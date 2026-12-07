import Icon from './Icon';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <a className="wordmark" href="#home">Vandin<span>.</span></a>
        <p>IT support with care and a little curiosity.</p>
        <a className="back-to-top" href="#home">Back to top <Icon name="arrowUpRight" /></a>
        <small>© {new Date().getFullYear()} Ty Vandin</small>
      </div>
    </footer>
  );
}

export default Footer;
