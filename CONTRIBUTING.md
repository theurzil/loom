# Contributing a form

Find a museum object, academic publication or institutional catalogue. Record its URL, page or accession number, and documented region. Separate observations about geometry from interpretations. Identify uncertain meanings and origins as unknown.

Draw an original vector study in public/symbols under its material or writing category. Use an 88 by 88 viewBox, currentColor and a default stroke width of 2 where appropriate. Preserve significant proportions. Exclude scripts, external resources and raster images.

Add one record in src/data/motifs.ts (Chaouia forms live in chaouia.ts, Tuareg forms in tuareg.ts and letters in letters.ts) with a unique stable identifier. Choose Letter for a writing character, Symbol for a standalone motif and Pattern for a repeating arrangement. Record the source, certainty and any documented local name.

Include a reference image only with permission or a compatible licence. Record the creator, licence, attribution and source separately. Code licensing does not grant rights to museum photography.

What you contribute is shared under the same terms as the rest: symbols and records under the [Loom Symbols License](LICENSE), website code under MIT, at the end of the same file.

Before submission, check the SVG parses, the ID is unique, all required metadata is present, and the file path resolves. Compare the preview with the reference and explain simplifications. Run pnpm test and pnpm build. Request review of the geometry, cultural evidence and licensing.

## Commits and releases

Use [Conventional Commits](https://www.conventionalcommits.org). `fix:` bumps the patch version, `feat:` bumps the minor version, and `feat!:` marks a breaking change. Until 1.0.0, breaking changes bump the minor version too. Other types, such as `docs:` and `ci:`, do not trigger a release.

release-please keeps a release pull request open with the next version and changelog. Merging it updates both package.json files, creates the tag and publishes the GitHub release. The site and @loom-icons/core share one version, because the package is built from the same symbols. The same workflow then publishes the new version to npm, so merge it only when you are ready to ship.
