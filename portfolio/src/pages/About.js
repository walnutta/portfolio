import { useRef, useState } from "react";
import VariableProximity from "../components/VariableProximity";
import TypingEffect from "../components/TypingEffect";

function About() {
  const introRef = useRef(null);
  const focusRef = useRef(null);

  const [typingDone, setTypingDone] = useState(false);

  return (
    <div className="about-bg-overlay">
    <div className="about-container">

      {/* HEADER — types out */}
      <section className="intro">
        <h3>
          <TypingEffect
            text="Hi, I'm Nhi"
            startTyping={true}
            speed={85}
            useStorage={false}
            onDone={() => setTypingDone(true)}   // ← trigger fade
          />
        </h3>
      </section>

      {/* EVERYTHING ELSE FADES IN AFTER TYPING */}
      <div className={`about-fade-wrapper ${typingDone ? "fade-in-top" : "hidden-before-fade"}`}>

        <section className="intro">
          <div
            ref={introRef}
            style={{ position: "relative", display: "inline-block", whiteSpace: "pre-line" }}
          >
            <VariableProximity
              label={
                "I'm working towards a Computer Science degree at Michigan State University, with an expected graduation in Spring 2027."
              }
              className="variable-proximity-demo"
              fromFontVariationSettings="'wght' 400, 'opsz' 9"
              toFontVariationSettings="'wght' 1000, 'opsz' 40'"
              containerRef={introRef}
              radius={140}
              falloff="linear"
            />
          </div>
        </section>

        <section className="focus">
          <div
            ref={focusRef}
            style={{ position: "relative", display: "inline-block" }}
          >
            <VariableProximity
              label={
                "My main focus right now is in software development and computer systems, but I am interested in all topics across the discipline."
              }
              className="variable-proximity-demo"
              fromFontVariationSettings="'wght' 400, 'opsz' 9"
              toFontVariationSettings="'wght' 900, 'opsz' 36'"
              containerRef={focusRef}
              radius={120}
              falloff="linear"
            />
          </div>
        </section>

        {/* TIMELINE SECTION */}
        <section className="timeline">
          <h4 className="timeline-title">Timeline</h4>

          <div className="timeline-container">

            <div className="timeline-item">
              <div className="timeline-date">Feb 2025 – Apr 2025</div>
              <div className="timeline-content">
                <h3>Research Assistant — Functional Data Analysis</h3>
                <p>Translated R code to Python, modernized scripts, and improved performance.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-date">Sep 2023 – Jun 2025</div>
              <div className="timeline-content">
                <h3>Research Assistant — Opinion Analysis</h3>
                <p>Simulated Asch Conformity dynamics and performed data visualization.</p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-date">2023</div>
              <div className="timeline-content">
                <h3>B.S. Computer Science — Michigan State University</h3>
                <p>GPA 3.85, coursework in algorithms, systems, math foundations, etc.</p>
              </div>
            </div>

          </div>
        </section>

      </div>
    </div>
    </div>
  );
}

export default About;
