# Adding topics

For the full project guide, including architecture, CSS, JavaScript, themes,
and troubleshooting, read `../../CODEBASE_GUIDE.md`.

## Source and contribution provenance

Topic articles and code examples must be original or include the source and
license in the article or in a nearby source comment. Do not copy substantial
text or code from external documentation, books, articles, or repositories
without preserving attribution and compatible license terms.

Each standalone technology section has a manifest at `data/topics/<technology-id>/tree.js` and an HTML fragment per lesson. The shell fetches that fragment into the middle of the page, so the URL stays `#/<topic-id>` and the theme/sidebar stay untouched.

Serve the folder over HTTP (for example `python3 -m http.server`); browsers block `fetch()` on `file://`. The landing page is `index.html`; the dictionary shell lives at `dictionary.html`.

## Add a topic

1. Create `data/topics/<language-id>/<topic-slug>/index.html`. Put only the article body (`<h2>`, `<p>`, `.codeblock`, etc.).
2. Add a node to that language's `tree.js`:

```js
{
  id: "unique-topic-id",
  title: "Topic title",
  difficulty: "Beginner",
  minutes: 3,
  tags: ["tag"],
  description: "One-line summary.",
  page: "<topic-slug>/index.html",
  children: []
}
```

3. Reload. The sidebar, search, breadcrumbs, pager, and TOC update automatically.

## Nesting

Nest by adding `children` and mirroring the folders:

```text
data/topics/java/
├── tree.js
└── oop/
    ├── index.html
    ├── encapsulation/
    │   ├── index.html
    │   └── records/
    │       └── index.html
    └── polymorphism/
        └── index.html
```

A child's `page` is relative to `data/topics/<language-id>/`.

## Technology sections

- `java` → `data/topics/java/tree.js`
- `spring-boot` → `data/topics/spring-boot/tree.js`
- `docker` → `data/topics/docker/tree.js`
- `aws` → `data/topics/aws/tree.js`
- `redis` → `data/topics/redis/tree.js`
- `postgresql` → `data/topics/postgresql/tree.js`
- `dsa` → `data/topics/dsa/tree.js`
- `maven` → `data/topics/maven/tree.js`
- `design-patterns` → `data/topics/design-patterns/tree.js`
- `system-design` → `data/topics/system-design/tree.js`
- `pit` → `data/topics/pit/tree.js`
- `junit` → `data/topics/junit/tree.js`
- `terraform` → `data/topics/terraform/tree.js`
- `kubernetes` → `data/topics/kubernetes/tree.js`
- `kafka` → `data/topics/kafka/tree.js`
- `python` → `data/topics/python/tree.js`

Each technology has its own expandable sidebar section and color theme. Existing Java and Python lessons remain nested under their respective sections.
