import { useState, useEffect } from "react";

function Projects() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch("/repos")
      .then(res => res.json())
      .then(data => setRepos(data))
      .catch(err => console.error("Error:", err));
  }, []);

  return (
    <div>
      <h1>Recent Projects</h1>

      {repos.length === 0 && <p>No repos found.</p>}

      {repos.map(repo => (
        <div key={repo.name}>
          <h3>
            <a href={repo.url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
          </h3>
          <p>{repo.language || "Unknown language"}</p>
          <p>Updated: {new Date(repo.updated_at).toLocaleString()}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Projects;
