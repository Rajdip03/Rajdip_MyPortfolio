import './App.css';
import Contact from './Components/Contact/Contact';
import Experience from './Components/Experience/Experience';
import Footer from './Components/Footer/Footer';
import Intro from './Components/Intro/Intro';
import Navbar from './Components/Navbar/Navbar';
import Projects from './Components/Projects/Projects';
import Skills from './Components/Skills/Skills';
import { themeContext } from './Context';
import { useContext } from "react";
function App() {
  const theme = useContext(themeContext)
  const darkMode = theme.state.darkMode;
  return (
    <div className={`App ${darkMode ? 'dark' : ''}`}
      style={{
        background: darkMode ? 'black' : '', //if background is darkmode then it is black if not then it is white.
        color: darkMode ? 'white' : '' ////if background is darkmode then it is white if not then it is black.
      }}
    >
      <Navbar />
      <Intro />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
