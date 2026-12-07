# UI-Lab Skill — installation and use

UI-Lab works with your existing coding agent. It is a review-first local knowledge library, not a separate agent, MCP server or automatic editing service.

## Build from a committed snapshot

With Node.js 18+ and Git, run from the source root:

```sh
node tools/knowledge.cjs check
node tools/skill.test.cjs
node tools/build-skill.cjs <new-external-output-directory>
```

The parent directory must exist. The output must be new and outside the source checkout. The builder validates actual committed corpus bytes and creates a deterministic 240-file bundle including LICENSE, ATTRIBUTION.md and THIRD_PARTY_NOTICES.md. Manifest source identity is the actual committed snapshot; no private historical objects are needed.

## Use without installation (recommended)

Extract the complete verified Skill bundle to a local directory. From that directory run:

```sh
node scripts/knowledge.cjs check
node scripts/knowledge.cjs query "too many cards"
node scripts/knowledge.cjs query "too many cards" --compact
node scripts/knowledge.cjs query "太多卡片"
node scripts/knowledge.cjs read-spec purposeful-containers
```

Tell the agent: Read the supplied UI-Lab SKILL.md. Inspect the actual product first; review one evidenced issue at a time, preserve existing design and unrelated behavior, and do not implement before approval. Distinguish DIRECT, SUPPORTING and NONE; do not force a match. One Issue · One Comparison · One Decision. Use actual behavior or semantic evidence if a change has no visual difference.

Optional project-scoped installation: copy the complete bundle into the client-supported `ui-lab/` skill directory, not only SKILL.md. Check your client version and its official instructions; for OpenCode see [Skills](https://opencode.ai/docs/skills/). Explicit/manual use is the fallback. Native discovery is not certified. Do not overwrite an existing installation without approval or expose private product context. No global installation is needed.

## Integrity and limitations

Verify the ZIP hash through a trusted distribution channel, then run `check`. The manifest checks content and inventory, not a signature or sandbox. If verification fails, stop; do not bypass or edit the manifest. Manual browsing through `references/INDEX.md` does not perform automated integrity checks. Query scores are lexical, not probabilities. No guarantee of semantic accuracy, WCAG or cross-client/native compatibility. Use the actual target as the authority. The agent's own model usage and data policies apply. See the root license and notices; the source media are not distributed.
