from flask import Flask, jsonify
import requests
import os

app = Flask(__name__)

GITHUB_USERNAME = os.getenv("GITHUB_USERNAME", "walnutta")

@app.route('/repos')
def repos():
    url = f"https://api.github.com/users/{GITHUB_USERNAME}/repos"
    r = requests.get(url)
    data = r.json()

    # Sort 3 most recent
    data = sorted(data, key=lambda x: x["updated_at"], reverse=True)[:3]

    clean = []
    for repo in data:
        clean.append({
            "name": repo["name"],
            "url": repo["html_url"],
            "updated_at": repo["updated_at"],
            "language": repo["language"]
        })

    return jsonify(clean)

if __name__ == "__main__":
    app.run(debug=True)
