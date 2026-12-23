import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'
import zlib from 'node:zlib'
import Markdown from 'unplugin-vue-markdown/vite'
import hljs from 'highlight.js'

// Register Pointy Lang
hljs.registerLanguage('pointy', (hljsAPI) => ({
  name: 'Pointy Lang',
  aliases: ['pty', 'pointy', 'pointy-lang'],
  contains: [
    hljsAPI.HASH_COMMENT_MODE,
    {
      className: 'string',
      begin: /"(?:[^"\\]|\\.)*"/,
    },
    {
      className: 'keyword',
      begin: /\b(?:MAP|REDUCE|FILTER|BATCH|BROADCAST|JOIN)\b/,
    },
    {
      className: 'built_in',
      begin: /\b(?:pypi|git|local|hub|eventhub):/,
    },
    {
      className: 'meta',
      begin: /@v?[a-zA-Z0-9_.-]+/,
    },
    {
      className: 'variable',
      begin: /\$[a-zA-Z0-9_.]+/,
    },
    {
      className: 'addition',
      begin: /\b(?:success|valid|approved)\b(?=\s*->)/,
    },
    {
      className: 'deletion',
      begin: /\b(?:failure|invalid|rejected|error)\b(?=\s*->)/,
    },
    {
      className: 'attr',
      begin: /\b[a-z][a-zA-Z0-9_]*(?=\s*=)/,
    },
    {
      className: 'literal',
      begin: /\b[a-z][a-zA-Z0-9_]*(?=\s*->)/,
    },
    {
      className: 'operator',
      begin: /\|->|->|\|\||\*|::|\?\?|\?/,
    },
    {
      className: 'number',
      begin: /\b\d+(?:\.\d+)?\b/,
    },
    {
      className: 'title.class',
      begin: /\b[A-Z][a-zA-Z0-9_]*\b/,
    },
  ],
}))

function slugifyHeading(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'section'
  )
}

function normalizeDisplayLang(lang: string): string {
  const raw = lang.toLowerCase()
  if (raw === 'pty' || raw === 'pointy-lang') return 'pointy'
  if (raw === 'sh' || raw === 'shell') return 'bash'
  if (raw === 'py') return 'python'
  return raw || 'text'
}

const ALERT_RE = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\](?:\r?\n|\s*)/i

export default defineConfig({
  plugins: [
    vue({
      include: [/\.vue$/, /\.md$/],
    }),
    Markdown({
      markdownItOptions: {
        html: true,
        linkify: true,
        typographer: true,
      },
      markdownItSetup(md) {
        // 1. Build-time fenced code blocks, D2 zlib encoding, and Mermaid passthrough
        md.renderer.rules.fence = (tokens, idx) => {
          const token = tokens[idx]
          const lang = (token.info || '').trim().split(/\s+/)[0]?.toLowerCase() || ''

          if (lang === 'mermaid') {
            return `<pre class="mermaid-raw" style="display:none" v-pre>${md.utils.escapeHtml(token.content)}</pre>\n`
          }

          if (lang === 'd2') {
            const content = token.content.trim()
            const encoded = zlib.deflateSync(Buffer.from(content, 'utf8'), { level: 9 }).toString('base64url')
            return `<div class="d2-render" data-d2-encoded="${encoded}"><pre class="d2-fallback" style="display:none" v-pre><code class="language-d2">${md.utils.escapeHtml(content)}</code></pre></div>\n`
          }

          const raw = token.content.replace(/\n+$/, '')
          let highlighted = md.utils.escapeHtml(raw)
          if (lang && hljs.getLanguage(lang)) {
            try {
              highlighted = hljs.highlight(raw, { language: lang, ignoreIllegals: true }).value
            } catch {
              /* fall through to escaped plain text */
            }
          }

          const displayLang = normalizeDisplayLang(lang)
          const langClass = lang ? ` language-${md.utils.escapeHtml(lang)}` : ''
          return (
            `<div class="docs-code-wrap">` +
            `<div class="docs-code-header">` +
            `<span class="docs-code-lang">${md.utils.escapeHtml(displayLang)}</span>` +
            `<button type="button" class="docs-code-copy" aria-label="Copy code"><span>Copy</span></button>` +
            `</div>` +
            `<pre v-pre><code class="hljs${langClass}">${highlighted}</code></pre>` +
            `</div>\n`
          )
        }

        // 2. Build-time scrollable table wrappers
        const defaultTableOpen =
          md.renderer.rules.table_open || ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
        const defaultTableClose =
          md.renderer.rules.table_close || ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

        md.renderer.rules.table_open = (tokens, idx, options, env, self) =>
          `<div class="docs-table-wrap">${defaultTableOpen(tokens, idx, options, env, self)}`
        md.renderer.rules.table_close = (tokens, idx, options, env, self) =>
          `${defaultTableClose(tokens, idx, options, env, self)}</div>`

        // 3. Build-time GitHub-style alert callout blockquotes (> [!NOTE], [!TIP], [!IMPORTANT], [!WARNING], [!CAUTION])
        md.core.ruler.push('docs_alerts', (state) => {
          const tokens = state.tokens
          for (let i = 0; i < tokens.length; i++) {
            if (tokens[i].type !== 'blockquote_open') continue
            // Find the first inline token inside this blockquote (typically i+1 = paragraph_open, i+2 = inline)
            const nextPara = tokens[i + 1]
            const inlineToken = tokens[i + 2]
            if (!nextPara || nextPara.type !== 'paragraph_open' || !inlineToken || inlineToken.type !== 'inline') {
              continue
            }
            const match = inlineToken.content.match(ALERT_RE)
            if (!match) continue

            const kind = match[1].toLowerCase()
            const label = match[1].toUpperCase()
            tokens[i].attrJoin('class', `docs-callout-${kind}`)

            // Strip [!KIND] marker from inline children
            if (inlineToken.children && inlineToken.children.length > 0) {
              const first = inlineToken.children[0]
              if (first.type === 'text') {
                first.content = first.content.replace(ALERT_RE, '')
                if (!first.content) {
                  inlineToken.children.shift()
                  if (
                    inlineToken.children[0] &&
                    (inlineToken.children[0].type === 'softbreak' || inlineToken.children[0].type === 'hardbreak')
                  ) {
                    inlineToken.children.shift()
                  }
                }
              }
            }
            inlineToken.content = inlineToken.content.replace(ALERT_RE, '')

            const labelToken = new state.Token('html_block', '', 0)
            labelToken.content = `<span class="docs-callout-label">${label}</span>\n`
            tokens.splice(i + 1, 0, labelToken)
            i++ // skip inserted label token
          }
        })

        // 4. Build-time deterministic heading IDs and # anchor buttons on h2/h3
        md.core.ruler.push('docs_heading_ids', (state) => {
          const seen = new Map<string, number>()
          const tokens = state.tokens
          for (let i = 0; i < tokens.length; i++) {
            const open = tokens[i]
            if (open.type !== 'heading_open' || (open.tag !== 'h2' && open.tag !== 'h3')) continue
            const inline = tokens[i + 1]
            const close = tokens[i + 2]
            if (!inline || inline.type !== 'inline' || !close || close.type !== 'heading_close') continue

            const text = (inline.children || [])
              .filter((c) => c.type === 'text' || c.type === 'code_inline')
              .map((c) => c.content)
              .join('')
              .trim()
            if (!text) continue

            const base = slugifyHeading(text)
            const count = seen.get(base) || 0
            seen.set(base, count + 1)
            const id = count === 0 ? base : `${base}-${count + 1}`

            open.attrSet('id', id)
            close.meta = { headingId: id, headingText: text }
          }
        })

        const defaultHeadingClose =
          md.renderer.rules.heading_close ||
          ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

        md.renderer.rules.heading_close = (tokens, idx, options, env, self) => {
          const meta = tokens[idx].meta as { headingId?: string; headingText?: string } | undefined
          if (meta?.headingId && meta?.headingText) {
            const btn = `<button type="button" class="docs-heading-anchor" data-heading-id="${md.utils.escapeHtml(meta.headingId)}" aria-label="Link to ${md.utils.escapeHtml(meta.headingText)}">#</button>`
            return `${btn}${defaultHeadingClose(tokens, idx, options, env, self)}`
          }
          return defaultHeadingClose(tokens, idx, options, env, self)
        }
      },
    }),
  ],
  server: {
    port: 5173,
    strictPort: true,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
