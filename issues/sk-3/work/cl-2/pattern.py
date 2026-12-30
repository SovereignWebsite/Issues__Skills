# My own few lines, with the two ways of Python that with_server.py uses. Nothing of the skill is run.
import subprocess, time
p = subprocess.Popen("cd /tmp && sleep 47 && true", shell=True, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
time.sleep(.5); kids = subprocess.run(["pgrep", "-P", str(p.pid)], capture_output=True, text=True).stdout.split()
p.terminate(); p.wait(5); time.sleep(.3)
for k in kids: print("child still there after terminate:", subprocess.run(["kill", "-0", k], capture_output=True).returncode == 0); subprocess.run(["kill", k])
q = subprocess.Popen(["python3", "-c", "import sys\nfor i in range(300): sys.stdout.write('x'*1000)\nsys.stdout.flush()\nopen('/dev/stderr','w').write('done')"], stdout=subprocess.PIPE, stderr=subprocess.PIPE)
time.sleep(1.5); print("300 KB of output that nobody reads, still blocked:", q.poll() is None); q.kill(); q.communicate()
