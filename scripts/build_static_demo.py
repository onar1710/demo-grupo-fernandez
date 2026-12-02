from pathlib import Path
import re
import shutil


ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "dist"
PAGE = "index.html"
FORM_PATTERN = re.compile(r"(<form\b[^>]*>)(.*?)(</form\s*>)", re.IGNORECASE | re.DOTALL)
LINK_PATTERN = re.compile(
    r"(?P<prefix>\bhref\s*=\s*)(?P<quote>[\"'])(?P<url>[^\"']+)(?P=quote)",
    re.IGNORECASE,
)
SUBMIT_PATTERN = re.compile(
    r"(<button\b[^>]*?\btype\s*=\s*)([\"'])submit\2",
    re.IGNORECASE,
)
INPUT_SUBMIT_PATTERN = re.compile(
    r"(<input\b[^>]*?\btype\s*=\s*)([\"'])submit\2",
    re.IGNORECASE,
)
FORM_ATTRIBUTES_PATTERN = re.compile(
    r"\s+(?:action|method|m\$od)\s*=\s*(?:\"[^\"]*\"|'[^']*'|[^\s>]+)",
    re.IGNORECASE,
)


def make_form_static(match):
    opening, content, closing = match.groups()
    opening = FORM_ATTRIBUTES_PATTERN.sub("", opening)
    if "onsubmit=" not in opening.lower():
        opening = opening[:-1] + ' onsubmit="return false;">'

    content, buttons = SUBMIT_PATTERN.subn(r'\1\2button\2', content)
    content, inputs = INPUT_SUBMIT_PATTERN.subn(r'\1\2button\2', content)
    if buttons or inputs:
        note = (
            '<p class="demo-form-note" role="note">'
            "Formulario de demostración: no envía información."
            "</p>"
        )
        submit_control = re.search(
            r"<(?:button|input)\b[^>]*\btype\s*=\s*([\"'])button\1",
            content,
            re.IGNORECASE,
        )
        if submit_control:
            content = content[: submit_control.start()] + note + content[submit_control.start() :]

    return opening + content + closing


def keep_links_on_home(match):
    url = match.group("url")
    local_page = re.fullmatch(r"(?:\./)?[\w-]+\.html(?:[?#].*)?", url, re.IGNORECASE)
    if local_page and url.rsplit("/", 1)[-1].split("#", 1)[0].split("?", 1)[0].lower() != "index.html":
        return match.group("prefix") + match.group("quote") + "#" + match.group("quote")
    return match.group(0)


def main():
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir()
    shutil.copytree(ROOT / "assets", DIST / "assets")
    (DIST / ".nojekyll").touch()

    html = (ROOT / PAGE).read_text(encoding="utf-8")
    html = re.sub(
        r"\s*<link\s+rel=[\"']manifest[\"']\s+href=[\"']/manifest\.json[\"']\s*/?>",
        "",
        html,
        flags=re.IGNORECASE,
    )
    html = FORM_PATTERN.sub(make_form_static, html)
    html = LINK_PATTERN.sub(keep_links_on_home, html)
    if "contact-form.php" in html or "/manifest.json" in html:
        raise RuntimeError(f"Static output still has a server-only reference: {PAGE}")
    remaining_page_links = [
        match.group("url")
        for match in LINK_PATTERN.finditer(html)
        if re.fullmatch(r"(?:\./)?[\w-]+\.html(?:[?#].*)?", match.group("url"), re.IGNORECASE)
        and match.group("url").rsplit("/", 1)[-1].split("#", 1)[0].split("?", 1)[0].lower()
        != "index.html"
    ]
    if remaining_page_links:
        raise RuntimeError(f"Static output contains a link to another page: {PAGE}")
    (DIST / PAGE).write_text(html, encoding="utf-8")

    stylesheet = DIST / "assets" / "css" / "style.css"
    with stylesheet.open("a", encoding="utf-8") as css:
        css.write(
            "\n.demo-form-note {\n"
            "  color: #5f6b7a;\n"
            "  font-size: 14px;\n"
            "  line-height: 20px;\n"
            "  margin: 0 0 12px;\n"
            "}\n"
        )


if __name__ == "__main__":
    main()
