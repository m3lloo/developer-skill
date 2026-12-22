#!/usr/bin/env node
// Checks that the skill files are consistent. No dependencies. Exit code 1 on any error.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SKILL = join(ROOT, 'developer');
const errors = [];
const fail = (msg) => errors.push(msg);
const read = (p) => readFileSync(p, 'utf8');

const REQUIRED = ['README.md', 'LICENSE', 'CHANGELOG.md', 'AI-SETUP.md', 'AGENTS.md', 'SECURITY.md',
  'CONTRIBUTING.md', 'CODE_OF_CONDUCT.md', 'THIRD-PARTY-NOTICES.md', '.gitignore',
  'developer/SKILL.md', 'developer/VERSION'];
for (const f of REQUIRED) if (!existsSync(join(ROOT, f))) fail(`missing required file: ${f}`);
if (errors.length) done();

// SKILL.md frontmatter
const skillText = read(join(SKILL, 'SKILL.md'));
const fm = /^---\n([\s\S]*?)\n---/.exec(skillText);
if (!fm) fail('developer/SKILL.md has no frontmatter');
else {
  if (!/^name:\s*developer\s*$/m.test(fm[1])) fail('SKILL.md frontmatter needs "name: developer"');
  if (!/^description:\s*\S/m.test(fm[1])) fail('SKILL.md frontmatter needs a description');
}

// Topic files: every .md in developer/ (except SKILL.md) must be routed in SKILL.md and listed in AI-SETUP.md
const topics = readdirSync(SKILL).filter((f) => f.endsWith('.md') && f !== 'SKILL.md');
const setupText = read(join(ROOT, 'AI-SETUP.md'));
const readmeText = read(join(ROOT, 'README.md'));
for (const t of topics) {
  if (!skillText.includes(`\`${t}\``)) fail(`SKILL.md router does not mention ${t}`);
  if (!setupText.includes(`\`${t}\``)) fail(`AI-SETUP.md does not list ${t}`);
  if (!readmeText.includes(`\`${t}\``)) fail(`README.md table does not list ${t}`);
}

// Every topic file named in the router exists
for (const m of skillText.matchAll(/`([a-z][a-z-]*\.md)`/g)) {
  if (!existsSync(join(SKILL, m[1]))) fail(`SKILL.md names a missing file: ${m[1]}`);
}

// Bundled folders referenced by the topic files exist
for (const dir of ['design-engine', 'security-review']) {
  if (!existsSync(join(SKILL, dir))) fail(`missing bundled folder: developer/${dir}`);
  if (!existsSync(join(SKILL, dir, 'LICENSE'))) fail(`developer/${dir} must keep its LICENSE`);
  if (!existsSync(join(SKILL, dir, 'SKILL.md'))) fail(`developer/${dir}/SKILL.md is missing`);
}

// Links to files inside the bundled folders from topic files must resolve
for (const t of topics) {
  const text = read(join(SKILL, t));
  for (const m of text.matchAll(/`((?:design-engine|security-review)\/[A-Za-z0-9_./-]+\.(?:md|mjs|cjs|json|yml))`/g)) {
    if (!existsSync(join(SKILL, m[1]))) fail(`${t} cites a missing file: ${m[1]}`);
  }
}

// Section references such as `file.md` §3 or `file.md`, "Section" must point to a real section
const sections = (file) => {
  const text = read(join(SKILL, file)).replace(/```[\s\S]*?```/g, '');
  const headings = [...text.matchAll(/^#{2,4} (.+)$/gm)].map((m) => m[1]);
  const bold = [...text.matchAll(/^\*\*(.+?)\*\*/gm)].map((m) => m[1]);
  return { headings, titles: [...headings, ...bold].map((s) => s.replace(/^\d+[A-Z]?\. /, '').toLowerCase()) };
};
for (const f of ['SKILL.md', ...topics]) {
  const text = read(join(SKILL, f)).replace(/\s+/g, ' ');
  for (const m of text.matchAll(/`([A-Za-z][A-Za-z-]*\.md)`,? \(?(?:"([^"]+)"|§ ?(\d+)(?: and § ?(\d+))?)/g)) {
    if (m[1] !== 'SKILL.md' && !topics.includes(m[1])) continue;
    const { headings, titles } = sections(m[1]);
    if (m[2] && !titles.some((t) => t.startsWith(m[2].toLowerCase()))) fail(`${f} cites a missing section: ${m[1]} "${m[2]}"`);
    for (const n of [m[3], m[4]].filter(Boolean)) {
      if (!headings.some((h) => h.startsWith(`${n}. `))) fail(`${f} cites a missing section: ${m[1]} §${n}`);
    }
  }
}

// SKILL.md loads on every task, so keep it short
const MAX_WORDS = 2500;
const words = skillText.trim().split(/\s+/).length;
if (words > MAX_WORDS) fail(`SKILL.md has ${words} words (limit ${MAX_WORDS}); move detail to a topic file`);

// Version: semver, and the top released changelog version matches
const version = read(join(SKILL, 'VERSION')).trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`developer/VERSION is not semver: "${version}"`);
const changelog = read(join(ROOT, 'CHANGELOG.md'));
const top = /^## \[(\d+\.\d+\.\d+)\]/m.exec(changelog);
if (!top) fail('CHANGELOG.md has no released version heading');
else if (top[1] !== version) fail(`VERSION is ${version} but the newest CHANGELOG entry is ${top[1]}`);
if (!/^## \[Unreleased\]/m.test(changelog)) fail('CHANGELOG.md needs an "## [Unreleased]" heading');

// README badge matches VERSION
if (!readmeText.includes(`/badge/version-${version}-`)) fail(`README.md version badge does not show ${version}`);

// Policy checks: no co-author lines in our own docs, no obvious secrets
const SELF = ['README.md', 'AI-SETUP.md', 'AGENTS.md', 'CONTRIBUTING.md', ...topics.map((t) => `developer/${t}`),
  'developer/SKILL.md'];
for (const f of SELF) {
  const text = read(join(ROOT, f));
  // Only real trailers: the docs may mention the phrase inside a sentence or code span.
  if (/^\s*(Co-Authored-By:.*<[^>]+@[^>]+>|(🤖 )?Generated with \[)/im.test(text)) fail(`${f} contains a co-author or AI attribution line`);
  if (/AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----|ghp_[A-Za-z0-9]{30,}/.test(text)) fail(`${f} looks like it contains a secret`);
}

done();

function done() {
  if (errors.length) {
    console.error(`validate-skill: ${errors.length} problem(s)`);
    for (const e of errors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`validate-skill: ok (version ${read(join(SKILL, 'VERSION')).trim()}, ${topics.length} topic files)`);
}
