# Maintaining the play links

Source for ongoing game work lives on `develop`. The three archive branches contain only standalone game files. All three began with the f298704 stability preview. This preserves the previous player download without changing the v1.50 recovery tag or closing the housing investigation.

1. Commit game changes on develop. Check startup, playability and the Lab. Run `python tools/publish.py dev` from the repository root to push the source commit and Colony-Dev.html together. Use this command for each development publish. An ordinary git push alone does not package the download.
2. For a tested milestone, record the exact revision and Lab results. Run `python tools/publish.py benchmark REVISION` with that commit on develop. This updates Colony.html and Colony-Lab.html together while development can continue independently.
3. Download each changed ZIP from the README. Check that it contains one HTML file, verify the startup screen and record the published source revision. Leave link names unchanged.

For a dry run append `--output /tmp/colony-builds` to either command. The publisher uses Python 3 and Git with an authenticated origin. Lab packaging changes startup and title only. If the startup code changes, review the packaging markers before publishing.
