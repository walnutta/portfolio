import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar.js';
import Projects from './pages/Projects.js';
import About from './pages/About.js';
import Contact from './pages/Contact.js';
import './App.css';

function Greeting({ onComplete }) {
  const [greeting, setGreeting] = useState('');
  const [fullGreeting, setFullGreeting] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    const hour = new Date().getHours();
    let greetingText = '';

    if (hour >= 5 && hour < 12) {
      greetingText = 'Good Morning!';
    } else if (hour >= 12 && hour < 17) {
      greetingText = 'Good Afternoon!';
    } else if (hour >= 17 && hour < 21) {
      greetingText = 'Good Evening!';
    } else {
      greetingText = 'OMG HELLO!';
    }
    setFullGreeting(greetingText); // Fixed: was setting empty string before
  }, []);

  useEffect(() => {
    if (currentIndex < fullGreeting.length) {
      const timeout = setTimeout(() => {
        setGreeting(prev => prev + fullGreeting[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);

      return () => clearTimeout(timeout);
    } else if (fullGreeting.length > 0 && currentIndex === fullGreeting.length) {
      setShowCursor(false);
      if (onComplete) {
        setTimeout(() => onComplete(), 500);
      }
    }
  }, [currentIndex, fullGreeting, onComplete]);

  return (
    <div className='hello'>
      <h2>
        {greeting}
        <span className="cursor">|</span>
      </h2>
    </div>
  );
}

function TypingEffect({ text, speed = 50, startTyping }) {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    if (startTyping && currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, speed);

      return () => clearTimeout(timeout);
    }
    else if (startTyping && currentIndex === text.length) {
      setShowCursor(false); // Hide cursor when done
    }
  }, [currentIndex, text, speed, startTyping]);

  return (
    <span>
      {displayedText}
      {startTyping && currentIndex < text.length && <span className="cursor">|</span>}
    </span>
  );
}

function App() {
  const [startGreetTyping, setStartGreetTyping] = useState(false);

  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={
            <main>
              <div className="main-content">
                <div className="circle-img">
                  <img src="/Ellipse.png" alt="Profile" />
                </div>
                <Greeting onComplete={() => setStartGreetTyping(true)} />
                <div className='greet'>
                  <p>
                    <TypingEffect 
                      text="I am a Computer Science junior at Michigan State University. I am interested in software engineering, machine learning and computer systems"
                      startTyping={startGreetTyping}
                      speed={50}
                    />
                  </p>
                </div>
              </div>
            </main>
          } />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <footer className="footer">
          © 2025 walnutta. All rights reserved.
        </footer>
      </div>
    </Router>
  );
}

export default App;