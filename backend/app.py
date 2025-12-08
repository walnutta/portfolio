from flask import Flask, jsonify
from flask_cors import CORS
import requests
import os

app = Flask(__name__)
CORS(app)

GITHUB_USERNAME = os.getenv("GITHUB_USERNAME", "walnutta")
GITHUB_TOKEN = os.getenv("GITHUB_TOKEN", "")

@app.route('/', methods=['GET'])
def home():
    return jsonify({
        "message": "GitHub Portfolio API",
        "endpoints": {
            "/repos": "Get recent repositories"
        }
    })

@app.route('/repos', methods=['GET'])
def repos():
    headers = {}
    if GITHUB_TOKEN:
        headers["Authorization"] = f"token {GITHUB_TOKEN}"
    
    url = f"https://api.github.com/users/{GITHUB_USERNAME}/repos"
    
    try:
        r = requests.get(url, headers=headers)
        r.raise_for_status()
        data = r.json()
        
        # Check if data is actually a list
        if not isinstance(data, list):
            return jsonify({"error": "Unexpected response from GitHub", "details": data}), 500
        
        # Sort and get top 7
        data = sorted(data, key=lambda x: x.get("updated_at", ""), reverse=True)[:7]

        clean = []
        for repo in data:
            # Fetch languages for this repo
            lang_url = f"https://api.github.com/repos/{GITHUB_USERNAME}/{repo['name']}/languages"
            lang_r = requests.get(lang_url, headers=headers)
            
            languages = {}
            if lang_r.status_code == 200:
                try:
                    languages = lang_r.json()
                except:
                    languages = {}
            
            # Get list of language names
            language_list = list(languages.keys()) if isinstance(languages, dict) else []
            language_string = ", ".join(language_list) if language_list else "No languages"
            
            clean.append({
                "name": repo["name"],
                "url": repo["html_url"],
                "updated_at": repo.get("updated_at", ""),
                "description": repo.get("description", "No description"),
                "languages": language_string
            })

        return jsonify(clean)
    
    except requests.exceptions.RequestException as e:
        return jsonify({"error": "Failed to fetch from GitHub", "details": str(e)}), 500
    except Exception as e:
        return jsonify({"error": "Internal server error", "details": str(e)}), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host='0.0.0.0', port=port, debug=True)