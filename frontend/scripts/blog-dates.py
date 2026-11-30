# Derive BlogPosting dateModified values from real git history - never invented.
#
# For each of the 24 blog posts, finds every commit that modified that post's
# block in frontend/src/data/blog.js (git log -L on the post's slug..close
# range), or the JSON file for the two JSON-imported posts. A post gets a
# dateModified only when history proves a modification AFTER its creation
# commit; posts whose only commit is their creation keep no dateModified.
# Usage: python3 scripts/blog-dates.py   (prints a review table; edits nothing)
import re
import subprocess
import sys

REPO = subprocess.run(
    ["git", "rev-parse", "--show-toplevel"], capture_output=True, text=True
).stdout.strip()
BLOG_JS = "frontend/src/data/blog.js"


def run_git(args):
    r = subprocess.run(["git"] + args, capture_output=True, text=True, cwd=REPO)
    if r.returncode != 0:
        print(f"git {' '.join(args)} failed:\n{r.stderr}", file=sys.stderr)
        sys.exit(1)
    return r.stdout


def parse_commits(out):
    commits = []
    for line in out.splitlines():
        m = re.match(r"^([0-9a-f]{40})\t(\d{4}-\d{2}-\d{2})\t(.*)$", line)
        if m:
            commits.append((m.group(1)[:7], m.group(2), m.group(3)))
    return commits


def log_range(slug):
    out = run_git(
        [
            "log",
            "--format=%H%x09%ad%x09%s",
            "--date=short",
            "-L",
            f"/slug: .{slug}/,/^  }},/:{BLOG_JS}",
        ]
    )
    return parse_commits(out)


def log_file(path):
    out = run_git(["log", "--format=%H%x09%ad%x09%s", "--date=short", "--", path])
    return parse_commits(out)


def creation_commit(slug):
    out = run_git(
        ["log", "--format=%H%x09%ad%x09%s", "--date=short", "-S", slug, "--", BLOG_JS]
    )
    commits = parse_commits(out)
    return commits[-1] if commits else None


def main():
    src = open(f"{REPO}/{BLOG_JS}").read()
    slugs = re.findall(r"    slug: '([^']+)',", src)
    # date: field per slug (publish date, for reference)
    dates = {}
    for m in re.finditer(r"    slug: '([^']+)',.*?    date: '([^']+)',", src, re.S):
        dates[m.group(1)] = m.group(2)

    print(f"{'slug':45} {'published':11} {'commits':7} newest (date / subject)")
    print("-" * 130)
    results = {}
    for slug in slugs:
        commits = log_range(slug)
        created = creation_commit(slug)
        newest = commits[0] if commits else None
        oldest = commits[-1] if commits else None
        # Verdict: modified only if the newest commit is not the creation commit.
        modified = bool(commits) and not (
            len(commits) == 1 and created and commits[0][0] == created[0]
        )
        # Cross-check: oldest -L commit should be the creation commit.
        flag = ""
        if created and oldest and created[0] != oldest[0]:
            flag = f"  <-- CHECK: -L oldest {oldest[0]} != -S creation {created[0]}"
        dm = newest[1] if modified else "-"
        results[slug] = dm
        print(
            f"{slug:45} {dates.get(slug, '?'):11} {len(commits):<7} "
            f"{newest[1] + ' / ' + newest[2] if newest else 'none'}{flag}"
        )
        print(f"{'':45} {'':11} {'':7} dateModified: {dm}")

    print()
    print("JSON-imported posts (history lives in the JSON file):")
    for slug, path in [
        ("room-cleanup-before-after-make-ready-guide", "frontend/src/data/roomCleanupPost.json"),
        ("fall-cleanup-austin-rental-properties", "frontend/src/data/fallCleanupPost.json"),
    ]:
        commits = log_file(path)
        newest = commits[0] if commits else None
        modified = len(commits) > 1
        dm = newest[1] if modified else "-"
        results[slug] = dm
        print(
            f"{slug:45} {'':11} {len(commits):<7} "
            f"{newest[1] + ' / ' + newest[2] if newest else 'none'}"
        )
        print(f"{'':45} {'':11} {'':7} dateModified: {dm}")

    print()
    print("dateModified assignments (for blog.js):")
    for slug, dm in results.items():
        if dm != "-":
            print(f"  {slug}: {dm}")


if __name__ == "__main__":
    main()
