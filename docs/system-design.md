# System design

## Product and audience

This is Mohammed Wasfi's personal CV and work journal. It should quickly explain who he is, the systems and IT work he handles, and how a prospective client can contact him. The site is a static, bilingual portfolio for GitHub Pages. It has no backend and no company-style service funnel.

## Visual direction

Use a restrained editorial CV style: dark charcoal surfaces, muted sage for hierarchy, and a small lime accent for interactive cues. Layout stays open and readable, with thin separators and square corners. Avoid decorative dashboard UI, gradients without meaning, excessive cards, or claims that imply a large agency.

## Color tokens

| Token | Dark | Light | Use |
| --- | --- | --- | --- |
| Page background | `#151918` | `#f5f7f3` | Main canvas |
| Surface | `#1d2420` | `#ffffff` | Contact and cards |
| Raised surface | `#232c26` | `#e9eee9` | Hover and secondary controls |
| Main text | `#e5e9e5` | `#252c28` | Headings and body copy |
| Muted text | `#a5aea8` | `#616b64` | Supporting copy |
| Divider | `#303a34` | `#dce3dc` | Rules and borders |
| Sage | `#a6b9aa` | `#526b5d` | Labels and emphasis |
| Lime | `#d2e36e` | `#526b5d` | Theme icon and focus |
| Primary action | `#61786b` | `#526b5d` | Main button |

The active theme is stored in `localStorage`. On first visit, the browser's preferred color scheme is used. A sun or crescent icon indicates the available theme action; the control keeps an accessible label for assistive technology.

## Typography

- **Manrope:** English display headings and selected project titles.
- **DM Sans:** English body copy, navigation and interface labels.
- **Noto Kufi Arabic:** Arabic headings and body copy on RTL pages.
- Body text: `16px / 1.65` by default; supporting metadata: `11–13px`.
- Hero title: responsive `clamp`, with a smaller mobile scale and safe wrapping.
- Avoid all-caps styling for Arabic; use uppercase labels only on English metadata.

## Layout and spacing

- Main navigation and journal content: maximum width `1160px`.
- CV content and contact: maximum width `1100px`.
- Article reading column: maximum width `920px`, with body text capped at `760px`.
- CV sections use a `220px` label rail and a flexible content column on wide screens; they stack on narrow screens.
- Spacing scale: `4, 8, 12, 16, 24, 32, 48, 64px`.
- Standard page gutter: `30px` desktop, `24px` tablet, `20px` mobile.
- Dividers use one-pixel lines. Cards use minimal corner radius and no heavy shadows.

## Responsive behavior

- Above `900px`: two-column CV hero and three-column Journal cards.
- At `900px` and below: the portrait moves above the CV text; Journal cards become two columns.
- At `800px` and below: the header keeps a compact brand and controls row; navigation opens as a side drawer with an overlay.
- At `650px` and below: CV sections and Journal cards become one column.
- The portrait uses a square crop with top alignment so the face and upper body remain the focus.
- Long Arabic and English text must wrap inside cards and contact details; the page must not gain horizontal overflow.

## Page structure

1. **CV home:** identity and portrait, profile, expertise, experience, selected projects, education, contact.
2. **Journal:** one mixed list of projects and articles, filterable by type and subject.
3. **Project detail:** one reusable layout populated by a project ID, with a cover, summary, role and outcome.
4. **Article detail:** one separate HTML file per article in `posts/`, with bilingual pages kept separate.

Navigation stays consistent across the CV, Journal, project pages and articles. Use clear page links; do not label the portfolio as a separate company site. Article links return to the Journal, and article language links go to the matching translation.

## Editable content and files

- `content/en.json` and `content/ar.json` are the editable CV data blocks. Each file groups `hero`, `profile`, `skills`, `experience`, `projects`, `education`, `contact` and `footer`. `content/project-details.json` stores the bilingual project detail copy.
- The CV renderer uses the JSON files when served over HTTP. Embedded JSON in `index.html` and `index-ar.html` provides an offline `file://` preview snapshot. Project detail pages load their bilingual copy from `content/project-details.json`.
- `posts/` contains individual article pages, a reusable article template and instructions for adding each post to the Journal list. A GitHub Actions workflow scans these HTML pages and updates `content/journal-posts.json`; the Journal renders matching language pages from that manifest.
- `assets/` stores the portrait and generated project covers. `assets/projects/` stores project imagery.
- `styles/` defines shared layout, theme controls, portrait, Journal and responsive details. `scripts/` handles theme preference, JSON rendering, filtering and project details.

## Accessibility and interaction

- Keep keyboard focus visible with a high-contrast outline.
- Theme control has an accessible name and pressed state, though its visual label is icon-only.
- Images need descriptive `alt` text; decorative cover art can use empty alt text where appropriate.
- All filter controls remain keyboard buttons, and filtered cards are hidden from the accessibility tree.
- Respect reduced-motion preferences.
- Keep links descriptive and give navigation a visible current-page state.

## Content rules

- Use first-person professional language and describe actual work rather than an agency offer.
- Separate responsibilities from measurable outcomes. Keep metrics only when their scope is clear.
- Keep profile summaries concise and project detail pages structured around context, contribution and outcome.
- Publish articles as separate files and add a Journal card only after the article page exists.

## Icons

Contact and action icons use inline SVG paths and inherit the active theme color without an icon font or UI framework. The Bootstrap Icons license is kept under `assets/icons/`.

## Search and AI crawler access

- `robots.txt` allows major search and answer crawlers and blocks the separate GPTBot and ClaudeBot training crawlers.
- `sitemap.xml` lists the CV, Journal, articles and project pages. The Journal workflow regenerates it when articles are added and notifies IndexNow.
- `llms.txt` gives a concise machine-readable profile; it is supplementary and not a Google ranking signal.
- English and Arabic profile/contact text is available in a no-JavaScript fallback as well as structured data.