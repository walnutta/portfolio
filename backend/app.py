from flask import Flask, jsonify
from flask_cors import CORS
import requests
import os

app = Flask(__name__)
CORS(app)


GITHUB_USERNAME = os.getenv("GITHUB_USERNAME", "walnutta")
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN", "")  # Optional: for higher rate limits

@app.route('/repos', methods=['GET'])
def repos():
    headers = {}
    if GITHUB_TOKEN:
        headers["Authorization"] = f"token {GITHUB_TOKEN}"
    
    url = f"https://api.github.com/users/{GITHUB_USERNAME}/repos"
    r = requests.get(url, headers=headers)
    data = r.json()

    # Sort 3 most recent
    data = sorted(data, key=lambda x: x["updated_at"], reverse=True)[:7]

    clean = []
    for repo in data:
        # Fetch languages for this repo
        lang_url = f"https://api.github.com/repos/{GITHUB_USERNAME}/{repo['name']}/languages"
        lang_r = requests.get(lang_url, headers=headers)
        languages = lang_r.json()
        
        # Get list of language names
        language_list = list(languages.keys()) if isinstance(languages, dict) else []
        language_string = ", ".join(language_list) if language_list else "No languages"
        
        clean.append({
            "name": repo["name"],
            "url": repo["html_url"],
            "updated_at": repo["updated_at"],
            "languages": language_string  # Changed from "language" to "languages"
        })

    return jsonify(clean)

if __name__ == "__main__":
    app.run(debug=True)