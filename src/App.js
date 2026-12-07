import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Experiences from './components/Experiences';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="site-shell">
      <Header />
      <main>
        <Hero />
        <About />
        <Experiences />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
