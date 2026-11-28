#!/usr/bin/env python3
"""Browser check for Dr. Raceanu Ana Georgiana's website.

Starts a local static HTTP server on an ephemeral port (unless a URL is passed
on the command line) and verifies zero console/network errors, uniform desktop
folio sheet height, chapter page-turning, keyboard navigation, and mobile layout.
"""

from __future__ import annotations

import contextlib
import functools
import http.server
import pathlib
import socketserver
import sys
import threading
from playwright.sync_api import sync_playwright

CHAPTERS = ["acasa", "despre", "preventie", "servicii", "articole", "contact"]


@contextlib.contextmanager
def serve_site(directory: pathlib.Path):
    class QuietServer(socketserver.TCPServer):
        allow_reuse_address = True

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, format: str, *args: object) -> None:
            pass

    handler = functools.partial(QuietHandler, directory=str(directory))
    with QuietServer(("127.0.0.1", 0), handler) as httpd:
        port = httpd.server_address[1]
        thread = threading.Thread(target=httpd.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{port}"
        finally:
            httpd.shutdown()


def run_checks(base_url: str) -> None:
    errors: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch()

        # 1. Desktop checks (1440 x 920)
        page = browser.new_page(viewport={"width": 1440, "height": 920})
        page.on("pageerror", lambda exc: errors.append(f"pageerror: {exc}"))
        page.on("console", lambda msg: errors.append(f"console.{msg.type}: {msg.text}") if msg.type == "error" else None)
        page.on("response", lambda res: errors.append(f"HTTP {res.status}: {res.url}") if res.status >= 400 else None)

        page.goto(f"{base_url}/", wait_until="networkidle")

        heights = page.evaluate(
            """() => [...document.querySelectorAll('.leaf')].map(el => Math.round(el.getBoundingClientRect().height))"""
        )
        assert len(heights) == 6, f"Expected 6 chapters, found {len(heights)}"
        assert len(set(heights)) == 1, f"Desktop chapter heights should be uniform, got {heights}"

        overflow = page.evaluate("() => document.documentElement.scrollWidth > document.documentElement.clientWidth")
        assert not overflow, "Horizontal overflow detected on desktop"

        # Turn through every chapter via tabs
        for slug in CHAPTERS[1:]:
            page.click(f'.tab[href="#{slug}"]')
            page.wait_for_selector(".folio:not([data-turning])")
            is_open = page.evaluate(f"() => document.getElementById('{slug}').classList.contains('is-open')")
            assert is_open, f"Expected #{slug} to be open"

        # Keyboard ArrowLeft turns back from #contact to #articole
        page.keyboard.press("ArrowLeft")
        page.wait_for_selector(".folio:not([data-turning])")
        assert page.url.endswith("#articole"), f"Expected #articole after ArrowLeft, got {page.url}"

        # 2. Mobile checks (390 x 844) + deep link to sub-anchor #pregatire
        mob = browser.new_page(viewport={"width": 390, "height": 844})
        mob.on("pageerror", lambda exc: errors.append(f"mobile pageerror: {exc}"))
        mob.goto(f"{base_url}/#pregatire", wait_until="networkidle")
        servicii_open = mob.evaluate("() => document.getElementById('servicii').classList.contains('is-open')")
        assert servicii_open, "Deep link #pregatire should open #servicii chapter"
        mob_overflow = mob.evaluate("() => document.documentElement.scrollWidth > document.documentElement.clientWidth")
        assert not mob_overflow, "Horizontal overflow detected on mobile"

        browser.close()

    assert not errors, "Browser errors:\n" + "\n".join(errors)
    print(f"OK: 6 chapters verified, uniform desktop height={heights[0]}px, mobile & deep-links clean, 0 errors.")


def main() -> None:
    site_dir = pathlib.Path(__file__).resolve().parents[1]
    if len(sys.argv) > 1:
        run_checks(sys.argv[1].rstrip("/"))
    else:
        with serve_site(site_dir) as url:
            run_checks(url)


if __name__ == "__main__":
    main()
