<script setup lang="ts">
import { computed, nextTick, onMounted, onUnmounted, ref, watch, markRaw, shallowRef } from 'vue'
import type { Component } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import docsManifestData from '../../public/docs/manifest.json'
import type { DocsManifest, DocsManifestSection } from '@/types/docs-manifest'
import { useTheme } from '@/composables/useTheme'
import DocsSearchModal from '@/components/DocsSearchModal.vue'
import type { SearchSelection } from '@/components/DocsSearchModal.vue'

const markdownComponents = import.meta.glob<{ default: Component }>('../../public/docs/markdown/*.md')

const SLUG_OVERRIDES: Record<string, string> = {
  'chapter-5-pointy-lang-the-workflow-dsl': 'pointy-lang',
}

function sectionSlug(id: string): string {
  return SLUG_OVERRIDES[id] ?? id.replace(/^chapter-\d+-/, '')
}

// Module-level chapter cache & in-flight deduplication
const chapterCache = new Map<string, Component>()
const inFlightLoads = new Map<string, Promise<Component>>()

const route = useRoute()
const router = useRouter()
const { isDark } = useTheme()

const manifest = docsManifestData as unknown as DocsManifest
const contentError = ref<string | null>(null)
const activeComponent = shallowRef<Component | null>(null)
const activeSectionId = ref('')
const loadingContent = ref(false)
const docsBodyRef = ref<HTMLElement | null>(null)
const searchModalOpen = ref(false)
const mobileMenuOpen = ref(false)
const readingProgress = ref(0)
const readingMinutes = ref(0)
const installCopied = ref(false)
const collapsedGroups = ref<Set<string>>(new Set())
const tocItems = ref<{ id: string; text: string; depth: number }[]>([])
const activeTocId = ref('')
const pendingHeadingId = ref<string | null>(null)
const pendingHeadingText = ref<string | null>(null)

/* ── Crisp monochrome SVG icon paths per group ── */
const groupIconPaths: Record<string, string> = {
  tutorial: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
  core: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4',
  advanced: 'M13 10V3L4 14h7v7l9-11h-7z',
  operations: 'M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2',
  ecosystem: 'M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9',
  references: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
}

/* ── Precomputed flat sections & lookup maps ── */
const flatSections = manifest.groups.flatMap((g) =>
  g.sections.map((s) => ({ ...s, groupTitle: g.title, groupId: g.id, slug: sectionSlug(s.id) })),
)

const sectionById = new Map(flatSections.map((s) => [s.id, s]))
const sectionBySlug = new Map<string, (typeof flatSections)[number]>()
for (const s of flatSections) {
  sectionBySlug.set(s.slug, s)
  // Also accept stripped chapter-N- slug as alias when overridden (e.g. pointy-lang-the-workflow-dsl)
  const stripped = s.id.replace(/^chapter-\d+-/, '')
  if (!sectionBySlug.has(stripped)) {
    sectionBySlug.set(stripped, s)
  }
}

const activeSection = computed(() => sectionById.get(activeSectionId.value) ?? null)

const activeSectionIndex = computed(() =>
  flatSections.findIndex((s) => s.id === activeSectionId.value),
)

const prevSection = computed(() => {
  const idx = activeSectionIndex.value
  return idx > 0 ? flatSections[idx - 1] : null
})

const nextSection = computed(() => {
  const idx = activeSectionIndex.value
  return idx >= 0 && idx < flatSections.length - 1 ? flatSections[idx + 1] : null
})

const isIntroPage = computed(() => activeSection.value?.id === 'chapter-1-introduction')

const hasToc = computed(() => tocItems.value.length > 1)

/* ── Helpers ── */
function docBase() {
  const b = import.meta.env.BASE_URL || '/'
  return b.endsWith('/') ? b.slice(0, -1) : b
}

function sectionHref(id: string): string {
  const slug = sectionSlug(id)
  return `${docBase()}/docs/${slug}`
}

function resolveSectionId(raw: string): string | null {
  if (!raw) return null
  if (raw === 'api-index') return 'chapter-28-api-reference'
  if (sectionById.has(raw)) return raw
  const bySlug = sectionBySlug.get(raw)
  return bySlug ? bySlug.id : null
}

function d2Url(encoded: string, dark: boolean): string {
  return dark
    ? `https://kroki.io/d2/svg/${encoded}?theme=200`
    : `https://kroki.io/d2/svg/${encoded}`
}

function hydrateD2(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('.d2-render[data-d2-encoded]').forEach((container) => {
    const encoded = container.dataset.d2Encoded
    if (!encoded) return
    const existing = container.querySelector('img')
    if (existing) {
      existing.src = d2Url(encoded, isDark.value)
      return
    }
    const img = document.createElement('img')
    img.src = d2Url(encoded, isDark.value)
    img.alt = 'Architecture Diagram'
    img.loading = 'lazy'
    img.onerror = () => {
      img.remove()
      const fallback = container.querySelector<HTMLElement>('.d2-fallback')
      if (fallback) fallback.style.display = ''
    }
    container.appendChild(img)
  })
}

function syncD2Theme() {
  const root = docsBodyRef.value
  if (!root) return
  root.querySelectorAll<HTMLElement>('.d2-render[data-d2-encoded]').forEach((el) => {
    const encoded = el.dataset.d2Encoded
    const img = el.querySelector('img')
    if (encoded && img) {
      img.src = d2Url(encoded, isDark.value)
    }
  })
}

function extractToc(root: HTMLElement) {
  const headings = root.querySelectorAll('h2[id], h3[id]')
  const items: { id: string; text: string; depth: number }[] = []

  headings.forEach((h) => {
    const anchorBtn = h.querySelector('.docs-heading-anchor')
    const rawText = Array.from(h.childNodes)
      .filter((n) => n !== anchorBtn)
      .map((n) => n.textContent ?? '')
      .join('')
      .trim()
    if (!rawText || !h.id) return
    items.push({ id: h.id, text: rawText, depth: h.tagName === 'H3' ? 3 : 2 })
  })

  tocItems.value = items
  activeTocId.value = items[0]?.id ?? ''
}

function computeReadingTime(root: HTMLElement) {
  const words = (root.textContent ?? '').trim().split(/\s+/).filter(Boolean).length
  readingMinutes.value = Math.max(1, Math.round(words / 220))
}

function enhanceDocContent() {
  const root = docsBodyRef.value
  if (!root) return
  hydrateD2(root)
  extractToc(root)
  computeReadingTime(root)

  if (pendingHeadingId.value) {
    const targetId = pendingHeadingId.value
    pendingHeadingId.value = null
    pendingHeadingText.value = null
    scrollToTocItem(targetId)
    return
  }

  if (pendingHeadingText.value) {
    const target = pendingHeadingText.value.toLowerCase()
    pendingHeadingText.value = null
    const matched = tocItems.value.find((item) => item.text.toLowerCase() === target)
    if (matched) {
      scrollToTocItem(matched.id)
    }
  }
}

function onDocsMarkdownClick(e: MouseEvent) {
  const target = e.target as HTMLElement

  const copyBtn = target.closest('button.docs-code-copy')
  if (copyBtn) {
    const wrap = copyBtn.closest('.docs-code-wrap')
    const code = wrap?.querySelector('code')
    const text = code?.textContent ?? ''
    const span = copyBtn.querySelector('span')
    void navigator.clipboard?.writeText(text).then(() => {
      copyBtn.classList.add('copied')
      if (span) span.textContent = 'Copied'
      window.setTimeout(() => {
        copyBtn.classList.remove('copied')
        if (span) span.textContent = 'Copy'
      }, 1800)
    })
    return
  }

  const anchorBtn = target.closest('button.docs-heading-anchor') as HTMLButtonElement | null
  if (anchorBtn?.dataset.headingId) {
    const headingId = anchorBtn.dataset.headingId
    scrollToTocItem(headingId)
    const slug = sectionSlug(activeSectionId.value)
    const url = `${window.location.origin}${docBase()}/docs/${slug}#${headingId}`
    window.history.replaceState(window.history.state, '', `${docBase()}/docs/${slug}#${headingId}`)
    void navigator.clipboard?.writeText(url)
  }
}

function copyInstallCommand() {
  void navigator.clipboard?.writeText('pip install volnux').then(() => {
    installCopied.value = true
    window.setTimeout(() => {
      installCopied.value = false
    }, 1800)
  })
}

/* ── Scroll / progress tracking ── */
function onScroll() {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  readingProgress.value = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0

  if (!tocItems.value.length) return
  let currentId = tocItems.value[0]?.id ?? ''
  for (const item of tocItems.value) {
    const el = document.getElementById(item.id)
    if (el) {
      const rect = el.getBoundingClientRect()
      if (rect.top <= 110) currentId = item.id
    }
  }
  activeTocId.value = currentId
}

function scrollToTocItem(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeTocId.value = id
  }
}

/* ── Sidebar ── */
function toggleGroup(groupId: string) {
  const s = new Set(collapsedGroups.value)
  if (s.has(groupId)) {
    s.delete(groupId)
  } else {
    s.add(groupId)
  }
  collapsedGroups.value = s
}

function toggleMobileMenu() {
  mobileMenuOpen.value = !mobileMenuOpen.value
  document.body.style.overflow = mobileMenuOpen.value ? 'hidden' : ''
}

function closeMobileMenu() {
  mobileMenuOpen.value = false
  document.body.style.overflow = ''
}

/* ── Cached data loading + prefetching ── */
function fetchChapterComponent(section: DocsManifestSection): Promise<Component> {
  const cached = chapterCache.get(section.id)
  if (cached) return Promise.resolve(cached)

  const existing = inFlightLoads.get(section.id)
  if (existing) return existing

  const componentPath = `../../public/docs/${section.path}`
  const importFn = markdownComponents[componentPath]
  if (!importFn) {
    return Promise.reject(new Error(`Document not found: ${section.path}`))
  }

  const promise = importFn()
    .then((mod) => {
      const comp = markRaw(mod.default)
      chapterCache.set(section.id, comp)
      inFlightLoads.delete(section.id)
      return comp
    })
    .catch((err) => {
      inFlightLoads.delete(section.id)
      throw err
    })

  inFlightLoads.set(section.id, promise)
  return promise
}

function prefetchSectionById(id: string) {
  const sec = sectionById.get(id)
  if (!sec || chapterCache.has(sec.id) || inFlightLoads.has(sec.id)) return
  void fetchChapterComponent(sec).catch(() => {
    /* ignore background prefetch errors */
  })
}

let prefetchTimer: number | null = null
function scheduleNextPrefetch() {
  if (prefetchTimer !== null) {
    window.clearTimeout(prefetchTimer)
    prefetchTimer = null
  }
  const next = nextSection.value
  if (!next || chapterCache.has(next.id)) return
  prefetchTimer = window.setTimeout(() => {
    prefetchTimer = null
    prefetchSectionById(next.id)
  }, 150)
}

async function loadSection(section: DocsManifestSection) {
  contentError.value = null

  const cached = chapterCache.get(section.id)
  if (cached) {
    // 0ms instant swap — no skeleton flash
    activeComponent.value = cached
    loadingContent.value = false
    document.title = `${section.title} — Volnux Docs`
    await nextTick()
    enhanceDocContent()
    if (!pendingHeadingId.value && !pendingHeadingText.value && !route.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
    scheduleNextPrefetch()
    return
  }

  loadingContent.value = true
  activeComponent.value = null
  tocItems.value = []
  readingMinutes.value = 0
  try {
    const comp = await fetchChapterComponent(section)
    // Ignore stale loads if user switched again while loading
    if (activeSectionId.value !== section.id) return
    activeComponent.value = comp
    document.title = `${section.title} — Volnux Docs`
    loadingContent.value = false
    await nextTick()
    enhanceDocContent()
    if (!pendingHeadingId.value && !pendingHeadingText.value && !route.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
    scheduleNextPrefetch()
  } catch (e) {
    contentError.value = e instanceof Error ? e.message : 'Failed to load page'
    loadingContent.value = false
  }
}

function selectSection(id: string, pushHistory = true, headingHash?: string) {
  const resolved = resolveSectionId(id)
  if (!resolved) return
  const sec = sectionById.get(resolved)
  if (!sec) return

  // Ensure the parent group is expanded
  if (collapsedGroups.value.has(sec.groupId)) {
    const next = new Set(collapsedGroups.value)
    next.delete(sec.groupId)
    collapsedGroups.value = next
  }

  activeSectionId.value = resolved
  void loadSection(sec)
  if (pushHistory) {
    const slug = sectionSlug(resolved)
    void router.push({
      path: `/docs/${slug}`,
      hash: headingHash ? `#${headingHash}` : '',
    })
  }
  closeMobileMenu()
}

function onSearchSelect(selection: SearchSelection) {
  if (selection.sectionId === activeSectionId.value) {
    if (selection.headingId) {
      scrollToTocItem(selection.headingId)
      const slug = sectionSlug(activeSectionId.value)
      window.history.replaceState(window.history.state, '', `${docBase()}/docs/${slug}#${selection.headingId}`)
      return
    }
    if (selection.headingText) {
      const matched = tocItems.value.find(
        (item) => item.text.toLowerCase() === selection.headingText!.toLowerCase(),
      )
      if (matched) scrollToTocItem(matched.id)
      return
    }
  }
  pendingHeadingId.value = selection.headingId ?? null
  pendingHeadingText.value = selection.headingText ?? null
  selectSection(selection.sectionId, true, selection.headingId)
}

function syncFromRoute() {
  const slugParam = typeof route.params.slug === 'string' ? route.params.slug : ''
  const rawHash = route.hash?.replace(/^#/, '') ?? ''

  // 1. Path slug present (e.g. /docs/pointy-lang or /docs/pointy-lang#streaming-pipe)
  if (slugParam) {
    const resolved = resolveSectionId(slugParam)
    if (resolved) {
      const canonicalSlug = sectionSlug(resolved)
      if (slugParam !== canonicalSlug) {
        void router.replace({ path: `/docs/${canonicalSlug}`, hash: route.hash })
      }
      if (rawHash) {
        pendingHeadingId.value = rawHash
      }
      if (resolved !== activeSectionId.value) {
        selectSection(resolved, false)
      } else if (rawHash) {
        scrollToTocItem(rawHash)
      }
      return
    }
  }

  // 2. Legacy hash URL (e.g. /docs#chapter-5-pointy-lang-the-workflow-dsl or /docs#api-index)
  if (rawHash) {
    const legacyResolved = resolveSectionId(rawHash)
    if (legacyResolved) {
      const canonicalSlug = sectionSlug(legacyResolved)
      void router.replace({ path: `/docs/${canonicalSlug}` })
      if (legacyResolved !== activeSectionId.value) {
        selectSection(legacyResolved, false)
      }
      return
    }
  }

  // 3. Default /docs -> first chapter (/docs/introduction)
  const first = flatSections[0]
  if (first) {
    const canonicalSlug = sectionSlug(first.id)
    if (route.path !== `/docs/${canonicalSlug}`) {
      void router.replace({ path: `/docs/${canonicalSlug}` })
    }
    if (first.id !== activeSectionId.value) {
      selectSection(first.id, false)
    }
  }
}

/* ── Keyboard shortcuts ── */
function onKeyDown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchModalOpen.value = !searchModalOpen.value
    return
  }
  if (e.key === '/' && !searchModalOpen.value) {
    const tag = (e.target as HTMLElement | null)?.tagName
    if (tag !== 'INPUT' && tag !== 'TEXTAREA' && !(e.target as HTMLElement | null)?.isContentEditable) {
      e.preventDefault()
      searchModalOpen.value = true
    }
  }
}

/* ── Lifecycle ── */
onMounted(() => {
  syncFromRoute()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeyDown)
})

onUnmounted(() => {
  if (prefetchTimer !== null) window.clearTimeout(prefetchTimer)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeyDown)
  document.body.style.overflow = ''
})

watch(
  () => [route.params.slug, route.hash],
  () => {
    syncFromRoute()
  },
)

watch(isDark, () => {
  syncD2Theme()
})
</script>

<template>
  <main id="docs-shell" class="docs-shell">
    <!-- Reading Progress Bar -->
    <div class="docs-progress">
      <div class="docs-progress-bar" :style="{ width: readingProgress + '%' }" />
    </div>

    <!-- Main 3-Column Grid -->
    <div class="docs-grid" :class="{ 'has-toc': hasToc }">
      <!-- Left Sidebar -->
      <aside class="docs-sidebar" :class="{ 'mobile-open': mobileMenuOpen }">
        <!-- Full-Text Search Trigger -->
        <button
          type="button"
          class="docs-search-trigger"
          aria-label="Search documentation"
          @click="searchModalOpen = true"
        >
          <svg class="docs-search-trigger-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
          <span class="docs-search-trigger-label">Search docs...</span>
          <span class="docs-search-shortcut">⌘K</span>
        </button>

        <!-- Nav Groups -->
        <nav aria-label="Documentation navigation">
          <div v-for="group in manifest.groups" :key="group.id" class="docs-nav-group">
            <button
              type="button"
              class="docs-nav-group-header"
              :aria-expanded="!collapsedGroups.has(group.id)"
              @click="toggleGroup(group.id)"
            >
              <svg class="docs-nav-group-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                <path :d="groupIconPaths[group.id] || groupIconPaths.references" />
              </svg>
              <span class="docs-nav-group-title">{{ group.title }}</span>
              <svg
                class="docs-nav-group-chevron"
                :class="{ collapsed: collapsedGroups.has(group.id) }"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <div
              class="docs-nav-group-items"
              :class="{ collapsed: collapsedGroups.has(group.id) }"
              :style="{ maxHeight: collapsedGroups.has(group.id) ? '0' : group.sections.length * 44 + 16 + 'px' }"
            >
              <a
                v-for="sec in group.sections"
                :key="sec.id"
                :href="sectionHref(sec.id)"
                class="docs-nav-item"
                :class="{ active: activeSectionId === sec.id }"
                @mouseenter="prefetchSectionById(sec.id)"
                @focus="prefetchSectionById(sec.id)"
                @click.prevent="selectSection(sec.id)"
              >
                {{ sec.title }}
              </a>
            </div>
          </div>
        </nav>
      </aside>

      <!-- Center Content -->
      <article class="docs-content">
        <!-- Quickstart Banner (Introduction page only) -->
        <div v-if="isIntroPage && !loadingContent" class="docs-hero">
          <div class="docs-hero-top">
            <div class="docs-hero-badge">
              <span class="docs-hero-badge-dot" />
              <span>Documentation</span>
            </div>
            <span class="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {{ flatSections.length }} chapters
            </span>
          </div>

          <h2>Get started with Volnux</h2>
          <p>
            Build resilient, event-driven pipelines with a declarative DSL. Define workflows with Pointy-Lang, leverage hybrid concurrency, and scale with distributed processing.
          </p>

          <div class="docs-hero-actions">
            <div class="docs-hero-install">
              <span class="prompt">$</span>
              <span>pip install volnux</span>
              <button
                type="button"
                :class="{ copied: installCopied }"
                aria-label="Copy install command"
                @click="copyInstallCommand"
              >
                <svg v-if="!installCopied" xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                <span>{{ installCopied ? 'Copied' : 'Copy' }}</span>
              </button>
            </div>

            <div class="docs-hero-links">
              <a
                class="docs-hero-link"
                :href="sectionHref('chapter-2-installation')"
                @mouseenter="prefetchSectionById('chapter-2-installation')"
                @focus="prefetchSectionById('chapter-2-installation')"
                @click.prevent="selectSection('chapter-2-installation')"
              >
                Installation
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </a>
              <a
                class="docs-hero-link"
                :href="sectionHref('chapter-3-getting-started')"
                @mouseenter="prefetchSectionById('chapter-3-getting-started')"
                @focus="prefetchSectionById('chapter-3-getting-started')"
                @click.prevent="selectSection('chapter-3-getting-started')"
              >
                Quickstart
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </a>
              <a
                class="docs-hero-link"
                :href="sectionHref('chapter-5-pointy-lang-the-workflow-dsl')"
                @mouseenter="prefetchSectionById('chapter-5-pointy-lang-the-workflow-dsl')"
                @focus="prefetchSectionById('chapter-5-pointy-lang-the-workflow-dsl')"
                @click.prevent="selectSection('chapter-5-pointy-lang-the-workflow-dsl')"
              >
                Pointy-Lang
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Breadcrumb -->
        <nav v-if="activeSection" class="docs-breadcrumb" aria-label="Breadcrumb">
          <span class="docs-breadcrumb-item">Docs</span>
          <span class="docs-breadcrumb-separator">/</span>
          <span class="docs-breadcrumb-item">{{ activeSection.groupTitle }}</span>
          <span class="docs-breadcrumb-separator">/</span>
          <span class="docs-breadcrumb-item current">{{ activeSection.title }}</span>
        </nav>

        <!-- Content Header -->
        <header v-if="activeSection" class="docs-content-header">
          <h1>{{ activeSection.title }}</h1>
          <div v-if="readingMinutes > 0" class="docs-content-meta">
            <span>{{ activeSection.groupTitle }}</span>
            <span>·</span>
            <span>{{ readingMinutes }} min read</span>
          </div>
        </header>

        <hr class="docs-content-divider" />

        <!-- Content Error -->
        <div
          v-if="contentError"
          class="rounded-lg border px-4 py-3 text-sm"
          style="background: var(--docs-error-bg); border-color: var(--docs-error-border); color: var(--docs-error-text);"
        >
          {{ contentError }}
        </div>

        <!-- Loading Skeleton -->
        <div v-else-if="loadingContent" class="docs-skeleton">
          <div class="docs-skeleton-line" style="width: 45%" />
          <div class="docs-skeleton-line" />
          <div class="docs-skeleton-line" />
          <div class="docs-skeleton-block" />
          <div class="docs-skeleton-line" />
          <div class="docs-skeleton-line" />
          <div class="docs-skeleton-line" style="width: 75%" />
        </div>

        <!-- Rendered Markdown -->
        <div
          v-else
          ref="docsBodyRef"
          class="docs-md"
          @click="onDocsMarkdownClick"
        >
          <component :is="activeComponent" v-if="activeComponent" />
        </div>

        <!-- Previous / Next Navigation -->
        <div v-if="!loadingContent && (prevSection || nextSection)" class="docs-nav-footer">
          <a
            v-if="prevSection"
            :href="sectionHref(prevSection.id)"
            class="docs-nav-footer-link prev"
            @mouseenter="prefetchSectionById(prevSection.id)"
            @focus="prefetchSectionById(prevSection.id)"
            @click.prevent="selectSection(prevSection.id)"
          >
            <span class="docs-nav-footer-label">← Previous</span>
            <span class="docs-nav-footer-title">{{ prevSection.title }}</span>
          </a>
          <div v-else />

          <a
            v-if="nextSection"
            :href="sectionHref(nextSection.id)"
            class="docs-nav-footer-link next"
            @mouseenter="prefetchSectionById(nextSection.id)"
            @focus="prefetchSectionById(nextSection.id)"
            @click.prevent="selectSection(nextSection.id)"
          >
            <span class="docs-nav-footer-label">Next →</span>
            <span class="docs-nav-footer-title">{{ nextSection.title }}</span>
          </a>
          <div v-else />
        </div>
      </article>

      <!-- Right Rail: On This Page -->
      <aside v-if="hasToc" class="docs-toc" aria-label="On this page">
        <div class="docs-toc-title">On this page</div>
        <a
          v-for="item in tocItems"
          :key="item.id"
          class="docs-toc-item"
          :class="[
            { active: activeTocId === item.id },
            item.depth === 3 ? 'depth-3' : '',
          ]"
          :href="`#${item.id}`"
          @click.prevent="scrollToTocItem(item.id)"
        >
          {{ item.text }}
        </a>
      </aside>
    </div>

    <!-- Mobile sidebar toggle -->
    <button
      type="button"
      class="docs-mobile-toggle"
      aria-label="Toggle documentation menu"
      @click="toggleMobileMenu"
    >
      <svg v-if="!mobileMenuOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 6 6 18M6 6l12 12" />
      </svg>
    </button>

    <!-- Mobile backdrop -->
    <div
      class="docs-mobile-backdrop"
      :class="{ visible: mobileMenuOpen }"
      @click="closeMobileMenu"
    />

    <!-- Full-Text Search Command Palette -->
    <DocsSearchModal
      :open="searchModalOpen"
      :sections="flatSections"
      @close="searchModalOpen = false"
      @select="onSearchSelect"
    />
  </main>
</template>
