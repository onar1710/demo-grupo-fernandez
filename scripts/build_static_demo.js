const fs = require("node:fs/promises");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const dist = path.join(root, "dist");
const pages = [
  "index.html",
  "about.html",
  "contact.html",
  "product.html",
  "product-details.html",
  "blog.html",
  "blog-filtros.html",
  "blog-grupo-fernandez.html",
  "service.html",
];
const publishedPages = new Set(pages);
const formPattern = /(<form\b[^>]*>)(.*?)(<\/form\s*>)/gis;
const linkPattern = /(?<prefix>\bhref\s*=\s*)(?<quote>["'])(?<url>[^"']+)\k<quote>/gi;
const formAttributesPattern =
  /\s+(?:action|method|m\$od)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi;

function makeFormStatic(_match, opening, content, closing) {
  opening = opening.replace(formAttributesPattern, "");
  if (!/\bonsubmit=/i.test(opening)) {
    opening = opening.replace(/>$/, ' onsubmit="return false;">');
  }

  let submitCount = 0;
  content = content.replace(
    /(<button\b[^>]*?\btype\s*=\s*)(["'])submit\2/gi,
    (_button, prefix, quote) => {
      submitCount += 1;
      return `${prefix}${quote}button${quote}`;
    },
  );
  content = content.replace(
    /(<input\b[^>]*?\btype\s*=\s*)(["'])submit\2/gi,
    (_input, prefix, quote) => {
      submitCount += 1;
      return `${prefix}${quote}button${quote}`;
    },
  );

  if (submitCount) {
    const note =
      '<p class="demo-form-note" role="note">Formulario de demostración: no envía información.</p>';
    content = content.replace(
      /<(?:button|input)\b[^>]*\btype\s*=\s*(["'])button\1/i,
      (control) => note + control,
    );
  }

  return opening + content + closing;
}

function keepPublishedPageLinks(match, prefix, quote, url) {
  const isLocalPage = /^(?:\.\/)?[\w-]+\.html(?:[?#].*)?$/i.test(url);
  const pageName = url.replace(/^\.\//, "").split(/[?#]/, 1)[0].toLowerCase();

  return isLocalPage && !publishedPages.has(pageName)
    ? `${prefix}${quote}#${quote}`
    : match;
}

function hasUnpublishedLocalPageLink(html) {
  return [...html.matchAll(linkPattern)].some((match) => {
    const url = match.groups.url;
    const isLocalPage = /^(?:\.\/)?[\w-]+\.html(?:[?#].*)?$/i.test(url);
    const pageName = url.replace(/^\.\//, "").split(/[?#]/, 1)[0].toLowerCase();
    return isLocalPage && !publishedPages.has(pageName);
  });
}

async function main() {
  await fs.rm(dist, { recursive: true, force: true });
  await fs.mkdir(dist, { recursive: true });
  await fs.cp(path.join(root, "assets"), path.join(dist, "assets"), {
    recursive: true,
  });
  await fs.writeFile(path.join(dist, ".nojekyll"), "");

  for (const page of pages) {
    let html = await fs.readFile(path.join(root, page), "utf8");
    html = html.replace(
      /\s*<link\s+rel=["']manifest["']\s+href=["']\/manifest\.json["']\s*\/?>/gi,
      "",
    );
    html = html.replace(formPattern, makeFormStatic);
    html = html.replace(linkPattern, keepPublishedPageLinks);

    if (html.includes("contact-form.php") || html.includes("/manifest.json")) {
      throw new Error(`${page} still has a server-only reference.`);
    }
    if (hasUnpublishedLocalPageLink(html)) {
      throw new Error(`${page} still links to an unpublished HTML page.`);
    }

    await fs.writeFile(path.join(dist, page), html, "utf8");
  }

  const stylesheet = path.join(dist, "assets", "css", "main.css");
  await fs.appendFile(
    stylesheet,
    "\n.demo-form-note {\n" +
      "  color: #5f6b7a;\n" +
      "  font-size: 14px;\n" +
      "  line-height: 20px;\n" +
      "  margin: 0 0 12px;\n" +
      "}\n",
    "utf8",
  );
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
