# Comparing drafts

Give two fresh chats the same [prompts](cases.json) and model settings. Use the [skill](../xxczaki-writing-style/SKILL.md) in only one chat. Ask each for a JSON array with one draft per prompt, in order.

From the repository root, run `mkdir -p runs` and save the drafts as `runs/plain.json` and `runs/styled.json`. Run `node eval/build.mjs`, then open `runs/review.html` locally. Copy your feedback before closing the page.

To compare two versions of the skill, save the older version’s drafts as `runs/previous.json` and the newer ones as `runs/styled.json`. Pass the same prompts you used to generate them, e.g., `node eval/build.mjs eval/round6.json --compare-versions`.

Git ignores `runs/`. Keep the generated page private because it contains both sets of drafts.
