import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(__dirname, '..');

function readJson(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(raw);
}

function collectMarkdownFiles(dirPath) {
  const results = [];
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      results.push(fullPath);
    }
  }
  return results;
}

function parseFrontmatter(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    return null;
  }
  const fields = {};
  let currentKey = null;
  for (const line of match[1].split(/\r?\n/)) {
    const keyMatch = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (keyMatch) {
      currentKey = keyMatch[1];
      fields[currentKey] = keyMatch[2].trim();
    } else if (currentKey && /^\s+/.test(line)) {
      fields[currentKey] = `${fields[currentKey]} ${line.trim()}`.trim();
    }
  }
  return fields;
}

function extractRelativeLinks(markdown) {
  const links = [];
  // Strip fenced code blocks so template snippets are not treated as links.
  const withoutFences = markdown.replace(/```[\s\S]*?```/g, '');
  const linkRe = /\[[^\]]*\]\(([^)\s]+)\)/g;
  let match;
  while ((match = linkRe.exec(withoutFences)) !== null) {
    const target = match[1].split('#')[0];
    if (target.startsWith('./') || target.startsWith('../')) {
      links.push(target);
    }
  }
  return links;
}

/**
 * Validate manifests, hooks, rules size, skill frontmatter, and relative links.
 */
export function validatePlugin(rootDir = DEFAULT_ROOT) {
  const errors = [];

  const jsonFiles = [
    'plugin.json',
    '.claude-plugin/plugin.json',
    '.claude-plugin/marketplace.json',
    'package.json',
    'hooks.json',
    'hooks/hooks.json',
    'skills/react-conventions/resources/biome.template.json',
    'skills/react-conventions/resources/oxlintrc.template.json',
  ];

  const parsedJson = {};
  for (const rel of jsonFiles) {
    const abs = path.join(rootDir, rel);
    if (!fs.existsSync(abs)) {
      errors.push(`Missing JSON file: ${rel}`);
      continue;
    }
    try {
      parsedJson[rel] = readJson(abs);
    } catch (err) {
      errors.push(`Invalid JSON in ${rel}: ${err.message}`);
    }
  }

  const rootManifest = parsedJson['plugin.json'];
  const claudeManifest = parsedJson['.claude-plugin/plugin.json'];
  const marketplaceManifest = parsedJson['.claude-plugin/marketplace.json'];
  const pkgManifest = parsedJson['package.json'];

  if (rootManifest && claudeManifest && marketplaceManifest && pkgManifest) {
    const marketPlugin = marketplaceManifest.plugins?.[0];
    const versions = [
      ['plugin.json', rootManifest.version],
      ['.claude-plugin/plugin.json', claudeManifest.version],
      ['.claude-plugin/marketplace.json#plugins[0]', marketPlugin?.version],
      ['package.json', pkgManifest.version],
    ];
    const baseVersion = versions[0][1];
    for (const [label, ver] of versions) {
      if (!ver || ver !== baseVersion) {
        errors.push(`Version mismatch in ${label}: expected "${baseVersion}", got "${ver}"`);
      }
    }

    const authors = [
      ['plugin.json', rootManifest.author?.name],
      ['.claude-plugin/plugin.json', claudeManifest.author?.name],
      ['.claude-plugin/marketplace.json#owner', marketplaceManifest.owner?.name],
      ['.claude-plugin/marketplace.json#plugins[0]', marketPlugin?.author?.name],
      ['package.json', pkgManifest.author?.name],
    ];
    const baseAuthor = authors[0][1];
    for (const [label, author] of authors) {
      if (!author || author !== baseAuthor) {
        errors.push(`Author mismatch in ${label}: expected "${baseAuthor}", got "${author}"`);
      }
    }
  }

  // Validate Antigravity hooks.json and Claude Code hooks/hooks.json
  const agyHooks = parsedJson['hooks.json'];
  const claudeHooks = parsedJson['hooks/hooks.json'];

  const agyCommands = [];
  if (agyHooks) {
    for (const hookConfig of Object.values(agyHooks)) {
      if (!hookConfig || typeof hookConfig !== 'object') {
        continue;
      }
      for (const eventEntries of Object.values(hookConfig)) {
        if (!Array.isArray(eventEntries)) {
          continue;
        }
        for (const group of eventEntries) {
          for (const handler of group.hooks || []) {
            if (handler.command) {
              agyCommands.push(handler.command);
            }
          }
        }
      }
    }
  }

  const claudeCommands = [];
  if (claudeHooks?.hooks) {
    for (const eventEntries of Object.values(claudeHooks.hooks)) {
      if (!Array.isArray(eventEntries)) {
        continue;
      }
      for (const group of eventEntries) {
        for (const handler of group.hooks || []) {
          if (handler.command) {
            claudeCommands.push(handler.command);
          }
        }
      }
    }
  }

  for (const requiredScript of ['guard-git-push.mjs', 'guard-generated-files.mjs']) {
    if (!agyCommands.some((c) => c.includes(requiredScript))) {
      errors.push(`hooks.json does not reference ${requiredScript}`);
    }
    if (!claudeCommands.some((c) => c.includes(requiredScript))) {
      errors.push(`hooks/hooks.json does not reference ${requiredScript}`);
    }
  }
  if (!claudeCommands.some((c) => c.includes('inject-rules.mjs'))) {
    errors.push('hooks/hooks.json does not reference inject-rules.mjs');
  }

  for (const cmd of [...agyCommands, ...claudeCommands]) {
    const match = cmd.match(/(?:\$\{CLAUDE_PLUGIN_ROOT\}\/|\.\/)(scripts\/[^\s"']+)/);
    if (!match) {
      errors.push(`Unexpected hook command format: ${cmd}`);
      continue;
    }
    const scriptPath = path.join(rootDir, match[1]);
    if (!fs.existsSync(scriptPath)) {
      errors.push(`Hook script missing on disk: ${match[1]}`);
    }
  }

  if (pkgManifest?.omp) {
    for (const group of ['skills', 'rules', 'extensions']) {
      for (const rel of pkgManifest.omp[group] || []) {
        if (!fs.existsSync(path.join(rootDir, rel))) {
          errors.push(`package.json#omp.${group} path missing: ${rel}`);
        }
      }
    }
  }

  // Validate rules/AGENTS.md exists and stays < 4096 bytes
  const rulesPath = path.join(rootDir, 'rules', 'AGENTS.md');
  if (!fs.existsSync(rulesPath)) {
    errors.push('Missing rules/AGENTS.md');
  } else {
    const buf = fs.readFileSync(rulesPath);
    if (buf.length === 0) {
      errors.push('rules/AGENTS.md is empty');
    } else if (buf.length >= 4096) {
      errors.push(`rules/AGENTS.md must be < 4096 bytes (currently ${buf.length} bytes)`);
    }
  }

  // Validate skills/*/SKILL.md frontmatter and relative markdown links
  const skillsDir = path.join(rootDir, 'skills');
  if (fs.existsSync(skillsDir)) {
    for (const entry of fs.readdirSync(skillsDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue;
      }
      const skillMdPath = path.join(skillsDir, entry.name, 'SKILL.md');
      if (!fs.existsSync(skillMdPath)) {
        errors.push(`Missing SKILL.md in skills/${entry.name}`);
        continue;
      }
      const fm = parseFrontmatter(fs.readFileSync(skillMdPath, 'utf8'));
      if (!fm || !fm.name || !fm.description) {
        errors.push(`Invalid frontmatter in skills/${entry.name}/SKILL.md`);
      } else if (fm.name !== entry.name) {
        errors.push(
          `Skill frontmatter name "${fm.name}" does not match folder "${entry.name}"`,
        );
      }
    }
  }

  const mdFiles = [
    path.join(rootDir, 'README.md'),
    ...(fs.existsSync(skillsDir)
      ? collectMarkdownFiles(skillsDir).filter(
          (p) => !p.includes(`${path.sep}oss-benchmark-lookup${path.sep}references${path.sep}`),
        )
      : []),
  ].filter((p) => fs.existsSync(p));

  for (const mdPath of mdFiles) {
    const content = fs.readFileSync(mdPath, 'utf8');
    for (const relTarget of extractRelativeLinks(content)) {
      const resolved = path.resolve(path.dirname(mdPath), relTarget);
      if (!fs.existsSync(resolved)) {
        const relMd = path.relative(rootDir, mdPath);
        errors.push(`Broken relative link "${relTarget}" in ${relMd}`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const result = validatePlugin();
  if (!result.ok) {
    for (const err of result.errors) {
      process.stderr.write(`ERROR: ${err}\n`);
    }
    process.exitCode = 1;
  } else {
    process.stdout.write('dev-kit plugin validation passed.\n');
  }
}
