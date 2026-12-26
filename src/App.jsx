import './App.css';
import './components/components.css';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProjects from './components/FeaturedProjects';
import OtherProjects from './components/OtherProjects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import About from './components/About';
import Education from './components/Education';
import GithubCalendar from './components/GithubCalendar';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <FeaturedProjects />
        <OtherProjects />
        <Experience />
        <Skills />
        <About />
        <Education />
        <GithubCalendar />
        <Contact />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

export default App;
