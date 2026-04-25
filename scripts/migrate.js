import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SQL_FILE = join(ROOT, 'Java-Spain.com-2022-06-15T02-43-54.sql');

const CONTENT_BLOG = join(ROOT, 'src', 'content', 'blog');
const CONTENT_FORUM = join(ROOT, 'src', 'content', 'forum');
const DATA_DIR = join(ROOT, 'src', 'data');

// Ensure directories exist
for (const dir of [CONTENT_BLOG, CONTENT_FORUM, DATA_DIR]) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

console.log('Reading SQL dump...');
const sql = readFileSync(SQL_FILE, 'utf-8');
const lines = sql.split('\n');

// --- Parse helpers ---

function parseInserts(tableName) {
  const rows = [];
  const prefix = `INSERT INTO \`${tableName}\` VALUES `;
  for (const line of lines) {
    if (line.startsWith(prefix)) {
      const valuesStr = line.slice(prefix.length);
      // Split on `),(` but handle escaped content
      const rowStrs = splitRowValues(valuesStr);
      for (const rowStr of rowStrs) {
        const fields = parseFields(rowStr);
        rows.push(fields);
      }
    }
  }
  return rows;
}

function splitRowValues(str) {
  const rows = [];
  let current = '';
  let depth = 0;
  let inString = false;
  let escape = false;

  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if (escape) {
      current += ch;
      escape = false;
      continue;
    }
    if (ch === '\\') {
      current += ch;
      escape = true;
      continue;
    }
    if (ch === "'") {
      inString = !inString;
      current += ch;
      continue;
    }
    if (!inString) {
      if (ch === '(') { depth++; current += ch; continue; }
      if (ch === ')') {
        depth--;
        if (depth === 0) {
          rows.push(current + ')');
          current = '';
          continue;
        }
        current += ch;
        continue;
      }
    }
    current += ch;
  }
  return rows;
}

function parseFields(rowStr) {
  // Remove outer parens
  const inner = rowStr.replace(/^\(/, '').replace(/\);?\s*$/, '');
  const fields = [];
  let current = '';
  let inString = false;
  let escape = false;

  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (escape) {
      if (ch === 'n') current += '\n';
      else if (ch === 'r') current += '\r';
      else if (ch === 't') current += '\t';
      else if (ch === "'") current += "'";
      else if (ch === '\\') current += '\\';
      else if (ch === '0') current += '\0';
      else current += ch;
      escape = false;
      continue;
    }
    if (ch === '\\') { escape = true; continue; }
    if (ch === "'") { inString = !inString; continue; }
    if (!inString && ch === ',') {
      fields.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  fields.push(current.trim());

  return fields.map(f => {
    if (f === 'NULL' || f === '') return null;
    return f;
  });
}

function unescapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&aacute;/g, 'á')
    .replace(/&eacute;/g, 'é')
    .replace(/&iacute;/g, 'í')
    .replace(/&oacute;/g, 'ó')
    .replace(/&uacute;/g, 'ú')
    .replace(/&ntilde;/g, 'ñ')
    .replace(/&Aacute;/g, 'Á')
    .replace(/&Eacute;/g, 'É')
    .replace(/&Iacute;/g, 'Í')
    .replace(/&Oacute;/g, 'Ó')
    .replace(/&Uacute;/g, 'Ú')
    .replace(/&Ntilde;/g, 'Ñ')
    .replace(/&uuml;/g, 'ü')
    .replace(/&Uuml;/g, 'Ü');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9áéíóúñü]+/g, '-')
    .replace(/^-|-$/g, '');
}

function formatDate(timestamp) {
  const d = new Date(parseInt(timestamp) * 1000);
  return d.toISOString().split('T')[0];
}

// --- Parse all tables ---

console.log('Parsing nodes...');
const nodes = parseInserts('node');
// node fields: nid, vid, type, language, title, uid, status, created, changed, comment, promote, moderate, sticky, tnid, translate

console.log('Parsing node revisions...');
const revisions = parseInserts('node_revisions');
// revisions: nid, vid, uid, title, body, teaser, log, timestamp, format

console.log('Parsing URL aliases...');
const aliases = parseInserts('url_alias');
// url_alias: pid, src, dst, language

console.log('Parsing taxonomy...');
const termData = parseInserts('term_data');
// term_data: tid, vid, name, description, weight, language, trid

const termNode = parseInserts('term_node');
// term_node: nid, vid, tid

console.log('Parsing comments...');
const comments = parseInserts('comments');
// comments: cid, pid, nid, uid, subject, comment, hostname, timestamp, status, format, thread, name, mail, homepage

console.log('Parsing users...');
const users = parseInserts('users');
// users: uid, name, pass, mail, mode, sort, threshold, theme, signature, created, access, login, status, timezone, language, picture, init, data, signature_format

// --- Build lookup maps ---

// Map node/N to slug
const nodeSlugs = new Map();
for (const alias of aliases) {
  const src = alias[1];
  const dst = alias[2];
  if (src && src.startsWith('node/')) {
    const nid = src.replace('node/', '');
    // Skip feed aliases
    if (dst && !dst.endsWith('/feed')) {
      nodeSlugs.set(nid, dst);
    }
  }
}

// Map vid -> latest body
const revisionBodies = new Map();
for (const rev of revisions) {
  const nid = rev[0];
  const vid = rev[1];
  const body = rev[4] || '';
  const existing = revisionBodies.get(nid);
  if (!existing || parseInt(vid) > parseInt(existing.vid)) {
    revisionBodies.set(nid, { vid, body });
  }
}

// Map tid -> term name
const terms = new Map();
for (const td of termData) {
  const tid = td[0];
  const vid = td[1];
  const name = td[2];
  terms.set(tid, { name, vid });
}

// Map nid -> [tag names]
const nodeTags = new Map();
for (const tn of termNode) {
  const nid = tn[0];
  const tid = tn[2];
  const term = terms.get(tid);
  if (term && term.vid === '2') { // Only Etiquetas vocabulary
    const tags = nodeTags.get(nid) || [];
    if (!tags.includes(term.name)) {
      tags.push(term.name);
    }
    nodeTags.set(nid, tags);
  }
}

// Map uid -> username
const userNames = new Map();
for (const u of users) {
  userNames.set(u[0], u[1]);
}

// Map nid -> comments (non-pingback)
const nodeComments = new Map();
let pingbackCount = 0;
for (const c of comments) {
  const nid = c[2];
  const subject = c[4] || '';
  const body = c[5] || '';
  const thread = c[10] || '';
  const authorName = c[11];
  const uid = c[3];
  const timestamp = c[7];

  // Skip pingbacks
  if (subject === 'Pingback' || body.startsWith('[...]')) {
    pingbackCount++;
    continue;
  }

  const slug = nodeSlugs.get(nid);
  if (!slug) continue;

  const arr = nodeComments.get(slug) || [];
  arr.push({
    author: authorName || userNames.get(uid) || 'Anónimo',
    date: formatDate(timestamp),
    body: unescapeHtml(body),
    thread,
  });
  nodeComments.set(slug, arr);
}

console.log(`Filtered ${pingbackCount} pingbacks`);

// --- Generate markdown files ---

let blogCount = 0;
let forumCount = 0;

for (const node of nodes) {
  const nid = node[0];
  const type = node[2];
  const title = unescapeHtml(node[4]);
  const uid = node[5];
  const status = node[6];
  const created = node[7];
  const changed = node[8];

  // Only published blog and forum posts
  if (status !== '1') continue;
  if (type !== 'blog' && type !== 'forum') continue;

  const slug = nodeSlugs.get(nid);
  if (!slug) {
    console.log(`  Skipping nid=${nid} (no slug): ${title}`);
    continue;
  }

  const body = revisionBodies.get(nid);
  if (!body) {
    console.log(`  Skipping nid=${nid} (no body): ${title}`);
    continue;
  }

  const content = unescapeHtml(body.body);
  const tags = nodeTags.get(nid) || [];
  const author = userNames.get(uid) || 'Anónimo';
  const commentsForPost = nodeComments.get(slug) || [];
  const date = formatDate(created);
  const updated = changed !== created ? formatDate(changed) : undefined;

  // Clean body: remove <!--break--> teaser markers
  const cleanContent = content.replace(/<!--break-->/g, '');

  // Build frontmatter
  let frontmatter = `---\ntitle: "${title.replace(/"/g, '\\"')}"\ndate: ${date}`;
  if (updated) frontmatter += `\nupdated: ${updated}`;
  frontmatter += `\ntags: [${tags.map(t => `"${t}"`).join(', ')}]`;
  frontmatter += `\nauthor: "${author}"`;
  frontmatter += `\nnid: ${nid}`;
  frontmatter += `\nslug: "${slug}"`;
  frontmatter += `\ncommentCount: ${commentsForPost.length}`;
  frontmatter += `\n---\n\n`;

  const dir = type === 'blog' ? CONTENT_BLOG : CONTENT_FORUM;
  const filePath = join(dir, `${slug}.md`);
  writeFileSync(filePath, frontmatter + cleanContent);

  if (type === 'blog') blogCount++;
  else forumCount++;
}

console.log(`Generated ${blogCount} blog posts and ${forumCount} forum posts`);

// --- Write comments.json ---

const commentsData = {};
for (const [slug, cmts] of nodeComments) {
  // Sort by thread
  cmts.sort((a, b) => a.thread.localeCompare(b.thread));
  commentsData[slug] = cmts;
}

writeFileSync(join(DATA_DIR, 'comments.json'), JSON.stringify(commentsData, null, 2));
console.log(`Wrote comments.json with ${Object.keys(commentsData).length} entries`);

console.log('Migration complete!');
