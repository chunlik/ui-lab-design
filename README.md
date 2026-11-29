# UI-Lab

A local-first design, motion and interaction reference library for developers and existing coding agents. Explore 102 executable comparisons (74 motion, 28 static), read the corresponding specifications, or use the portable Skill to review a real product.

## Explore

Open [index.html](index.html) directly in your browser, or serve the directory over local HTTP. Search by name, problem, tag or sample number. Open a card to inspect the demo and copy an AI brief. Browse [the sample index](samples/INDEX.md) for detailed specifications. The demos are teaching illustrations, not production requirements.

## Use the Skill

See [installation and usage](docs/UI-LAB-SKILL.md). The Skill works with your existing agent; it does not start a model or require an API key. Read the actual product first. One Issue · One Comparison · One Decision. Do not edit product code without approval of the specific change. NO_MATCH, NO_CHANGE and NEED_EVIDENCE are valid results.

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

## Limitations and rights

Retrieval is deterministic lexical matching, not semantic evaluation or applicability. Existing known screening misses are retained; no independent semantic accuracy, WCAG, native iOS or cross-client compatibility certification. Demos and educational specs were independently created with AI assistance according to the project owner. References are descriptive; original source videos and frames are not included. See [LICENSE](LICENSE), [ATTRIBUTION](ATTRIBUTION.md) and [THIRD_PARTY_NOTICES](THIRD_PARTY_NOTICES.md).

Version 1.0.0 — Gallery, design knowledge and portable Skill. AI-assisted development provenance and the remaining service-term and rights limitations are documented in THIRD_PARTY_NOTICES.md.
