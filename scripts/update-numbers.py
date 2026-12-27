#!/usr/bin/env python3
"""Put the current stars and downloads of all projects into docs/index.html.

.github/workflows/publish.yml runs this every day and gives it the page that was
published last. If GitHub doesn't give a number, the one from that page stays.
"""

import json
import os
import re
import sys
import time
from http.client import HTTPException
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import Request, urlopen

PAGE = Path(__file__).resolve().parents[1] / "docs" / "index.html"
API = os.environ.get("GITHUB_API_URL", "https://api.github.com")
NUMBER = re.compile(r'<a class="(stars|downloads)"(?: hidden)?([^>]* data-repo="([^"]+)"[^>]*>.*?<b>)([^<]*)')

# Seconds to wait before asking again. All numbers share them, so that a GitHub outage doesn't take forever.
pauses = [30, 10, 5, 2]


def ask(path):
    """Read from the GitHub API. Without a token, GitHub allows 60 questions an hour."""
    headers = {"Accept": "application/vnd.github.raw+json", "User-Agent": "dioss.org"}
    if os.environ.get("GITHUB_TOKEN"):
        headers["Authorization"] = "Bearer " + os.environ["GITHUB_TOKEN"]
    while True:
        try:
            with urlopen(Request(f"{API}/repos/{path}", headers=headers), timeout=15) as answer:
                return json.load(answer)
        except (OSError, HTTPException, ValueError) as error:
            if not pauses or getattr(error, "code", None) == 404:
                raise
        time.sleep(pauses.pop())


def stars(project):
    return f"{ask(project)['stargazers_count']:,}"


def downloads(project):
    """The same number as on the badge in the README, for projects that have one."""
    try:
        # Projects with container images count them for that badge, and save the number on their branch "badges".
        return ask(f"{project}/contents/downloads.json?ref=badges")["message"]
    except HTTPError as error:
        if error.code != 404:
            raise
    # All others: the files of all releases together.
    count = page = 0
    while releases := ask(f"{project}/releases?per_page=100&page={(page := page + 1)}"):
        count += sum(file["download_count"] for release in releases for file in release["assets"])
    for size, letter in (1_000_000, "M"), (1_000, "K"):
        if count >= size:
            return f"{count / size:.1f}".replace(".0", "") + letter
    return str(count)


def main():
    published = {}
    if len(sys.argv) > 1:
        published = {(kind, project): number for kind, _, project, number in NUMBER.findall(Path(sys.argv[1]).read_text())}
    failed = []

    def update(found):
        kind, middle, project, number = found.groups()
        try:
            new = {"stars": stars, "downloads": downloads}[kind](project)
            if not re.fullmatch(r"\d[\d.,]*[KMB]?", new) or (kind == "downloads" and new == "0"):
                raise ValueError(f"{new!r} can't be right")
            number = new
        except Exception as error:
            number = published.get((kind, project), number)
            failed.append(project)
            print(f"::error::No {kind} for {project}, {number} stays: {error}")
        print(f"{number:>7} {kind:9} {project}")
        hidden = " hidden" if number == "0" else ""
        return f'<a class="{kind}"{hidden}{middle}{number}'

    PAGE.write_text(NUMBER.sub(update, PAGE.read_text()))
    sys.exit(1 if failed else 0)


if __name__ == "__main__":
    main()
