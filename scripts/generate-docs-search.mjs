import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DOCS_DIR = path.join(ROOT, 'public', 'docs')
const MANIFEST_PATH = path.join(DOCS_DIR, 'manifest.json')
const OUT_PATH = path.join(DOCS_DIR, 'search-index.json')

const SLUG_OVERRIDES = {
  'chapter-5-pointy-lang-the-workflow-dsl': 'pointy-lang',
}

function sectionSlug(id) {
  if (SLUG_OVERRIDES[id]) return SLUG_OVERRIDES[id]
  return id.replace(/^chapter-\d+-/, '')
}

function slugifyHeading(text) {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'section'
  )
}

function stripInlineMarkdown(str) {
  return str
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_~]+/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractHeadings(md) {
  const headings = []
  const seen = new Map()
  const lines = md.split(/\r?\n/)
  let inFence = false

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const m = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/)
    if (!m) continue
    const depth = m[1].length
    const text = stripInlineMarkdown(m[2])
    if (!text) continue
    const base = slugifyHeading(text)
    const count = seen.get(base) || 0
    seen.set(base, count + 1)
    const id = count === 0 ? base : `${base}-${count + 1}`
    headings.push({ id, text, depth })
  }
  return headings
}

function stripMarkdown(md) {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/gi, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_~>|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function main() {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'))
  const records = []

  for (const group of manifest.groups) {
    for (const sec of group.sections) {
      const mdPath = path.join(DOCS_DIR, sec.path)
      let raw = ''
      if (fs.existsSync(mdPath)) {
        raw = fs.readFileSync(mdPath, 'utf8')
      }
      const text = stripMarkdown(raw)
      const words = text ? text.split(/\s+/).filter(Boolean).length : 0
      const readingMinutes = Math.max(1, Math.round(words / 220))
      const headings = extractHeadings(raw)

      records.push({
        id: sec.id,
        slug: sectionSlug(sec.id),
        title: sec.title,
        groupTitle: group.title,
        readingMinutes,
        headings,
        text,
      })
    }
  }

  fs.writeFileSync(OUT_PATH, JSON.stringify(records), 'utf8')
  const bytes = fs.statSync(OUT_PATH).size
  console.log(`Generated ${path.relative(ROOT, OUT_PATH)} (${records.length} chapters, ${(bytes / 1024).toFixed(2)} kB)`)
}

main()
