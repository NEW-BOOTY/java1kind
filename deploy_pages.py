# Copyright © 2026 Devin B. Royal. All Rights Reserved.
"""Cloudflare Pages direct-upload deploy for java1kind-unified-site.
Usage: deploy_pages.py <rootdir> <branch>
Hash scheme (wrangler): sha256(content + ext-without-dot), asset key = hash + '.' + ext.
"""
import base64, hashlib, json, mimetypes, os, sys, uuid
import urllib.request, urllib.error

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response

ACCT = "6fc16864377491da6e248d6c19c681ff"
PROJECT = "java1kind-unified-site"
API = "https://api.cloudflare.com/client/v4"
HOST = "api.cloudflare.com"

def call(method, path, body=None, raw_headers=None, data=None, ctype="application/json"):
    headers = {}
    if data is None and body is not None:
        data = json.dumps(body).encode(); headers["Content-Type"] = "application/json"
    if raw_headers: headers.update(raw_headers)
    if ctype and data is not None and "Content-Type" not in headers: headers["Content-Type"] = ctype
    req = urllib.request.Request(API + path, data=data, method=method, headers=headers)
    if not (raw_headers and "Authorization" in raw_headers):
        add_surrogate_to_request(req, "custom.cloudflare", allowed_hosts=[HOST])
    try:
        with urllib.request.urlopen(req, timeout=120) as resp:
            return read_json_response(resp)
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")[:800]
        raise RuntimeError(f"CF {exc.code} {method} {path}: {detail}")

def main():
    root, branch = sys.argv[1], sys.argv[2]
    files = []
    for dirpath, _, names in os.walk(root):
        for n in names:
            p = os.path.join(dirpath, n)
            rel = "/" + os.path.relpath(p, root).replace(os.sep, "/")
            if rel.startswith(("/.",)) or n in ("deploy_pages.py", "upgrade_site.py"):
                continue
            files.append((rel, p))
    print(f"{len(files)} files")
    tok = call("GET", f"/accounts/{ACCT}/pages/projects/{PROJECT}/upload-token")
    jwt = tok["result"]["jwt"]
    auth = {"Authorization": f"Bearer {jwt}"}
    manifest, hashes, payload = {}, [], []
    for rel, p in files:
        content = open(p, "rb").read()
        ext = os.path.splitext(p)[1].lower()
        h = hashlib.sha256(content + ext.lstrip(".").encode()).hexdigest()
        key = h + ext
        manifest[rel] = key
        hashes.append(key)
        payload.append({"key": key, "value": base64.b64encode(content).decode(), "base64": True,
                        "metadata": {"contentType": mimetypes.guess_type(p)[0] or "application/octet-stream"}})
    for i in range(0, len(payload), 40):
        r = call("POST", "/pages/assets/upload", body=payload[i:i+40], raw_headers=auth)
        print("uploaded batch", i // 40, "success:", r.get("success"))
    r = call("POST", "/pages/assets/upsert-hashes", body={"hashes": hashes}, raw_headers=auth)
    print("upsert-hashes success:", r.get("success"))
    boundary = "----j1k" + uuid.uuid4().hex
    parts = []
    def field(name, value):
        parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\"\r\n\r\n{value}\r\n".encode())
    field("manifest", json.dumps(manifest))
    field("branch", branch)
    parts.append(f"--{boundary}--\r\n".encode())
    body = b"".join(parts)
    r = call("POST", f"/accounts/{ACCT}/pages/projects/{PROJECT}/deployments",
             data=body, ctype=f"multipart/form-data; boundary={boundary}")
    res = r.get("result", {})
    print("DEPLOY success:", r.get("success"), "| id:", res.get("id"), "| env:", res.get("environment"),
          "| url:", res.get("url"), "| branch:", (res.get("deployment_trigger") or {}).get("metadata", {}).get("branch"))

if __name__ == "__main__":
    main()
# Copyright © 2026 Devin B. Royal. All Rights Reserved.
