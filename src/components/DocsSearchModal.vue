<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import MiniSearch from 'minisearch'
import type { DocsManifestSection } from '@/types/docs-manifest'

export interface FlatDocSection extends DocsManifestSection {
  groupTitle: string
  groupId: string
}

export interface SearchSelection {
  sectionId: string
  headingId?: string
  headingText?: string
}

interface SearchIndexHeading {
  id: string
  text: string
  depth: number
}

interface SearchIndexRecord {
  id: string
  slug: string
  title: string
  groupTitle: string
  readingMinutes: number
  headings: SearchIndexHeading[]
  text: string
}

interface SearchResult {
  key: string
  sectionId: string
  sectionTitle: string
  groupTitle: string
  headingId?: string
  headingText?: string
  snippet: string
  score: number
}

const props = defineProps<{
  open: boolean
  sections: FlatDocSection[]
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'select', payload: SearchSelection): void
}>()

const inputRef = ref<HTMLInputElement | null>(null)
const query = ref('')
const selectedIndex = ref(0)
const indexing = ref(false)
const indexReady = ref(false)

let miniSearch: MiniSearch<SearchIndexRecord & { headingsText: string }> | null = null
const recordById = new Map<string, SearchIndexRecord>()

function docBase(): string {
  const b = import.meta.env.BASE_URL || '/'
  return b.endsWith('/') ? b.slice(0, -1) : b
}

async function ensureIndex() {
  if (indexReady.value || indexing.value) return
  indexing.value = true
  try {
    const res = await fetch(`${docBase()}/docs/search-index.json`)
    if (!res.ok) throw new Error(`search-index ${res.status}`)
    const records = (await res.json()) as SearchIndexRecord[]

    const ms = new MiniSearch<SearchIndexRecord & { headingsText: string }>({
      fields: ['title', 'headingsText', 'text', 'groupTitle'],
      storeFields: ['id', 'slug', 'title', 'groupTitle'],
      searchOptions: {
        boost: { title: 4, headingsText: 2, text: 1 },
        fuzzy: 0.2,
        prefix: true,
      },
    })

    recordById.clear()
    const docs = records.map((rec) => {
      recordById.set(rec.id, rec)
      return {
        ...rec,
        headingsText: rec.headings.map((h) => h.text).join(' '),
      }
    })
    ms.addAll(docs)
    miniSearch = ms
    indexReady.value = true
  } catch (e) {
    console.error('Failed to load docs search index', e)
  } finally {
    indexing.value = false
  }
}

function makeSnippet(text: string, terms: string[]): string {
  if (!text) return ''
  const lower = text.toLowerCase()
  let idx = -1
  let matchedLen = 0
  for (const term of terms) {
    const pos = lower.indexOf(term)
    if (pos !== -1 && (idx === -1 || pos < idx)) {
      idx = pos
      matchedLen = term.length
    }
  }
  if (idx === -1) return text.slice(0, 120) + (text.length > 120 ? '…' : '')
  const start = Math.max(0, idx - 42)
  const end = Math.min(text.length, idx + matchedLen + 78)
  const prefix = start > 0 ? '…' : ''
  const suffix = end < text.length ? '…' : ''
  return `${prefix}${text.slice(start, end).trim()}${suffix}`
}

const results = computed<SearchResult[]>(() => {
  const rawQuery = query.value.trim()
  const q = rawQuery.toLowerCase()

  if (!q) {
    return props.sections.slice(0, 8).map((sec) => ({
      key: sec.id,
      sectionId: sec.id,
      sectionTitle: sec.title,
      groupTitle: sec.groupTitle,
      snippet: `Jump to ${sec.groupTitle}`,
      score: 1,
    }))
  }

  if (!indexReady.value || !miniSearch) {
    return props.sections
      .filter(
        (s) =>
          s.title.toLowerCase().includes(q) || s.groupTitle.toLowerCase().includes(q),
      )
      .slice(0, 10)
      .map((s) => ({
        key: `fallback:${s.id}`,
        sectionId: s.id,
        sectionTitle: s.title,
        groupTitle: s.groupTitle,
        snippet: s.groupTitle,
        score: 1,
      }))
  }

  const hits = miniSearch.search(rawQuery, {
    boost: { title: 4, headingsText: 2, text: 1 },
    fuzzy: 0.2,
    prefix: true,
  })

  const queryTerms = q.split(/\s+/).filter(Boolean)
  const out: SearchResult[] = []

  for (const hit of hits.slice(0, 12)) {
    const rec = recordById.get(String(hit.id))
    if (!rec) continue

    const matchedTerms = hit.terms?.length ? hit.terms.map((t) => t.toLowerCase()) : queryTerms
    const matchingHeadings = rec.headings.filter((h) => {
      const hl = h.text.toLowerCase()
      return matchedTerms.some((t) => hl.includes(t))
    })

    out.push({
      key: `doc:${rec.id}`,
      sectionId: rec.id,
      sectionTitle: rec.title,
      groupTitle: rec.groupTitle,
      snippet: makeSnippet(rec.text, matchedTerms) || rec.groupTitle,
      score: hit.score,
    })

    for (const h of matchingHeadings.slice(0, 2)) {
      out.push({
        key: `heading:${rec.id}:${h.id}`,
        sectionId: rec.id,
        sectionTitle: rec.title,
        groupTitle: rec.groupTitle,
        headingId: h.id,
        headingText: h.text,
        snippet: `Section in ${rec.title}`,
        score: hit.score * 0.9,
      })
    }
  }

  return out.slice(0, 14)
})

function choose(item: SearchResult) {
  emit('select', {
    sectionId: item.sectionId,
    headingId: item.headingId,
    headingText: item.headingText,
  })
  emit('close')
}

function onModalKeyDown(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.preventDefault()
    emit('close')
  } else if (e.key === 'ArrowDown') {
    e.preventDefault()
    if (results.value.length) {
      selectedIndex.value = (selectedIndex.value + 1) % results.value.length
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    if (results.value.length) {
      selectedIndex.value = (selectedIndex.value - 1 + results.value.length) % results.value.length
    }
  } else if (e.key === 'Enter') {
    e.preventDefault()
    const item = results.value[selectedIndex.value]
    if (item) choose(item)
  }
}

watch(query, () => {
  selectedIndex.value = 0
})

watch(
  () => props.open,
  async (isOpen) => {
    if (isOpen) {
      query.value = ''
      selectedIndex.value = 0
      document.body.style.overflow = 'hidden'
      void ensureIndex()
      await nextTick()
      inputRef.value?.focus()
    } else {
      document.body.style.overflow = ''
    }
  },
)

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <div
      v-if="open"
      class="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-20 backdrop-blur-[2px] sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search documentation"
      @click.self="emit('close')"
      @keydown="onModalKeyDown"
    >
      <div class="w-full max-w-xl overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
        <!-- Input row -->
        <div class="flex items-center gap-2.5 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800">
          <svg class="h-4 w-4 shrink-0 text-zinc-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
          <input
            ref="inputRef"
            v-model="query"
            type="text"
            placeholder="Search chapters, headings, or keywords..."
            class="w-full bg-transparent text-sm text-zinc-950 outline-none placeholder:text-zinc-400 dark:text-zinc-50 dark:placeholder:text-zinc-500"
          />
          <button
            v-if="query"
            type="button"
            class="rounded px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            @click="query = ''"
          >
            Clear
          </button>
          <kbd class="hidden rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 sm:inline-block">
            ESC
          </kbd>
        </div>

        <!-- Results -->
        <div class="max-h-[60vh] overflow-y-auto p-2">
          <div v-if="indexing && !indexReady" class="px-3 py-6 text-center font-mono text-xs text-zinc-500">
            Indexing documentation…
          </div>

          <div v-else-if="results.length === 0" class="px-3 py-8 text-center">
            <p class="text-sm font-medium text-zinc-900 dark:text-zinc-100">No matching docs found</p>
            <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Try a different keyword like "pointy", "checkpoint", "trigger", or "eventhub".</p>
          </div>

          <div v-else class="space-y-0.5">
            <div v-if="!query" class="px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
              Quick jump
            </div>
            <button
              v-for="(item, idx) in results"
              :key="item.key"
              type="button"
              class="flex w-full flex-col gap-0.5 rounded-md px-3 py-2.5 text-left transition-colors"
              :class="
                idx === selectedIndex
                  ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-50'
                  : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900'
              "
              @mouseenter="selectedIndex = idx"
              @click="choose(item)"
            >
              <div class="flex items-center justify-between gap-2">
                <div class="flex min-w-0 items-center gap-1.5 text-sm font-medium">
                  <span class="truncate">{{ item.sectionTitle }}</span>
                  <template v-if="item.headingText">
                    <span class="text-zinc-400 dark:text-zinc-500">›</span>
                    <span class="truncate text-zinc-600 dark:text-zinc-300">{{ item.headingText }}</span>
                  </template>
                </div>
                <span class="shrink-0 font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                  {{ item.groupTitle }}
                </span>
              </div>
              <p class="line-clamp-1 text-xs text-zinc-500 dark:text-zinc-400">
                {{ item.snippet }}
              </p>
            </button>
          </div>
        </div>

        <!-- Footer hints -->
        <div class="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-4 py-2 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
          <div class="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Open</span>
            <span>Esc Close</span>
          </div>
          <span>{{ sections.length }} chapters indexed</span>
        </div>
      </div>
    </div>
  </Teleport>
</template>
