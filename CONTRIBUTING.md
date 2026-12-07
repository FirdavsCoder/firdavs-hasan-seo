# Contributing

Thanks for wanting to improve this plugin. The bar here is simple: **every rule
in a skill should be something that was actually true on a real site.** No
generic SEO filler.

## Ways to help
- **Report a gotcha.** Hit an SEO/indexing trap this plugin didn't warn you
  about? Open an issue with the symptom, the cause, and how you confirmed it.
- **Fix or sharpen a rule.** If a skill's advice is wrong, dated, or vague,
  open a PR. Prefer removing a weak rule over adding a hedge.
- **Add a reference, not noise.** New depth goes in a skill's `references/`
  file, kept out of the always-loaded `SKILL.md` body.

## Skill conventions
- `SKILL.md` stays under ~500 lines; deep material lives in `references/`.
- The `description` front-matter is the trigger — keep it specific and a little
  "pushy" (list the phrasings a user would actually type).
- Scripts must be runnable and dependency-free where possible (the audit script
  is plain Node 18+, no `npm install`).
- Rules are opinionated: state the decision that worked, not ten options.

## Testing a change locally
```bash
claude plugin marketplace add /path/to/your/clone
claude plugin install firdavs-hasan-seo@firdavs-hasan
# edit a skill, then:
claude plugin update firdavs-hasan-seo   # bump version in plugin.json first
```
Restart Claude Code to reload skill bodies.

## Versioning
Bump `plugins/seo/.claude-plugin/plugin.json` `version` (semver) and add a
`CHANGELOG.md` entry in the same PR.

## License
By contributing you agree your work is released under the [MIT License](LICENSE).
