import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { site } from "./src/data/siteConfig";
import { p } from "./src/data/profile";
import { photos } from "./src/data/gallery";
import { events } from "./src/data/events";
import { posts } from "./src/content/blog";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
const base = (
  site.url ||
  process.env.CF_PAGES_URL ||
  "http://localhost:5173"
).replace(/\/$/, "");
const pages = [
  { path: "", title: site.title, image: p.hero[0] },
  ...events.map((e) => ({
    path: "su-kien/" + e.slug,
    title: e.title,
    image: e.cover,
  })),
  ...posts.map((e) => ({ ...e, path: "blog/" + e.slug })),
  ...(posts.length
    ? [{ path: "blog", title: "Nhật ký sân khấu", image: p.portrait }]
    : []),
];
function head(page = pages[0]) {
  const url = base + "/" + page.path;
  const title = page.title
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
  return `<title>${title}</title><meta name="description" content="${site.description}"><meta property="og:title" content="${title}"><meta property="og:type" content="website"><meta property="og:description" content="${site.description}"><meta property="og:image" content="${base + photos[page.image].src}"><meta property="og:url" content="${url}"><link rel="canonical" href="${url}"><script type="application/ld+json">${JSON.stringify(
    [
      {
        "@context": "https://schema.org",
        "@type": "Person",
        name: p.name,
        alternateName: p.brand,
        url: base,
        image: base + photos[p.portrait].src,
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: site.title,
        url: base,
      },
    ],
  )}</script>`;
}
export default defineConfig({
  plugins: [
    tailwind(),
    {
      name: "seo",
      transformIndexHtml: (html) => html.replace("</head>", head() + "</head>"),
      closeBundle() {
        if (!process.argv.includes("build")) return;
        const html = readFileSync("dist/index.html", "utf8");
        for (const page of pages.slice(1)) {
          mkdirSync("dist/" + page.path, { recursive: true });
          writeFileSync(
            "dist/" + page.path + "/index.html",
            html.replace(/<title>.*?<\/script>/s, head(page)),
          );
        }
        writeFileSync(
          "dist/robots.txt",
          "User-agent: *\nAllow: /\nSitemap: " + base + "/sitemap.xml",
        );
        writeFileSync(
          "dist/sitemap.xml",
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            pages
              .map((e) => "<url><loc>" + base + "/" + e.path + "</loc></url>")
              .join("") +
            "</urlset>",
        );
      },
    },
  ],
});
