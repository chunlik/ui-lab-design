# UI-Lab

**English** · [繁體中文](README.zh-TW.md)

A local-first design, motion and interaction reference library for developers and existing coding agents. Explore executable motion and static comparisons (see [samples/INDEX.md](samples/INDEX.md) for the live catalog and counts), read the corresponding specifications, or use the portable Skill to review a real product.

## Explore

Open [index.html](index.html) directly in your browser, or serve the directory over local HTTP. Search by name, problem, tag or sample number. Open a card to inspect the demo and copy an AI brief. Browse [the sample index](samples/INDEX.md) for detailed specifications. The demos are teaching illustrations, not production requirements.

## Use the Skill

See [installation and usage](docs/UI-LAB-SKILL.md). The Skill works with your existing agent; it does not start a model or require an API key. Read the actual product first. One Issue · One Comparison · One Decision. Do not edit product code without approval of the specific change. NO_MATCH, NO_CHANGE and NEED_EVIDENCE are valid results.

You do not need to name a mode: the Skill automatically selects **Proactive Audit** for open-ended requests such as "what can be better?" or "review this UI", and **Focused Review** for a specific bug, defect, or single-component request.

### Install or update — two ways

1. **Ask your coding agent** — paste a prompt like:

   ```text
   Clone or pull ui-lab-design, create a new, non-existent subfolder outside the repository as the build target (on POSIX, e.g. `OUT=$(mktemp -d)` and use `$OUT/ui-lab` as `<new-external-dir>/ui-lab`; on other shells use an equivalent unique temp folder plus `/ui-lab`), run `node tools/build-skill.cjs <new-external-dir>/ui-lab` from the ui-lab-design root, verify the built bundle with `node <new-external-dir>/ui-lab/scripts/knowledge.cjs check` (or run `node scripts/knowledge.cjs check` from inside the built bundle directory), then install or replace the full bundle — never copy SKILL.md alone — into my chosen skill directory (.agents/skills/ui-lab/, .claude/skills/ui-lab/, or .opencode/skills/ui-lab/).
   ```

2. **Manual build & install** — follow [installation and usage](docs/UI-LAB-SKILL.md) for the build and installation steps: from the source root run `node tools/knowledge.cjs check` and `node tools/build-skill.cjs <new-external-dir>/ui-lab`, where `<new-external-dir>/ui-lab` is a new, non-existent folder outside the source checkout (its parent must exist), verify the built bundle with `node <new-external-dir>/ui-lab/scripts/knowledge.cjs check`, then install the complete bundle (not only `SKILL.md`) into your agent's supported `ui-lab/` skill directory.

## Build and verify locally

Node.js 18+ and Git are required for building from a committed snapshot; no dependency installation is required. From the source root:

```sh
node tools/agent-briefs.cjs check
node tools/registry-tools.cjs check
node tools/agent-briefs.test.cjs
node tools/gallery-core.test.cjs
node tools/knowledge.test.cjs
node tools/skill.test.cjs
node tools/build-skill.cjs <new-external-output-directory>
```

When intentionally updating a specification or demo, regenerate `node tools/agent-briefs.cjs generate` and `node tools/registry-tools.cjs generate`, review and commit the actual source before building. Historical private Git objects are not needed. The generated Skill verifies its own manifest and files without Git.

`node tools/knowledge.cjs checklist --list` lists the component, tag, topic, and intent dimensions used for checklist discovery before a component-scoped query. `node tools/site-probe.cjs <url-or-html>` is an optional Playwright DOM/CSS heuristic probe, not a pass/fail certification; if Playwright/Chromium is not installed, set `CHROME_PATH` or install `playwright-core` into `.tmp/pw`.

## Limitations and rights

Retrieval is deterministic lexical matching, not semantic evaluation or applicability. Existing known screening misses are retained; no independent semantic accuracy, WCAG, native iOS or cross-client compatibility certification. Demos and educational specs were independently created with AI assistance according to the project owner. References are descriptive; original source videos and frames are not included. See [LICENSE](LICENSE), [ATTRIBUTION](ATTRIBUTION.md) and [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES.md).

Version 1.0.0 — Gallery, design knowledge and portable Skill. AI-assisted development provenance and the remaining service-term and rights limitations are documented in THIRD_PARTY_NOTICES.md.
