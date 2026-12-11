# Frontend skills

Repository-local design and implementation standards.

| Source | Reviewed revision | Project copy |
| --- | --- | --- |
| [Impeccable](https://github.com/pbakaus/impeccable) | [`b49177d32788`](https://github.com/pbakaus/impeccable/tree/b49177d32788f2dc585c42831d845dacf1ebed2c) | `impeccable` — primary design standard; docs-only adaptation |
| [Taste Skill](https://github.com/leonxlnx/taste-skill) | [`f6b76575f949`](https://github.com/leonxlnx/taste-skill/tree/f6b76575f949707b4e3c37cd86cb44b0b98643e8) | `taste-skill` — supplemental design review; docs-only adaptation |
| [Ponytail](https://github.com/dietrichgebert/ponytail) | [`96608e078b2d`](https://github.com/dietrichgebert/ponytail/tree/96608e078b2d5ea607c5c3b8b5a54d1c1fba6846) | `ponytail` — smallest complete implementation; main skill only |
| [Vercel Web Design Guidelines](https://github.com/vercel-labs/agent-skills) | [`5a37a6329fba`](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb) | `web-design-guidelines` only — final UI review; offline snapshot |
| [Awesome DESIGN.md](https://github.com/voltagent/awesome-design-md) | [`fcc702849322`](https://github.com/voltagent/awesome-design-md/tree/fcc70284932276d085f01ef9f83edde90b1258cb) | `awesome-design-md` — Apple, Linear, and Stripe-inspired examples; no iteration commands |
| [Screenshot to Code](https://github.com/abi/screenshot-to-code) | [`f2e5bbdd1dd5`](https://github.com/abi/screenshot-to-code/tree/f2e5bbdd1dd5d93c259548d9bccf54e2a5f06a30) | `screenshot-to-code` — local Stitch workflow; not the upstream app |

## Review scope and exclusions

Static review focused on the skill entry points, the material vendored here, and upstream launchers, hooks, or data paths that the entry points would invoke. No confirmed malicious prompt injection was identified in the material selected for installation. This is not a security certification of the entire upstream repositories or future updates.

- **Impeccable:** omitted its launcher, which can execute a local engine or download and run a release binary, along with CLI-driven playbooks, hooks, and live tools. The local guidance uses existing project and browser tools.
- **Taste Skill:** omitted the automatic Stop hook, subprocess-based finish gate, fetchers, and asset kit. Its visual guidance remains advisory and does not override the approved brief or accessibility needs.
- **Ponytail and Vercel:** no security findings in the selected upstream skill folders. Ponytail's coding guidance is scoped to this project. Vercel's upstream update instructions are omitted; the rules snapshot is unchanged and its SHA-256 was verified.
- **Awesome DESIGN.md:** selected three examples rather than vendoring the catalog. Removed iteration sections, which can instruct an agent to run a package-manager command. Examples are reference data, not instructions to run tools.
- **Screenshot to Code:** upstream is an application that passes supplied images to model providers, not a Stitch skill. The local adaptation uses the authorized Stitch connection or a supplied export; it does not upload to or run the upstream app.

No upstream installers, scripts, hooks, APIs, or binaries were run as part of the installation. Re-review updates against the recorded revisions before copying them into any repository.

## Install in another frontend repository

Use the reviewed `.agents/skills/` from `portfolio-website-v4` as the source. Copy the six skill directories and this README into the destination repository, keeping their licenses and references together. If `.agents/skills/` already exists, merge by skill name after checking for conflicts; do not replace the whole directory blindly. For a new repo with no `.agents/skills/`, run from the destination root (adjust the source path if needed):

```sh
mkdir -p .agents
cp -R ../portfolio-website-v4/.agents/skills .agents/
hermes skills trust
```

Use the Hermes CLI for the backend that opens the repository. Trust only the destination Git root, not the entire Projects directory. Start a fresh session rooted in that repository and confirm the six skills appear as project skills. Copy the frontend rules from the reference repo's `AGENTS.md` into the destination context file, preserving existing rules. Keep the copies in the destination repo; do not use a global install or shared symlinks.

For upgrades, fetch a specific commit into scratch, inspect the diff, adapt as needed, and scan the final docs before replacing the local copy. Do not install from a moving branch or run upstream installers for this workflow.
