# Mohammed Wasfi — Personal Website

Bilingual static CV and project journal. The site uses plain HTML, CSS and JavaScript, with no backend, package manager or site build step.

## Pages

- `index.html` — English CV
- `index-ar.html` — Arabic CV
- `blog.html` — English projects and articles
- `blog-ar.html` — Arabic projects and articles
- `journal-entry.html` — reusable project detail page

The page files stay in the repository root so GitHub Pages can serve the existing URLs directly.

## Project layout

- `assets/` — portrait, company and platform logos, project covers and icon license.
- `content/` — editable CV and project detail data, plus the generated Journal article index.
- `downloads/` — downloadable CV PDF.
- `posts/` — individual article pages and the article template.
- `scripts/` — CV rendering, theme and navigation, Journal filtering, project detail and motion.
- `styles/` — shared layout, theme, controls, responsive details and Journal styles.
- `.github/` — workflow and script that refresh the Journal article index.
- `docs/system-design.md` — design and implementation reference.
- `docs/deployment.md` — GitHub Pages and Hostinger DNS setup.
- `CNAME` — custom domain for GitHub Pages.

## Preview

Open the project with VS Code Live Server or another local static server. The CV pages also contain embedded content for direct `file://` previews. Journal article listings need HTTP so the browser can load JSON.

## Publish on GitHub Pages

Push the contents of this folder to the repository root and enable GitHub Pages for the `main` or `master` branch. The included GitHub Actions workflow updates `content/journal-posts.json` when an article HTML file changes under `posts/`. Allow repository contents read and write access under **Settings → Actions → General → Workflow permissions**.


## Search indexing

The site exposes robots.txt and sitemap.xml. Search crawlers for Google, Bing, ChatGPT, Perplexity and Claude are allowed; the separate GPTBot and ClaudeBot model-training crawlers are blocked. The Journal workflow refreshes the sitemap and notifies IndexNow when you publish an article or update project data. The public IndexNow key file is a verification file, not a password. After publishing the domain, verify mwasfi.com in Google Search Console and Bing Webmaster Tools, then submit https://mwasfi.com/sitemap.xml. Search engines decide when and where pages appear; indexing and ranking are not guaranteed.

## Update the CV

Edit `content/en.json` and `content/ar.json`. The matching `index.html` files contain embedded snapshots only for direct offline preview; keep those snapshots in sync when changing the JSON.

## Publish an article

1. Copy `posts/ARTICLE-TEMPLATE.html` into `posts/` and give it a clear filename.
2. Add the title, summary, language, category and tags in the article metadata, then write the article.
3. Optionally add a cover image under `posts/images/` and reference it from the article.
4. Push the article to GitHub. The workflow adds it to the Journal automatically.

