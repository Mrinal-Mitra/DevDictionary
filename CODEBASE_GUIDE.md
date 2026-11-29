# DevDictionary Codebase Guide

This guide explains the project for people who are not familiar with JavaScript, CSS, or static website architecture. It focuses on safe changes that do not require an AI assistant.

## 1. How the project works

DevDictionary is a static website. A browser loads HTML, CSS, and JavaScript; it does not require a backend.

The two entry pages are:

- `index.html`: landing page, topic cards, animated hero, and playground.
- `dictionary.html`: topic library, sidebar, search palette, article view, previous/next navigation, and responsive layout.

The dictionary application uses a hash route. For example:

```text
dictionary.html#/java-oop-encapsulation
```

The text after `#/` is a topic ID. `assets/js/app.js` finds that ID in the topic registry and fetches the matching HTML fragment.

## 2. Run locally

From the repository root:

```bash
python3 -m http.server 4173
```

Then open:

- `http://localhost:4173/index.html`
- `http://localhost:4173/dictionary.html`

Do not open HTML files directly in the browser. JavaScript modules and `fetch()` requests do not work reliably under `file://`.

## 3. Repository map

```text
index.html                 Landing page and its inline CSS/JavaScript
dictionary.html            Learning application shell
assets/css/tokens.css      Shared colors, fonts, themes, and global elements
assets/css/layout.css      Header, sidebar, stage, article layout, table of contents
assets/css/components.css  Buttons, cards, code blocks, footer, search palette
assets/js/app.js           Dictionary routing, sidebar, topic loading, search
assets/js/canvas3d.js      Animated dictionary background canvas
assets/js/highlighter.js   Small code syntax highlighter
data/registry.js           Builds the final language list used by the application
data/languages/*.js        Language metadata and theme configuration
data/topics/<id>/tree.js   Topic hierarchy and topic metadata
data/topics/<id>/*/*.html  Article fragments fetched by app.js
backups/homepage.html      Historical landing-page backup
THIRD_PARTY_NOTICES.md     Third-party license and attribution notices
LICENSE                    Repository license
```

## 4. Add a topic to an existing language

Example: add a Java “Exceptions” lesson.

### Step 1: Create the article folder

Create:

```text
data/topics/java/exceptions/index.html
```

Use only article markup. Do not copy `<!doctype html>`, `<html>`, `<head>`, or `<body>` into this fragment.

Recommended content:

```html
<h2>Java Exceptions</h2>
<p>Exceptions represent error conditions that the calling code may handle.</p>

<h2>Checked and Unchecked Exceptions</h2>
<p>Explain the difference and when to use each kind.</p>

<div class="codeblock" data-lang="java"><pre><code>try {
  throw new IllegalArgumentException("Invalid input");
} catch (IllegalArgumentException error) {
  System.out.println(error.getMessage());
}</code></pre></div>
```

Supported article elements:

- `<h2>` creates an entry in the “On this page” table of contents.
- `<p>` creates a paragraph.
- `<ul>` and `<li>` create lists.
- `<code>` creates inline code.
- `<div class="codeblock" data-lang="java"><pre><code>…</code></pre></div>` creates a syntax-highlighted code block with a Copy button.

For HTML, XML, or other characters inside code, escape them:

```text
< becomes &lt;
> becomes &gt;
& becomes &amp;
```

### Step 2: Add the topic to the tree

Open `data/topics/java/tree.js` and add an object:

```js
{
  id: "java-exceptions",
  title: "Exceptions",
  navTitle: "Exceptions",
  difficulty: "Beginner",
  minutes: 4,
  tags: ["exceptions", "error handling", "java"],
  description: "Handling and designing errors with Java exceptions.",
  page: "exceptions/index.html"
}
```

Add it to the appropriate array level. It can be placed at the root or inside another topic’s `children` array.

### Step 3: Reload

Open:

```text
http://localhost:4173/dictionary.html#/java-exceptions
```

The sidebar, search, breadcrumb, sub-module cards, previous/next pager, and table of contents update automatically from the registry.

If the article does not load, check:

- The `id` is unique.
- The `page` path is relative to `data/topics/java/`.
- Folder and file names match exactly.
- The server is running.
- JavaScript has no syntax errors.

## 5. Add a nested module

The Java Object-Oriented Programming section demonstrates nested topics.

```js
{
  id: "java-oop",
  title: "Object-Oriented Programming",
  difficulty: "Core",
  minutes: 5,
  tags: ["oop", "architecture"],
  description: "Object-oriented design fundamentals.",
  page: "oop/index.html",
  children: [
    {
      id: "java-oop-exceptions",
      title: "Exceptions",
      difficulty: "Beginner",
      minutes: 4,
      tags: ["exceptions"],
      description: "Handling Java error conditions.",
      page: "oop/exceptions/index.html"
    }
  ]
}
```

`ancestors` are calculated automatically. Breadcrumbs become:

```text
Java / Object-Oriented Programming / Exceptions
```

## 6. Add a completely new language or technology

### Step 1: Create the topic files

```text
data/topics/go/
├── tree.js
└── overview/
    └── index.html
```

Create `tree.js`:

```js
export default [
  {
    id: "go-overview",
    title: "Go",
    navTitle: "Overview",
    difficulty: "Beginner",
    minutes: 3,
    tags: ["language", "concurrency"],
    description: "A short introduction to Go.",
    page: "overview/index.html"
  }
];
```

Create the overview fragment with `<h2>` and `<p>` elements.

### Step 2: Create language metadata

Add a module such as `data/languages/go.js`:

Use `mono` for the full language name shown as the background watermark, and
set `badge` to the first letter of the language name for its tree/search label.

```js
import topics from "../topics/go/tree.js";

export default {
  id: "go",
  name: "Go",
  mono: "Go",
  badge: "G",
  theme: {
    accent: "#06b6d4",
    dark: {
      bg: "#050d12",
      bgTint: "radial-gradient(circle at 75% 30%, rgba(6, 182, 212, 0.14), transparent 55%)",
      particles: ["6,182,212", "34,211,238", "129,140,248"],
      lineColor: "6,182,212",
      shape: "spiral"
    },
    light: {
      bg: "#f2fafc",
      bgTint: "radial-gradient(circle at 75% 30%, rgba(8, 145, 178, 0.12), transparent 55%)",
      particles: ["14,116,144", "8,145,178", "67,56,202"],
      lineColor: "14,116,144",
      shape: "spiral"
    }
  },
  topics
};
```

Supported 3D `shape` values include `sphere`, `cube`, `helix`, `torus`, `cone`, `cylinder`, `pyramid`, `mobius`, `trefoil`, `spiral`, `network`, `tetrahedron`, `octahedron`, `icosahedron`, `star`, and `wave`.

If a section has only its overview page, add this note until more lessons are
available:

```html
<p><strong>More detailed lessons are coming soon.</strong></p>
```

### Step 3: Register the language

Import and export it in `data/registry.js`.

```js
import go from "./languages/go.js";

export const LANGUAGES = [
  go
];
```

For an existing registry that also contains Java and Python, append `go` to the existing array, not replace existing entries.

## 7. Change landing-page topic cards

The landing page topic array begins at `index.html` around the `TOPICS` section.

Each item has this shape:

```js
{
  id: "go-overview",
  name: "Go",
  hex: "#06b6d4",
  three: 0x06b6d4,
  topics: 1,
  level: "Beginner",
  tags: ["Language", "Concurrency"],
  desc: "A short introduction to Go.",
  url: "dictionary.html#/go-overview"
}
```

- `hex` controls CSS/card colors.
- `three` controls the landing page WebGL accent and must use `0x` hexadecimal syntax.
- `topics` controls the playground label.
- `tags[0]` appears on the card metadata.
- `url` opens the matching dictionary route.

Keep the landing-page array and `data/registry.js` in sync. If an entry is missing from one, the other page will not show the same topic.

## 8. Theme and design customization

### Color tokens

`assets/css/tokens.css` defines theme variables:

| Variable | Purpose |
|---|---|
| `--bg` | Main page background |
| `--panel` | Header, sidebar, footer, and card background |
| `--panel2` | Slightly stronger control/card background |
| `--ink` | Headings and primary text |
| `--body` | Normal text |
| `--muted` | Secondary text |
| `--line` | Low-emphasis borders |
| `--line2` | Stronger borders |
| `--code-bg` | Code-block background |
| `--shadow` | Card and search-palette shadows |
| `--t-accent` | Active topic accent |
| `--t-accent-soft` | Soft accent highlight |

Change `assets/css/tokens.css` for a global style. Change `data/languages/*.js` for a single language’s accent, background, particles, or 3D shape.

### Typography

Global fonts are declared in `assets/css/tokens.css`:

```css
--font-sans: "Inter", system-ui, ...;
--font-mono: "JetBrains Mono", ...;
```

The fonts are loaded by `dictionary.html` with Google Fonts.

### Spacing and layout

- Header height: `.topbar`, around 58px in `assets/css/layout.css`.
- Sidebar width: `.shell` grid value `290px`.
- Article width: `.stage` grid value `820px`.
- Table-of-contents width: `210px`.
- Mobile breakpoint: `820px`.
- Medium breakpoint: `1120px`.

Change only the matching values first. Avoid editing multiple breakpoints until you test the mobile layout.

## 9. CSS file reference

### `tokens.css`

- Defines global and dark/light theme variables.
- Resets `box-sizing`.
- Gives `body` its font and base colors.
- Styles `#bgTint` and `#bg3d`, the fixed background layers.
- `html[data-theme="light"]` and `html[data-theme="dark"]` hold theme values.

### `layout.css`

- `#progress`: fixed reading-progress bar.
- `.topbar`: sticky header.
- `.tb-left`, `.tb-right`: header left/right groups.
- `.brand`, `.brand-dot`: logo.
- `.shell`: sidebar plus main content grid.
- `.sidebar`, `.sb-head`, `.nav-tree`: knowledge-tree panel.
- `.lang-group`, `.lang-header`, `.lang-chevron`: expandable language sections.
- `.tree-node`, `.tree-row`, `.tree-toggle`, `.nav-item`: nested topic tree.
- `.stage`: scrollable main region.
- `.page`: article container and page transition.
- `.wmark`: fixed language watermark.
- `.toc-rail`, `.toc-list`, `.toc-i`: right-side table of contents.
- Responsive rules convert the sidebar to a slide-out drawer below 820px.

### `components.css`

- `.icon-btn`, `.search-pill`: header controls.
- `.breadcrumbs`, `.meta-row`, `.chip`: article metadata.
- `.topic-title`, `.lede`: article heading and summary.
- `.landing-grid`, `.landing-card`: dictionary landing cards.
- `.article h2`, `.article p`, `.article code`: article content typography.
- `.codeblock`, `.cpy`, `.tok-*`: code blocks and syntax colors.
- `.sub-grid`, `.sub-card`: child-module cards.
- `.pager`, `.pg`: previous/next links.
- `.site-footer`: page footer.
- `.pal-*`: command-palette search dialog.
- Media queries handle tablet/mobile cards and footer layout.

## 10. JavaScript file reference

### `assets/js/app.js`

State and routing:

- `flattenTree(nodes, lang, ancestors)`: converts nested topic trees into ordered entries and a lookup map.
- `syncVisualTheme(lang)`: applies language-specific colors and canvas settings.
- `applyThemeMode(mode)`: stores and applies light/dark mode.
- `route(initial)`: reads `location.hash` and renders the landing page or topic.
- `renderLanding(scroll)`: renders the language card landing view.
- `renderTopic(id, scroll, expandTree)`: loads topic metadata and its HTML fragment.

Sidebar and article:

- `renderBranch(nodes, isNested)`: recursively generates nested sidebar markup.
- `buildSidebar()`: creates language and topic groups.
- `buildToc()`: collects `<h2>` elements and builds the table of contents.
- `decorateArticle(t)`: adds syntax highlighting and Copy buttons.
- `copyText(s)`: copies text using the modern clipboard API with a fallback.
- `pgCard(dir, t)`: generates a previous or next pager card.

Search and interaction:

- `escRe(s)`: escapes special characters for regular expressions.
- `palScore(t, q)`: prioritizes search matches.
- `renderPal(q)`, `paintPal(q)`: filter and display command-palette results.
- `openPal()`, `closePal()`, `palGo()`: open, close, and execute palette actions.

Global behavior includes keyboard shortcuts, mobile drawer opening, reading progress, and footer year setup.

### `assets/js/canvas3d.js`

- `initCanvas3D()`: initializes and returns a 3D particle controller.
- `size()`: updates canvas resolution and device-pixel ratio.
- `edgeTarget(...)`: distributes particles along polygon or polyhedron edges.
- `computeTarget(...)`: calculates a particle destination for each supported shape.
- `seed()`: creates the initial particle positions.
- `retarget()`: morphs particles into a newly selected language shape.
- `draw()`: rotates, projects, and paints particles and connecting lines.
- `loop()`: schedules the next animation frame.
- `setScene(...)`: changes theme, colors, and shape and is called from `app.js`.

Reduced-motion users receive a static frame instead of continuous animation.

### `assets/js/highlighter.js`

- `escHtml(s)`: prevents code text from being interpreted as HTML.
- `highlightCode(src, lang)`: detects keywords, strings, comments, and numbers and wraps them in syntax CSS classes.

Add a language keyword list to `KW` and add comment syntax to `HASH_LANGS` or `SLASH_LANGS` when introducing another language.

## 11. Landing-page `index.html`

`index.html` contains both CSS and JavaScript inline. The major CSS sections are marked with comments:

- Tokens and reset
- Grain and cursor
- Navigation and menu
- Buttons and hero
- Marquee
- Shared sections
- Topic cards
- Playground
- Path and stats
- Footer
- Responsive rules

Major JavaScript sections include:

| Section | Purpose |
|---|---|
| `TOPICS` | Landing cards and playground data |
| `heroIntro()` | Initial hero entrance animation |
| `toggleMenu()` | Opens/closes the full-screen menu |
| Smooth anchors | Scrolls internal links |
| Custom cursor | Desktop dot/ring interactions |
| Magnetic buttons | Pulls buttons toward the pointer |
| Hero 3D scene | Builds the central WebGL object |
| Playground 3D scene | Builds topic particle text |
| `sampleTextPixels()` | Converts topic names into particle points |
| `buildTopicParticles()` | Creates WebGL particles for a topic |
| `swapInfo()` | Animates topic text changes |
| `setTopic()` | Changes the selected playground topic |
| Scroll choreography | Reveals elements while scrolling |
| `tick()` | Master hero/playground animation loop |

The backup file `backups/homepage.html` is not used by the application. Treat it as historical content and avoid making it the source of new changes.

## 12. HTML article conventions

Use semantic HTML and descriptive headings:

```html
<h2>Section title</h2>
<p>One clear explanation.</p>
<ul>
  <li><strong>Term:</strong> Explanation.</li>
</ul>
```

Code block template:

```html
<div class="codeblock" data-lang="javascript"><pre><code>const value = 42;
console.log(value);</code></pre></div>
```

Use a language name supported by `highlighter.js` for the best syntax colors: Java, Python, JavaScript, TypeScript, Go, Rust, Bash, SQL, Dockerfile, YAML, Ruby, or TOML. Unknown languages still receive a plain code block.

## 13. Safe change checklist

Before editing:

1. Run `python3 -m http.server 4173`.
2. Open the page in a desktop browser and a phone-sized responsive view.
3. Keep a copy of the original value until the change is verified.

After editing content:

1. Reload `dictionary.html`.
2. Open the exact hash route for the new article.
3. Check that the sidebar entry appears.
4. Check breadcrumb and previous/next navigation.
5. Check the Copy button and table of contents.

After editing styles:

1. Test light and dark themes.
2. Test a 820px breakpoint and a 1120px breakpoint.
3. Test the mobile sidebar drawer.
4. Check that text is readable and borders remain visible.

After editing JavaScript:

1. Open the browser developer tools console.
2. Confirm that no `SyntaxError`, `TypeError`, or `404` appears.
3. Test search, theme, hash navigation, and mobile menu.

## 14. Common fixes

### “Could not load this topic”

Confirm the `page` value and folder path:

```js
page: "exceptions/index.html"
```

must correspond to:

```text
data/topics/java/exceptions/index.html
```

### A topic does not appear in search

Search uses the flattened topic tree. Confirm the topic is:

- imported through `data/topics/<id>/tree.js`,
- included in a language object,
- exported through `data/registry.js`.

### A topic route redirects unexpectedly

The route must exactly match the `id` in `tree.js`. ID values can use hyphens, but should not contain spaces or `/`.

### A style change has no effect

Check CSS specificity and load order:

```text
tokens.css
layout.css
components.css
```

Later rules can override earlier rules. Use browser developer tools to inspect the applied rule.

### A 3D shape is wrong

Check `shape` in the language theme. Supported shapes are implemented in `canvas3d.js`.
