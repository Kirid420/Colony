"""Publish single-file game branches using Git's atomic push."""
import argparse
import subprocess
from pathlib import Path

def git(*args, data=None):
    return subprocess.check_output(["git", *args], input=data).decode().strip()

def build(source, branch, revision):
    if branch == "play":
        return "Colony.html", source
    lab = branch == "play-lab"
    name = "Colony-Lab" if lab else "Colony-Dev"
    title = f"{name} · {revision[:7]}"
    html = source.decode()
    marker = "if(!new URLSearchParams(location.search).has('seed')){openNG();return}"
    if html.count(marker) != 1:
        raise ValueError("Check the current game and Lab startup code before publishing")
    if lab:
        html = html.replace(marker, "")
        end = "renderRes();labRecord();})();"
        if html.count(end) != 1:
            raise ValueError("Lab initialization changed")
        html = html.replace(end, "renderRes();labRecord();labUI();})();")
    html = html.replace("</head>", f"<meta name='colony-revision' content='{revision}'></head>")
    html = html.replace("<title>Colony Prototype</title>", f"<title>{title}</title>")
    return name+".html", html.encode()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["dev","benchmark"])
    parser.add_argument("revision", default="HEAD", nargs="?")
    parser.add_argument("--output", type=Path, help="Build locally without publishing")
    args = parser.parse_args()
    rev = git("rev-parse", "--verify", args.revision+"^{commit}")
    source = subprocess.check_output(["git","show",rev+":index.html"])
    branches = ["play","play-lab"] if args.mode=="benchmark" else ["play-dev"]
    builds = {b: build(source,b,rev) for b in branches}
    if args.output:
        args.output.mkdir(parents=True,exist_ok=True)
        for filename, content in builds.values():
            (args.output/filename).write_bytes(content)
        return
    if git("status","--porcelain","--","index.html"):
        raise SystemExit("Commit the game changes first")
    git("fetch","origin","--no-tags","+refs/heads/*:refs/remotes/origin/*")
    refs = []
    if args.mode=="dev":
        refs.append(rev+":refs/heads/develop")
    else:
        git("merge-base","--is-ancestor",rev,"origin/develop")
    for branch,(filename,content) in builds.items():
        blob = git("hash-object","-w","--stdin",data=content)
        tree = git("mktree",data=f"100644 blob {blob}\t{filename}\n".encode())
        ref = "refs/remotes/origin/"+branch
        parent = []
        if git("for-each-ref","--format=%(objectname)",ref):
            if git("rev-parse",ref+"^{tree}")==tree:
                continue
            parent = ["-p",ref]
        commit = git("commit-tree",tree,*parent,"-m",f"Package {filename} from {rev}")
        refs.append(commit+":refs/heads/"+branch)
    if refs:
        git("push","--atomic","origin",*refs)
    print(git("ls-remote","origin",*["refs/heads/"+b for b in branches]))

if __name__=="__main__":
    main()
