#!/usr/bin/env node
/**
 * Generates branded 1200x630 featured/OG images for every doc page, so a link
 * shared on Slack / X / Facebook / LinkedIn previews with that page's own title
 * instead of one generic hero image for the whole site.
 *
 * Output: <publicDir>/images/featured/<card>.png, served at `/images/featured/<card>.png`.
 *
 * NAMING RULE — kept in sync with `featuredImageFor()` in the VitePress config:
 *
 *     card = <served page path without .md, with every "/" replaced by "--"> + ".png"
 *
 * "Served page path" is what `pageData.relativePath` holds by the time the config's
 * transform hook runs — i.e. AFTER any `rewrites` have been applied. For a repo with no
 * rewrites that is the real source path (`guide/setup/install.md` -> `guide--setup--install.png`);
 * for a repo that flattens URLs it is the flat slug (`install.md` -> `install.png`). The
 * `servedPath()` function in the CONFIG block below replicates this repo's rewrite rule so
 * the script can compute the same name without importing the TypeScript config.
 *
 * The home page (`index.md`) becomes `index.png`, and a `default.png` is also emitted as
 * the fallback for any page with no card. If two pages would produce the same card name
 * the script fails loudly rather than letting one silently overwrite the other.
 *
 * Idempotent: skips any output file that already exists unless --force is passed.
 * Run via `npm run featured:generate` (or `featured:regenerate`).
 */

import { readdirSync, statSync, readFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, relative, dirname, basename, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { cardNameFor } from './lib/featured-card.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = join(__dirname, '..')
const FORCE = process.argv.includes('--force')

// =========================================================================
// CONFIG — the only block that differs between the WPManageNinja docs repos.
// =========================================================================

const SITE_URL = 'https://dev.fluentcommunity.co'
const FOOTER_TEXT = 'dev.fluentcommunity.co'
const DEFAULT_TITLE = 'FluentCommunity Developer Docs'

// Paths, relative to the repo root. SRC_DIR_REL mirrors VitePress `srcDir` ('' = repo root);
// PUBLIC_DIR_REL mirrors the effective publicDir; HOME_REL is the `layout: home` page.
const SRC_DIR_REL = 'docs'
const PUBLIC_DIR_REL = 'public'
const HOME_REL = 'docs/index.md'
// Folders under SRC_DIR that hold no pages (mirrors `srcExclude` / stray asset folders).
const EXCLUDE_DIRS_REL = []

// Eyebrow label = first folder of the page path, after skipping these wrapper folders,
// title-cased — with SECTION_LABELS pinning the ones that title-case badly (acronyms etc.).
const SECTION_PREFIXES = []
const SECTION_LABELS = {
  restapi: 'REST API'
}

// Light-ground wordmark. `width` sizes a ready-made lockup; `recolor` swaps SVG fills;
// `wordmark` sets the product name beside an icon-only mark.
const LOGO = {
  path: 'public/images/dev-logo-light.png',
  width: 340
}

// Brand palette (see .vitepress/theme/custom.css). Light and flat: no gradients.
const PALETTE = {
  bg: '#FFFFFF',
  ink: '#1B1E33',
  muted: '#6B7088',
  brand: '#4F5BD5',
  line: '#E3E6F3',
  dot: '#DADDF3',
  string: '#1F9D6B',
  amber: '#B7791F'
}

// The artifact drawn in the code window on the right of each card, chosen by section.
// Each line is a list of [text, colour] tokens; colours are PALETTE keys.
const hookSnippet = (fn, arg) => [
  [[fn, 'brand'], ['(', 'ink']],
  [["  'fluent_community/", 'string']],
  [["   feed/created'", 'string'], [',', 'ink']],
  [['  function', 'brand'], [` (${arg}) {`, 'ink']],
  [[fn === 'add_filter' ? '    return $feed;' : '    // React to the post...', fn === 'add_filter' ? 'ink' : 'muted']],
  [['}', 'ink'], [', 10, 1);', 'ink']]
]
const ARTIFACTS = {
  guides: [
    [['add_action', 'brand'], ['(', 'ink']],
    [["  'fluent_community/", 'string']],
    [["   on_wp_init'", 'string'], [',', 'ink']],
    [['  function', 'brand'], [' () {', 'ink']],
    [['    // Your code here...', 'muted']],
    [['}', 'ink'], [');', 'ink']]
  ],
  'hooks/actions': hookSnippet('add_action', '$feed'),
  'hooks/filters': hookSnippet('add_filter', '$feed'),
  hooks: hookSnippet('add_action', '$feed'),
  restapi: [
    [['GET', 'string'], ['  /spaces', 'ink']],
    [['POST', 'brand'], [' /feeds', 'ink']],
    [['PUT', 'amber'], ['  /profile/{user}', 'ink']],
    [['', 'ink']],
    [['{', 'ink']],
    [['  "spaces"', 'string'], [': [ ... ]', 'ink']],
    [['}', 'ink']]
  ],
  database: [
    [['fcom_spaces', 'brand']],
    [['  id', 'ink'], ['         bigint', 'muted']],
    [['  title', 'ink'], ['      varchar', 'muted']],
    [['  privacy', 'ink'], ['    varchar', 'muted']],
    [['  settings', 'ink'], ['   longtext', 'muted']]
  ],
  helpers: [
    [['use', 'brand'], [' FluentCommunity\\', 'ink']],
    [['  App\\Services\\Helper;', 'ink']],
    [['', 'ink']],
    [['Helper', 'ink'], ['::', 'muted'], ['getPortalSlug', 'brand'], ['();', 'ink']],
    [["// 'portal'", 'muted']]
  ],
  deployment: [
    [['$', 'muted'], [' wp cron event run', 'ink']],
    [['    --due-now', 'ink']],
    [['', 'ink']],
    [['Executed the cron event', 'string']],
    [["'fluent_community_", 'string']],
    [[" scheduled_hour_jobs'", 'string']]
  ],
  modules: [
    [['class', 'brand'], [' MyModule', 'ink']],
    [['{', 'ink']],
    [['  public function', 'brand'], [' register()', 'ink']],
    [['  {', 'ink']],
    [['    // Add hooks here...', 'muted']],
    [['  }', 'ink']],
    [['}', 'ink']]
  ],
  default: [
    [['add_action', 'brand'], ['(', 'ink']],
    [["  'fluent_community/", 'string']],
    [["   on_wp_init'", 'string'], [',', 'ink']],
    [['  function', 'brand'], [' () {', 'ink']],
    [['    // Your add-on here...', 'muted']],
    [['}', 'ink'], [');', 'ink']]
  ]
}

/** The artifact key for a page: its first one or two folders, else `default`. */
function artifactFor(relFromSrc) {
  const parts = relFromSrc.split('/')
  parts.pop()
  const two = parts.slice(0, 2).join('/')
  if (ARTIFACTS[two]) return two
  if (parts[0] && ARTIFACTS[parts[0]]) return parts[0]
  return 'default'
}

// No `rewrites` in this repo: pages are served at their source path.
function servedPath(rel) {
  return rel
}

// =========================================================================
// Shared implementation. This repo uses the light, flat template with a code-window
// artifact; the other WPManageNinja docs repos may still use the older dark one.
// =========================================================================

const CANVAS_W = 1200
const CANVAS_H = 630
const MARGIN_X = 80
// The title column stops short of the code window on the right.
const TEXT_MAX_W = 600
const LOGO_X = MARGIN_X
const LOGO_Y = 70
const FONT_STACK = 'Helvetica, Arial, sans-serif'
const MONO_STACK = 'Menlo, Monaco, Consolas, monospace'

const SRC_DIR = join(REPO_ROOT, SRC_DIR_REL)
const PUBLIC_DIR = join(REPO_ROOT, PUBLIC_DIR_REL)
const OUTPUT_DIR = join(PUBLIC_DIR, 'images', 'featured')
const HOME_PATH = join(REPO_ROOT, HOME_REL)
const EXCLUDED_DIRS = new Set(
  [PUBLIC_DIR, ...EXCLUDE_DIRS_REL.map((d) => join(REPO_ROOT, d)), join(REPO_ROOT, 'node_modules'), join(REPO_ROOT, '.vitepress'), join(REPO_ROOT, '.claude'), join(REPO_ROOT, '.github')]
)
const EXCLUDED_FILES = new Set(['README.md', 'CLAUDE.md', 'AGENTS.md', 'CONTRIBUTING.md', 'LICENSE.md', 'CHANGELOG-INTERNAL.md'])

// -------------------------------------------------------------------------
// File discovery
// -------------------------------------------------------------------------

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (EXCLUDED_DIRS.has(full) || entry.startsWith('.')) continue
    const stat = statSync(full)
    if (stat.isDirectory()) {
      walk(full, files)
    } else if (stat.isFile() && entry.endsWith('.md') && !EXCLUDED_FILES.has(entry)) {
      files.push(full)
    }
  }
  return files
}

// -------------------------------------------------------------------------
// Titles + labels
// -------------------------------------------------------------------------

/** `courses-&-learning-(pro)` -> `Courses & Learning (Pro)`; SECTION_LABELS wins when set. */
function titleCaseSlug(slug) {
  return slug
    .split('-')
    .map((word) => word.replace(/(^|\()([a-z])/g, (_, pre, ch) => pre + ch.toUpperCase()))
    .join(' ')
}

function sectionLabel(relFromSrc) {
  const parts = relFromSrc.split('/')
  parts.pop() // the file itself
  while (parts.length && SECTION_PREFIXES.includes(parts[0])) parts.shift()
  if (!parts.length) return 'Documentation'
  return SECTION_LABELS[parts[0]] ?? titleCaseSlug(parts[0])
}

function stripMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .trim()
}

function unquote(text) {
  return text.trim().replace(/^(["'])(.*)\1$/, '$2')
}

/** Frontmatter `title`, else the first `# H1`, else the home hero, else the slug. */
function extractTitle(mdPath, fallbackSlug) {
  const content = readFileSync(mdPath, 'utf8')

  const fm = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (fm) {
    const title = fm[1].match(/^title:\s*(.+?)\s*$/m)
    if (title) return stripMarkdown(unquote(title[1]))
  }

  for (const line of content.split(/\r?\n/)) {
    const match = line.trim().match(/^#\s+(.+)$/)
    if (match) return stripMarkdown(match[1])
  }

  // `layout: home` pages have no H1 — fall back to the hero.
  const heroName = content.match(/^\s{2}name:\s*["']?(.+?)["']?\s*$/m)
  const heroText = content.match(/^\s{2}text:\s*["']?(.+?)["']?\s*$/m)
  if (heroName) return heroText ? `${heroName[1]} ${heroText[1]}` : heroName[1]

  return titleCaseSlug(fallbackSlug)
}

function escapeXml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

// -------------------------------------------------------------------------
// Title layout
// -------------------------------------------------------------------------
//
// librsvg returns no text metrics, so line breaking approximates: bold Helvetica
// averages ~0.55em per character over mixed-case English. Walk the sizes from
// largest down and take the first that fits, so short titles stay big and long
// ones step down instead of running off the canvas.

const CHAR_WIDTH_RATIO = 0.55
const FONT_SIZE_TIERS = [60, 52, 46, 40, 36]
const MAX_LINES = 3

function wrapAt(title, fontSize) {
  const budget = Math.floor(TEXT_MAX_W / (fontSize * CHAR_WIDTH_RATIO))
  const lines = []
  let current = ''

  for (const word of title.split(/\s+/)) {
    const attempt = current ? `${current} ${word}` : word
    if (attempt.length <= budget || !current) {
      current = attempt
    } else {
      lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)

  return { lines, budget }
}

function layoutTitle(title) {
  for (const fontSize of FONT_SIZE_TIERS) {
    const { lines } = wrapAt(title, fontSize)
    if (lines.length <= MAX_LINES) return { fontSize, lines }
  }

  const fontSize = FONT_SIZE_TIERS[FONT_SIZE_TIERS.length - 1]
  const { lines, budget } = wrapAt(title, fontSize)
  lines.length = MAX_LINES
  lines[MAX_LINES - 1] = `${lines[MAX_LINES - 1].slice(0, budget - 1).replace(/\s+$/, '')}…`
  return { fontSize, lines }
}

// -------------------------------------------------------------------------
// SVG template
// -------------------------------------------------------------------------

/** A flat code window at (x, y): the section's artifact. */
function codeWindow(x, y, w, lines) {
  const lineHeight = 34
  const h = 64 + lines.length * lineHeight + 22
  const rows = lines
    .map((tokens, i) => {
      const spans = tokens.map(([text, colour]) => `<tspan fill="${PALETTE[colour]}">${escapeXml(text)}</tspan>`).join('')
      return `<text x="${x + 28}" y="${y + 92 + i * lineHeight}" font-family="${MONO_STACK}" font-size="21" xml:space="preserve">${spans}</text>`
    })
    .join('\n  ')
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#FFFFFF" stroke="${PALETTE.line}" stroke-width="2"/>
  <line x1="${x}" y1="${y + 52}" x2="${x + w}" y2="${y + 52}" stroke="${PALETTE.line}" stroke-width="2"/>
  <circle cx="${x + 28}" cy="${y + 26}" r="7" fill="${PALETTE.dot}"/>
  <circle cx="${x + 50}" cy="${y + 26}" r="7" fill="${PALETTE.dot}"/>
  <circle cx="${x + 72}" cy="${y + 26}" r="7" fill="${PALETTE.dot}"/>
  ${rows}`
}

function buildSvg({ title, eyebrow, artifact }) {
  const { fontSize, lines } = layoutTitle(title)
  const lineHeight = Math.round(fontSize * 1.16)

  // Bottom-anchored above the footer, so one-, two- and three-line cards share
  // the same optical baseline. The eyebrow and the accent rule travel with it.
  const blockBottom = 470
  const firstBaseline = blockBottom - (lines.length - 1) * lineHeight
  const eyebrowBaseline = firstBaseline - fontSize - 20
  const ruleY = blockBottom + 36

  const tspans = lines
    .map((line, i) => `<tspan x="${MARGIN_X}" y="${firstBaseline + i * lineHeight}">${escapeXml(line)}</tspan>`)
    .join('')

  // A quiet dot grid behind the code window.
  let dots = ''
  for (let x = 700; x <= 1170; x += 26) {
    for (let y = 30; y <= 600; y += 26) dots += `<circle cx="${x}" cy="${y}" r="2" fill="${PALETTE.dot}"/>`
  }

  return `<svg width="${CANVAS_W}" height="${CANVAS_H}" viewBox="0 0 ${CANVAS_W} ${CANVAS_H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${CANVAS_W}" height="${CANVAS_H}" fill="${PALETTE.bg}"/>
  ${dots}
  ${codeWindow(720, 150, 420, ARTIFACTS[artifact] || ARTIFACTS.default)}
  <text x="${MARGIN_X}" y="${eyebrowBaseline}" font-family="${FONT_STACK}" font-size="20" font-weight="700" letter-spacing="3" fill="${PALETTE.brand}">${escapeXml(eyebrow.toUpperCase())}</text>
  <text font-family="${FONT_STACK}" font-weight="700" font-size="${fontSize}" fill="${PALETTE.ink}">${tspans}</text>
  <rect x="${MARGIN_X}" y="${ruleY}" width="96" height="6" rx="3" fill="${PALETTE.brand}"/>
  <text x="${MARGIN_X}" y="570" font-family="${FONT_STACK}" font-size="19" fill="${PALETTE.muted}">${FOOTER_TEXT}</text>
  <rect x="0" y="${CANVAS_H - 10}" width="${CANVAS_W}" height="10" fill="${PALETTE.brand}"/>
</svg>`
}

/**
 * The logo lockup, rasterised once and reused. Handles the three shapes found across
 * the repos: a ready-made dark-mode wordmark (just resize), an SVG whose fills need
 * swapping to read on a dark ground (`recolor`), and an icon-only mark that needs the
 * product name set next to it (`wordmark`).
 */
async function loadLogo() {
  const path = join(REPO_ROOT, LOGO.path)
  if (!existsSync(path)) throw new Error(`Logo source not found at ${path}`)

  let input = path
  if (LOGO.recolor) {
    let svg = readFileSync(path, 'utf8')
    for (const [from, to] of LOGO.recolor) {
      if (!new RegExp(from, 'i').test(svg)) {
        throw new Error(`${path} no longer contains the ${from} fill this script recolours; update LOGO.recolor.`)
      }
      svg = svg.replace(new RegExp(from, 'gi'), to)
    }
    input = Buffer.from(svg)
  }

  if (!LOGO.wordmark) {
    return sharp(input).resize({ width: LOGO.width }).png().toBuffer()
  }

  // Icon + text lockup: icon at `height`, then the name in bold white beside it.
  const iconH = LOGO.wordmark.iconHeight
  const icon = await sharp(input).resize({ height: iconH }).png().toBuffer()
  const iconMeta = await sharp(icon).metadata()
  const fontSize = Math.round(iconH * 0.58)
  const gap = Math.round(iconH * 0.28)
  const textW = Math.ceil(LOGO.wordmark.text.length * fontSize * 0.6)
  const totalW = iconMeta.width + gap + textW
  const svg = `<svg width="${totalW}" height="${iconH}" xmlns="http://www.w3.org/2000/svg">
    <text x="${iconMeta.width + gap}" y="${Math.round(iconH * 0.69)}" font-family="${FONT_STACK}" font-size="${fontSize}" font-weight="700" fill="#FFFFFF">${escapeXml(LOGO.wordmark.text)}</text>
  </svg>`
  return sharp(Buffer.from(svg)).composite([{ input: icon, left: 0, top: 0 }]).png().toBuffer()
}

async function renderCard({ title, eyebrow, artifact, outPath, logo }) {
  await sharp(Buffer.from(buildSvg({ title, eyebrow, artifact })))
    .composite([{ input: logo, left: LOGO_X, top: LOGO_Y }])
    // Flat colour + text compresses well at max effort, and this is lossless.
    .png({ compressionLevel: 9, effort: 10 })
    .toFile(outPath)
}

// -------------------------------------------------------------------------
// Main
// -------------------------------------------------------------------------

async function main() {
  if (!existsSync(OUTPUT_DIR)) mkdirSync(OUTPUT_DIR, { recursive: true })

  const logo = await loadLogo()

  const jobs = [
    { outPath: join(OUTPUT_DIR, 'default.png'), title: DEFAULT_TITLE, eyebrow: 'Documentation', artifact: 'default' },
  ]

  if (existsSync(HOME_PATH)) {
    jobs.push({
      outPath: join(OUTPUT_DIR, 'index.png'),
      title: extractTitle(HOME_PATH, 'index'),
      eyebrow: 'Documentation',
      artifact: 'default',
    })
  }

  const seen = new Map() // card name -> source path
  const collisions = []
  const unknown = []

  for (const filePath of walk(SRC_DIR).sort()) {
    if (filePath === HOME_PATH) continue

    const relFromSrc = relative(SRC_DIR, filePath).split(sep).join('/')
    const served = servedPath(relFromSrc)
    if (!served) {
      unknown.push(relFromSrc)
      continue
    }

    const card = cardNameFor(served)
    if (seen.has(card)) {
      collisions.push(`${card}  <-  ${seen.get(card)}  and  ${relFromSrc}`)
      continue
    }
    seen.set(card, relFromSrc)

    jobs.push({
      outPath: join(OUTPUT_DIR, card),
      title: extractTitle(filePath, basename(relFromSrc, '.md')),
      eyebrow: sectionLabel(relFromSrc),
      artifact: artifactFor(relFromSrc),
    })
  }

  if (unknown.length) {
    throw new Error(
      `${unknown.length} page(s) have no known served URL (servedPath() returned null), so their ` +
        `card name cannot be derived:\n  ${unknown.join('\n  ')}`
    )
  }
  if (collisions.length) {
    throw new Error(
      `${collisions.length} card-name collision(s) — these pages would overwrite each other's card:\n  ${collisions.join('\n  ')}`
    )
  }

  let generated = 0
  let skipped = 0
  for (const job of jobs) {
    if (existsSync(job.outPath) && !FORCE) {
      skipped++
      continue
    }
    await renderCard({ ...job, logo })
    generated++
  }

  console.log(`Featured images: generated ${generated}, skipped ${skipped}.`)

  // A renamed or deleted page leaves its card behind, and nothing else would
  // ever notice. Report them rather than deleting — the call is the author's.
  const expected = new Set(jobs.map((job) => basename(job.outPath)))
  const orphans = readdirSync(OUTPUT_DIR).filter((name) => name.endsWith('.png') && !expected.has(name))
  if (orphans.length) {
    console.log(`\n${orphans.length} card(s) no longer match a page — delete them if the page is gone:`)
    orphans.forEach((name) => console.log(`  ${PUBLIC_DIR_REL}/images/featured/${name}`))
  }
}

main().catch((err) => {
  console.error(err.message ?? err)
  process.exitCode = 1
})
