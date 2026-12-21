# Writing as xxczaki

A personal experiment in getting Claude Code and Codex to write a little more like me. I used my own writing and edits to draft the [skill](xxczaki-style/SKILL.md), then compared pairs of drafts without knowing which version produced each one.

The repository includes the fictional prompts and the local review tool. My writing samples and ratings stay private. The skill works on its own, so it doesn’t need access to any of my accounts.

## Try it locally

Clone the repository and link the skill into the personal folders of the agents you use.

```sh
git clone https://github.com/xxczaki/writing-style.git
cd writing-style
mkdir -p ~/.claude/skills ~/.codex/skills
ln -s "$PWD/xxczaki-style" ~/.claude/skills/
ln -s "$PWD/xxczaki-style" ~/.codex/skills/
```

In a new Claude Code session, try `/xxczaki-style`. In Codex, try `$xxczaki-style`. In T3 Code, use the underlying agent’s skill or give the agent the absolute path to `xxczaki-style/SKILL.md` and ask it to read and apply the file. Include the audience, facts, and any draft you already have.

## Compare drafts

Use two new chats with the same model and settings. Give each only the contents of `eval/cases.json` and the prompt below. Give the second one the contents of `xxczaki-style/SKILL.md` as well. If the skill is installed, check that the first agent didn’t invoke it.

> Write an excellent natural response for each brief, as the person described, in English. Return only a JSON array with one string per brief, in order.

Save the arrays as `runs/plain.json` and `runs/styled.json` after creating the directory with `mkdir -p runs`. Run `node eval/build.mjs` from the repo root and open `runs/review.html` locally. Node is the only dependency. Each build shuffles the two drafts independently per brief. Results live in the page until you close it, so copy the feedback before reloading. The page embeds both drafts and the answer key. Keep it private.

To compare two versions, give each agent a different version of the skill and the same factual notes. Save the older version’s responses as `runs/previous.json` and the newer ones as `runs/styled.json`. For example, use `eval/round6.json` and run `node eval/build.mjs eval/round6.json --compare-versions`. When writing new briefs, leave out the phrasing you want to test so neither agent can copy it.

Choose “Both” when either draft sounds like you, even if you slightly prefer one. Use “Neither” if both miss. A close preference alone is no reason to change the skill. Identical pairs are skipped. To use another set of briefs, give both agents `eval/round3.json` and run `node eval/build.mjs eval/round3.json`. Reject invented details even if the wording sounds right. For a miss, write the smallest edit you would actually make. Keep one-off edits in your notes. If a preference repeats, change one instruction and try again with new briefs you haven’t used to tune the skill. Compare preferences by medium across several runs before drawing conclusions.

Keep private briefs, drafts, and notes under the ignored `runs/` directory. Only use fictional examples in the shared cases.
