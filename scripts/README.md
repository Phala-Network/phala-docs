# Documentation Generation Scripts

## CLI Reference Generator

Generates MDX documentation files from `phala --help` output. This ensures the CLI reference documentation stays in sync with the actual CLI.

### Usage

From the repository root:

```bash
node scripts/generate-cli-docs.js
```

### What it does

1. Runs `phala --help` to discover all CLI commands (or `npx phala --help` if `phala` is not installed)
2. For each command, runs `phala <command> --help` to get detailed information
3. Parses the help output to extract:
   - Command description and usage syntax
   - Options with their flags and descriptions
   - Subcommands with status indicators (Deprecated, Unstable)
   - Command examples
   - Arguments and pass-through options
4. Generates MDX files in `phala-cloud/phala-cloud-cli/`
5. Updates `docs.json` navigation with the correct page order

Global options are not repeated on each page. They are documented once, under "Global Flags" in `overview.mdx`, and every generated page links there.

### Output files

The script writes one page per command, `phala-cloud/phala-cloud-cli/<command>.mdx`, and one page per subcommand, `phala-cloud/phala-cloud-cli/<command>/<subcommand>.mdx`. Subcommands one level deeper, such as `phala cvms draft apply`, are not generated; document them by hand on the parent page.

### Pages the script leaves alone

Three lists at the top of `generate-cli-docs.js` control this:

- `PRESERVE_FILES`: manually edited pages. The script never overwrites them, so compare them with `--help` yourself after a CLI release. Add a page here before you edit it by hand.
- `SKIP_COMMANDS`: commands that get no page.
- `SINGLE_PAGE_COMMANDS`: commands whose subcommands are documented on the parent page.

### When to run

Run this script when:

- The Phala CLI is updated with new commands or options
- Command descriptions or examples change
- You want to ensure docs match the current CLI version

### Requirements

- Node.js
- The released `phala` CLI. Check `phala --version` first: a beta or development build adds commands that are not released.
