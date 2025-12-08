import { useState, useEffect, useRef } from "react";
import Carousel from "../components/Carousel";
import { FiGithub } from "react-icons/fi";
import VariableProximity from "../components/VariableProximity"; 
import Magnet from "../components/Magnet";

function Projects() {
  const [repos, setRepos] = useState([]);
  const [allRepos, setAllRepos] = useState([]);

  const containerRef = useRef(null); // ← FIXED
  const API_URL = process.env.REACT_APP_API_URL || "https://nguy1348.onrender.com";
  useEffect(() => {
      fetch(`${API_URL}/repos`)
      .then((res) => res.json())
      .then((data) => {
        const first3 = data.slice(0, 3);
        const carouselItems = first3.map((repo) => ({
          title: repo.name,
          description: repo.languages || "No languages",
          id: repo.name,
          icon: <FiGithub className="carousel-icon" />,
        }));

        setRepos(carouselItems);
        setAllRepos(data.slice(3));
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <main className="projects-page">
      <div className="projects-grid">

        {/* LEFT COLUMN */}
        <div className="projects-left">
          <span
            ref={containerRef}
            style={{ position: "relative", display: "inline-block" }}>
            <VariableProximity
              label={"Hot stuff from my repo"}
              className="variable-proximity-demo"
              fromFontVariationSettings="'wght' 500, 'opsz' 9'"
              toFontVariationSettings="'wght' 1000, 'opsz' 40'"
              containerRef={containerRef}
              radius={120}
              falloff="linear"
            />
          </span>

          {repos.length === 0 && <p>Loading...</p>}

          {repos.length > 0 && (
            <div className="projects-carousel">
              <Carousel
                items={repos}
                baseWidth={400}
                autoplay={true}
                autoplayDelay={3000}
                pauseOnHover={true}
                loop={true}
                round={false}
              />
            </div>
          )}
        </div>

        {/* RIGHT COLUMN */}
        <div className="projects-right">
          {allRepos.length > 0 && (
            <div className="more-projects">
              <h2 className="more-projects-title">More Projects</h2>

              <div className="repo-list">
               {allRepos.map((repo, i) => (
                  <a
                    key={repo.name} href={repo.url} target="_blank" rel="noopener noreferrer" className="repo-row">
                    <div className="repo-item">
                      <FiGithub className="repo-icon" />
                      <div className="repo-info">
                        <h3 className="repo-name">{repo.name}</h3>
                        <span className="repo-languages">
                          {repo.languages || "No languages"}
                        </span>
                      </div>
                    </div>

                    {i < allRepos.length - 1 && <div className="repo-separator" />}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}

export default Projects;
