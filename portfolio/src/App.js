import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar.js';
import Projects from './pages/Projects.js';
import About from './pages/About.js';
import Contact from './pages/Contact.js';
import './App.css';
import Magnet from './components/Magnet'
import TypingEffect from "./components/TypingEffect";
import ResumeViewer from "./components/ResumeViewer";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
function Greeting({ onComplete }) {
  const [greeting, setGreeting] = useState('');
  const [fullGreeting, setFullGreeting] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
  const hour = new Date().getHours();
  let greetingText = '';

  if (hour >= 5 && hour < 13) {
    greetingText = 'Good Morning';
  } 
  else if (hour >= 13 && hour < 17) {
    greetingText = 'Good Afternoon';
  } 
  else if (hour >= 17 && hour < 21) {
    greetingText = 'Good Evening';
  } 
  else {
    greetingText = 'OH HELLO';
  }

  setFullGreeting(greetingText); // Fixed: was setting empty string before
  }, []);

  useEffect(() => {
    if (currentIndex < fullGreeting.length) {
      const timeout = setTimeout(() => {setGreeting(prev => prev + fullGreeting[currentIndex]);
                                          setCurrentIndex(prev => prev + 1);}, 100);
      return () => clearTimeout(timeout);
    } 
    else if (fullGreeting.length > 0 && currentIndex === fullGreeting.length) {
      setShowCursor(false);
      if (onComplete) {
        setTimeout(() => onComplete(), 500);
      }
    }
  }, [currentIndex, fullGreeting, onComplete]);

  return (
    <div className='hello'>
      <h2>{greeting}<span className="cursor">_</span></h2>
    </div>
  );
}


function App() {
  const [startGreetTyping, setStartGreetTyping] = useState(false);
  const [typingDone, setTypingDone] = useState(false);
  const [shouldType, setShouldType] = useState(() => {return true;});
  
  return (
  <Router>
    <ScrollToTop/>
    <div className="App">
      <Navbar/>
        <Routes>
        <Route path="/" element={
        <main>
          <div className="main-content home-scale">
            <div className="circle-img">
              <Magnet padding={10} disabled={false} magnetStrength={15}>
                <img src="/Ellipse.png" alt="Profile"/>
              </Magnet>
            </div>
          <div className="text-container">
            <Magnet padding={10} disabled={false} magnetStrength={15}>
            <Greeting onComplete={() => setStartGreetTyping(true)}/>
            </Magnet>
            <div className='greet'>
            <div className="greet-text">
              <Magnet padding={10} disabled={false} magnetStrength={30}>
                <TypingEffect 
                text="I am a CS major at MSU, working hard to be an all-rounded software engineer :]"
                startTyping={startGreetTyping}
                speed={96}
                useStorage={true}       // default
                storageKey="typed_home"
                onDone={() => {
                    setTypingDone(true);
                    setShouldType(false);}}/>
              </Magnet>
            </div>
            {typingDone && (
              <div className="home-buttons">
                <Magnet padding={10} disabled={false} magnetStrength={5}>
                  <ResumeViewer resumeUrl="/resume.pdf"/>

                </Magnet>

                <Magnet padding={10} disabled={false} magnetStrength={5}>
                  <Link to="/projects" className="glass-link">
                    <button className="glass-button">Summary</button>
                  </Link>
                </Magnet>
              </div>
            )}

            </div>
          </div>
          </div>
        </main>
        } />
        <Route path="/about" element={<About/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <footer className="footer">
        © walnutta’s portfolio. All rights reserved
      </footer>
    </div>
  </Router>
  );
  }

  export default App;