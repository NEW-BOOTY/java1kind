# Copyright © 2026 Devin B. Royal. All Rights Reserved.
"""Pages direct-upload deploy, blake3 scheme variants (test harness).
Usage: deploy_v2.py <project> <rootdir> <branch> <variant A|B|C>
A: key = blake3(b64 + path); manifest = key
B: key = blake3(b64 + ext); manifest = key + ext
C: key = blake3(b64 + ext); manifest = key
"""
import base64, json, mimetypes, os, sys, uuid
import urllib.request, urllib.error
from blake3 import blake3

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response

ACCT = "6fc16864377491da6e248d6c19c681ff"
API = "https://api.cloudflare.com/client/v4"
HOST = "api.cloudflare.com"

def call(method, path, body=None, raw_headers=None, data=None, ctype="application/json", project=None):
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
        detail = exc.read().decode("utf-8", "replace")[:600]
        raise RuntimeError(f"CF {exc.code} {method} {path}: {detail}")

def main():
    project, root, branch, variant = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]
    files = []
    for dirpath, _, names in os.walk(root):
        for n in names:
            if n.endswith(".py"): continue
            p = os.path.join(dirpath, n)
            rel = "/" + os.path.relpath(p, root).replace(os.sep, "/")
            if "/." in rel: continue
            files.append((rel, p))
    tok = call("GET", f"/accounts/{ACCT}/pages/projects/{project}/upload-token")
    jwt = tok["result"]["jwt"]; auth = {"Authorization": f"Bearer {jwt}"}
    manifest, hashes, payload = {}, [], []
    for rel, p in files:
        content = open(p, "rb").read()
        b64 = base64.b64encode(content).decode()
        ext = os.path.splitext(p)[1].lower()
        if variant == "A":
            key = blake3((b64 + rel).encode()).hexdigest(); mval = key
        elif variant == "B":
            key = blake3((b64 + ext).encode()).hexdigest(); mval = key + ext
        else:
            key = blake3((b64 + ext).encode()).hexdigest(); mval = key
        manifest[rel] = mval; hashes.append(key)
        payload.append({"key": key, "value": b64, "base64": True,
                        "metadata": {"contentType": mimetypes.guess_type(p)[0] or "application/octet-stream"}})
    for i in range(0, len(payload), 40):
        r = call("POST", "/pages/assets/upload", body=payload[i:i+40], raw_headers=auth)
        assert r.get("success"), r
    r = call("POST", "/pages/assets/upsert-hashes", body={"hashes": hashes}, raw_headers=auth)
    assert r.get("success"), r
    boundary = "----j1k" + uuid.uuid4().hex
    parts = []
    parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"manifest\"\r\nContent-Type: application/json\r\n\r\n{json.dumps(manifest)}\r\n".encode())
    parts.append(f"--{boundary}\r\nContent-Disposition: form-data; name=\"branch\"\r\n\r\n{branch}\r\n".encode())
    parts.append(f"--{boundary}--\r\n".encode())
    r = call("POST", f"/accounts/{ACCT}/pages/projects/{project}/deployments",
             data=b"".join(parts), ctype=f"multipart/form-data; boundary={boundary}")
    res = r.get("result", {})
    print("variant", variant, "| deploy success:", r.get("success"), "| url:", res.get("url"))

if __name__ == "__main__":
    main()
# Copyright © 2026 Devin B. Royal. All Rights Reserved.
