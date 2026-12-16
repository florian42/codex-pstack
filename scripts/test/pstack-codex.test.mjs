import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");

test("the Codex marketplace installs the generated package with explicit skill selection", () => {
  const market = JSON.parse(read(".agents/plugins/marketplace.json"));
  const [plugin] = market.plugins;
  assert.equal(market.name, "pstack-harness");
  assert.equal(plugin.source.path, "./harness/pstack/codex");
  const dir = plugin.source.path;
  assert.equal(JSON.parse(read(`${dir}/plugin.json`)).name, plugin.name);
  assert.equal(read(`${dir}/LICENSE`), read("pstack/LICENSE"));
  for (const name of readdirSync(new URL("pstack/skills/", root))) {
    const skill = `${dir}/skills/${name}`;
    const text = read(`${skill}/SKILL.md`);
    assert.ok(text.startsWith(`---\nname: ${name}\n`), name);
    assert.match(text, /codex\.md.*explicit user approval/);
    assert.match(read(`${skill}/agents/openai.yaml`), /allow_implicit_invocation: false/);
  }
});
