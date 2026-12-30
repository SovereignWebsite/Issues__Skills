"""Compares the two programs on the folders of make-cases.mjs.
Use: python3 -I compare.py <directory of the cases> <cases.json> <skill-hash.mjs> <skill_check.py>"""
import json, subprocess, sys

def last(*command):
    r = subprocess.run(command, capture_output=True, timeout=20)
    line = r.stdout.decode("utf8", "backslashreplace").strip().split("\n")[-1]
    return line.split()[-1] if r.returncode == 0 and line.startswith("skill-hash/1 ") else "refused"

base, cases, js, py = sys.argv[1:]
different = 0
for c in json.load(open(cases)):
    folder = f"{base}/{c['name']}"
    a, b = last("node", js, folder), last("python3", "-I", py, "hash", folder)
    different += a != b
    print(f"{'same     ' if a == b else 'DIFFERENT'}  {c['name']:26} {a[:12]:12}  {b[:12]}")
print(f"{different} different")
