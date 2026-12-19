"""
PragyanAI — One-Click ZIP Packager & Direct GitHub Uploader
Usage: python package_and_upload.py
"""
import os, json, base64, zipfile, getpass, urllib.request, urllib.error, urllib.parse

GITHUB_REPO = "pragyanaischool/PragyanAI_Super_ELITE_PROGRAM_6Month_6Month"
GITHUB_BRANCH = "main"
ZIP_FILENAME = "PragyanAI_Super_ELITE_PROGRAM.zip"

REPO_FILES = [
    "index.html", "rag_groq_backend.py", "requirements.txt", ".env.example",
    "netlify.toml", ".gitignore", "README.md", "DEPLOYMENT_GUIDE.md",
    "PragyanAI_Transperent.png", "Passed Out Student Program - Pitch.pdf",
    "PragyanAI - 6 Month Plus 6 Months - Unique Programs.pdf",
]

def create_zip_bundle(files_to_pack):
    with zipfile.ZipFile(ZIP_FILENAME, "w", zipfile.ZIP_DEFLATED) as zf:
        for fname in files_to_pack:
            zf.write(fname, arcname=fname)
    print(f"\n[OK] Created ZIP: {ZIP_FILENAME} ({len(files_to_pack)} files)")

def github_request(url, token, method="GET", payload=None):
    headers = {"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28", "User-Agent": "PragyanAI-Uploader"}
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    if data: headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        return e.code, {"message": e.read().decode("utf-8", errors="ignore")}

def upload_file_to_github(filepath, token):
    encoded_path = urllib.parse.quote(filepath)
    base_url = f"https://api.github.com/repos/{GITHUB_REPO}/contents/{encoded_path}"
    status, data = github_request(f"{base_url}?ref={GITHUB_BRANCH}", token, method="GET")
    sha = data.get("sha") if status == 200 else None
    with open(filepath, "rb") as f:
        b64_content = base64.b64encode(f.read()).decode("utf-8")
    payload = {"message": f"Add/Update {filepath}", "content": b64_content, "branch": GITHUB_BRANCH}
    if sha: payload["sha"] = sha
    put_status, put_resp = github_request(base_url, token, method="PUT", payload=payload)
    print(f"  [{'OK' if put_status in (200,201) else 'ERR'}] {filepath}")

def main():
    found = [f for f in REPO_FILES if os.path.exists(f)]
    if not found:
        print("No project files found in current directory.")
        return
    create_zip_bundle(found)
    if input(f"Upload {len(found)} files to GitHub ({GITHUB_REPO})? [y/N]: ").strip().lower() == "y":
        token = os.getenv("GITHUB_TOKEN", "").strip() or getpass.getpass("GitHub Token: ").strip()
        if token:
            for f in found: upload_file_to_github(f, token)

if __name__ == "__main__":
    main()
