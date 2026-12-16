# Working on Colony

Read [PROJECT_STATE.md](PROJECT_STATE.md) first. Check `git status -sb`, `git log -5 --oneline --decorate` and relevant open investigations. The current user request determines scope.

- Search index.html by function name. The file includes large embedded artwork. Avoid whole-file formatting and unrelated asset changes.
- Use the embedded Lab for simulation evidence. Follow [LAB.md](LAB.md) for gameplay changes. For documentation alone check links, whitespace and the game diff.
- Keep observed results, historical reports and proposals distinct. Leave the next experiment and evidence in the repository before ending a development pass.
- Preserve existing work and release tags. Check remote refs before reporting a backup as published.

## Player downloads
Use develop for game work. Follow [DOWNLOADS.md](DOWNLOADS.md) and publish each working development revision with `python tools/publish.py dev`. Refresh both player downloads together at tested milestones. Preserve the single-file ZIPs and permanent README links.
