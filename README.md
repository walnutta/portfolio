# Personal Portfolio (React version)

An earlier version of my personal website with an interactive React frontend and a Flask API for listing recent public GitHub repositories.

## Features

- Animated introduction, about and contact sections, and résumé viewer.
- Project carousel and recent repository listing.
- A Flask endpoint that fetches repository metadata and language information from GitHub.

## Stack

React, React Router, Framer Motion, CSS, Python, Flask, Flask-CORS, and the GitHub REST API.

## Run locally

Start the backend in one terminal:

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

On Windows, activate the environment using `.venv\Scripts\activate` instead. The API defaults to port 5000. Optionally configure `GITHUB_USERNAME` and `GITHUB_TOKEN` in the server environment; never commit access tokens.

In a second terminal, from the repository root:

```bash
cd portfolio
npm install
REACT_APP_API_URL=http://localhost:5000 npm start
```

Open http://localhost:3000. On Windows, set `REACT_APP_API_URL` in your shell or a local frontend environment file before running `npm start`.

The root `netlify.toml` builds the frontend from `portfolio/`. The Flask API is a separate service.
