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

## Licensing

- Website code, build scripts and deployment configuration — [MIT](https://opensource.org/license/mit)
- Original website prose and game images — [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)
- Lightcone Games branding, including the animated logo — all rights reserved
- Games and third-party dependencies — their respective licences

See [LICENSE](LICENSE) for the full scope and suggested attribution.
