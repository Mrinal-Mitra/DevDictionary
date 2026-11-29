# DevDictionary

DevDictionary is a static, browser-only learning library. It has two pages:

- `index.html` is the animated landing page and topic launcher.
- `dictionary.html` is the learning application, including its sidebar, search, article viewer, theme controls, and 3D background.

No build system, database, account, or API server is required. The site uses JavaScript modules, so it must be served by a local web server rather than opened through `file://`.

## Quick start

On Linux, macOS, or Windows with Python 3:

```bash
cd /path/to/DevDictionary
python3 -m http.server 4173
```

Open `http://localhost:4173/index.html` for the landing page or `http://localhost:4173/dictionary.html` for the library.

## Documentation

- [CODEBASE_GUIDE.md](./CODEBASE_GUIDE.md) — architecture, editing workflows, file-by-file reference, CSS variables, JavaScript functions, and customization recipes.
- [data/topics/README.md](./data/topics/README.md) — short checklist for adding topic data and article fragments.
- [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) — third-party libraries and font information.
- [LICENSE](./LICENSE) — repository software license.

## Fast content update

1. Create an article fragment under `data/topics/<language-id>/<folder>/index.html`.
2. Add or update an entry in `data/topics/<language-id>/tree.js`.
3. If the language is new, register it in `data/languages/technologies.js` or `data/languages/python.js`, and add it to `data/registry.js`.
4. Reload the page through the local web server.

Use the guides above for exact examples and field requirements.
