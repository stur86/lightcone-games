# Lightcone Games

Run these commands from the repository root with Bun and Python 3 installed.

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:8000 and refresh after editing the files in `site/`.

`bun run build` copies Tom Select's browser script and licence from the installed
package into `site/vendor/tom-select/`. Run it after dependency changes.
The generated files are ignored by Git. Commit `package.json` and `bun.lock`
together. GitHub Actions builds the dependency assets before publishing `site/`.
