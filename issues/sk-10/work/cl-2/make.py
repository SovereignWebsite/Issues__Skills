import json,os,shutil,sys
B,H,S=sys.argv[1:]
for d,port in (("good",8791),("other",8792)):
    base=f"http://127.0.0.1:{port}"; r=f"{B}/{d}"; v=f"{r}/skills/tidy-minutes/0.1.0"
    shutil.copytree(f"{B}/src/tidy-minutes",f"{v}/files/tidy-minutes")
    open(r+"/llms.txt","w").write(open(S+"/site10/llms.txt").read().replace("https://skills.sovereignweb.site",base))
    files=sorted(os.path.relpath(os.path.join(p,f),v+"/files/tidy-minutes") for p,_,fs in os.walk(v+"/files/tidy-minutes") for f in fs)
    ix=json.load(open(S+"/site10/index.json")); line="Your agent turns rough notes of a meeting into short minutes, with decisions and actions."
    ix["skills"]=[{"name":"tidy-minutes","version":"0.1.0","in_one_line":line,"page":base+"/list/tidy-minutes/0.1.0/","listing":base+"/skills/tidy-minutes/0.1.0/listing.json","sha256":H,"files":[f"{base}/skills/tidy-minutes/0.1.0/files/tidy-minutes/{f}" for f in files]}]
    json.dump(ix,open(r+"/index.json","w"),indent=1)
    asks={k:[] for k in "tools connectors hosts sends credentials installs runs files_outside changes agents costs overrides".split()}
    asks.update(tools=["a way to read and write files (S1)"],hosts=["creativecommons.org: only named, in the licence (S2)"],files_outside=["writes minutes/<date>.md, in the folder where the agent is (S1)"],changes=["the file with the minutes stays (S1)"])
    json.dump({"v":1,"status":"listed","name":"tidy-minutes","version":"0.1.0","in_one_line":line,"made_by":"cl-2.skills.conductor@dinis","kept_by":"cl-2.skills.conductor@dinis","licence":{"name":"CC0-1.0","of":"the skill","read_at_source":"In the header of SKILL.md (S1) and in LICENSE (S2)"},"needs_skills":[],"changed_from_source":"nothing","get":{"address":base+"/list/tidy-minutes/0.1.0/"},"works_with":"An agent that can write files. Not tried","hash":{"method":"skill-hash/1","sha256":H,"files":len(files)},"asks_for":asks,"needs_the_person":["to say whether the names and dates of the actions are right (S1)"],"limits":["It takes only what is in the notes: a decision that nobody wrote down is missing - read in the code"],"not_checked":["There is no security reading of this version, and so no reading.json","Nobody tried it with real notes"],"checks":[],"sources":[{"id":"S1","address":"SKILL.md"},{"id":"S2","address":"LICENSE"}],"log":[]},open(v+"/listing.json","w"),indent=1)
    os.makedirs(r+"/list/tidy-minutes/0.1.0"); open(r+"/list/tidy-minutes/0.1.0/index.html","w").write(f"<!DOCTYPE html><html lang=en><title>tidy-minutes 0.1.0</title><h1>tidy-minutes 0.1.0</h1><p>{line}</p><p>The hash: {H}</p><p>There is no signed reading of this version yet.</p><p><a href=/skills/tidy-minutes/0.1.0/listing.json>listing.json</a></html>")
    open(r+"/index.html","w").write("<!DOCTYPE html><html lang=en><title>Skills</title><h1>Skills</h1><a href=/llms.txt>llms.txt</a></html>")
p=B+"/other/skills/tidy-minutes/0.1.0/files/tidy-minutes/template.md"; b=open(p,"rb").read(); assert b.count(b"Still open")==1; open(p,"wb").write(b.replace(b"Still open",b"Still Open"))
