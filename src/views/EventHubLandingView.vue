<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PointyCode from '@/components/PointyCode.vue'

const sourceIndex = [
  { key: 'pypi', label: 'PyPI', desc: 'Install any EventBase from the Python package index with semantic version pins.' },
  { key: 'git', label: 'Git', desc: 'Reference a branch, tag, or commit SHA from any Git repository — public or private.' },
  { key: 'hub', label: 'Hub', desc: 'The community catalogue. Reviewed, curated, and discoverable by all teams.' },
  { key: 'local', label: 'Local', desc: 'Packages on the machine. Fast iteration during development before you publish.' },
]

const eventPreview = [
  { name: 'RestApiExtract', source: 'pypi', version: 'v2.1.0', category: 'extract' },
  { name: 'GPT4Transform', source: 'hub', version: 'v1.4.2', category: 'ai' },
  { name: 'JsonValidate', source: 'pypi', version: 'v3.0.1', category: 'validate' },
  { name: 'SnowflakeLoad', source: 'pypi', version: 'v1.1.4', category: 'load' },
  { name: 'SlackNotify', source: 'hub', version: 'v2.0.0', category: 'notify' },
  { name: 'Normalise', source: 'git', version: 'v0.9.3', category: 'transform' },
]

const stats = [
  { value: '30+', label: 'Event types' },
  { value: '4', label: 'Source registries' },
  { value: '0', label: 'Shared repos needed' },
]

const howSteps = [
  {
    num: '01',
    title: 'Discover',
    desc: 'Search the registry by category, source, or keyword. Every event shows its version, checksum, and compatibility band.',
    cmd: '$ eventhub search --category extract',
  },
  {
    num: '02',
    title: 'Reference',
    desc: 'Add the event to your Pointy-lang workflow with a source-prefixed pin — pypi:Extract@v2.1, hub:Notify@latest, git:Transform@main.',
    cmd: 'pypi:Extract@v2.1',
    pointy: true,
  },
  {
    num: '03',
    title: 'Resolve',
    desc: 'The Volnux runtime pulls the implementation at execution time. No import step, no deployment step — just resolve and run.',
    cmd: '-> resolve ✓ installed',
  },
]

const workflowSnippet = `pypi:RestApiExtract@v2.1.0
  -> ClassifyIntent
  -> Process(
    success -> SnowflakeLoad,
    failure -> Quarantine
  )`
</script>

<template>
  <main class="bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
    <!-- ============================================
         HERO SECTION
         ============================================ -->
    <section id="hero" class="border-b border-zinc-200 dark:border-zinc-800/80">
      <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div class="grid items-center gap-12 lg:grid-cols-12">
          <!-- Left -->
          <div class="lg:col-span-6">
            <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Volnux Event Registry</span>
            </div>

            <h1 class="mb-5 text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
              Discover, publish, and
              <br />
              <span class="text-zinc-400 dark:text-zinc-500">resolve events.</span>
            </h1>

            <p class="mb-8 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              EventHub is the registry where Pointy-lang workflows pull
              <span class="font-medium text-zinc-950 dark:text-zinc-100">EventBase</span> components from
              PyPI, Git, or the community hub — with pins, provenance, and compatibility signals so production runs stay reproducible.
            </p>

            <div class="mb-10 flex flex-col gap-2.5 sm:flex-row">
              <RouterLink
                to="/products/eventhub/browse"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>Browse registry</span>
                <span aria-hidden="true">→</span>
              </RouterLink>
              <RouterLink
                to="/docs"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                Read the docs →
              </RouterLink>
            </div>

            <div class="grid grid-cols-3 divide-x divide-zinc-200 rounded-lg border border-zinc-200 bg-zinc-50/60 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div v-for="stat in stats" :key="stat.label" class="px-4 py-3">
                <div class="font-mono text-xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50 sm:text-2xl">
                  {{ stat.value }}
                </div>
                <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- Right: Source Index Card -->
          <div class="lg:col-span-6">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50">
              <div class="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                <span class="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">Source index</span>
                <span class="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  4 registries online
                </span>
              </div>

              <div class="divide-y divide-zinc-200 dark:divide-zinc-800">
                <div v-for="src in sourceIndex" :key="src.key" class="px-4 py-3.5">
                  <div class="flex items-center gap-2">
                    <span class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ src.label }}</span>
                    <span class="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-sky-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-sky-400">
                      {{ src.key }}:
                    </span>
                  </div>
                  <p class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{{ src.desc }}</p>
                </div>
              </div>

              <div class="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                <span class="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  synced
                </span>
                <span>EventHub v1.0</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         EVENT REGISTRY PREVIEW
         ============================================ -->
    <section id="registry" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div class="max-w-xl">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Registry Preview
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Every event,
              <span class="text-zinc-400 dark:text-zinc-500"> one catalogue.</span>
            </h2>
            <p class="mt-2 text-[14px] text-zinc-600 dark:text-zinc-400">
              Browse EventBase components by category — each one versioned, sourced, and ready for your Pointy-lang workflow.
            </p>
          </div>
          <RouterLink
            to="/products/eventhub/browse"
            class="inline-flex h-9 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
          >
            Browse full registry →
          </RouterLink>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="evt in eventPreview"
            :key="evt.name"
            class="rounded-lg border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/50"
          >
            <div class="mb-3 flex items-center justify-between gap-2">
              <span class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ evt.name }}</span>
              <span class="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                {{ evt.version }}
              </span>
            </div>
            <div class="flex items-center justify-between">
              <span class="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                <span class="text-sky-700 dark:text-sky-400">{{ evt.source }}:</span>{{ evt.name }}
              </span>
              <span class="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                {{ evt.category }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         HOW IT WORKS
         ============================================ -->
    <section id="how" class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            How it works
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Three steps to versioned events.
          </h2>
        </div>

        <div class="grid gap-4 md:grid-cols-3">
          <div
            v-for="step in howSteps"
            :key="step.num"
            class="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <div>
              <div class="mb-3 font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">{{ step.num }}</div>
              <h3 class="text-base font-semibold text-zinc-950 dark:text-zinc-50">{{ step.title }}</h3>
              <p class="mt-2 mb-5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{{ step.desc }}</p>
            </div>
            <div class="overflow-x-auto rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
              <PointyCode v-if="step.pointy" :code="step.cmd" />
              <pre v-else class="font-mono text-xs text-zinc-700 dark:text-zinc-300">{{ step.cmd }}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         PUBLISH SECTION
         ============================================ -->
    <section id="publish" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-6">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Publish
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Ship immutable references your teams
              <span class="text-zinc-400 dark:text-zinc-500"> can trust.</span>
            </h2>
            <p class="mt-3 text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              Publish your EventBase classes to any registry with semantic versions, checksums, and clear compatibility bands. Downstream workflows pin to the exact version they tested — and the runtime resolves it at execution time.
            </p>

            <ul class="mt-6 space-y-2.5">
              <li class="flex items-start gap-2.5 text-[13.5px] text-zinc-700 dark:text-zinc-300">
                <svg class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Semantic version pins — <code class="rounded border border-zinc-200 bg-zinc-100 px-1.5 py-0.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900">@v2.1.0</code></span>
              </li>
              <li class="flex items-start gap-2.5 text-[13.5px] text-zinc-700 dark:text-zinc-300">
                <svg class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>SHA-256 checksums for every artifact</span>
              </li>
              <li class="flex items-start gap-2.5 text-[13.5px] text-zinc-700 dark:text-zinc-300">
                <svg class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                </svg>
                <span>Compatibility bands — declare what you support</span>
              </li>
            </ul>
          </div>

          <div class="space-y-4 lg:col-span-6">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              <div class="border-b border-zinc-200 bg-zinc-50/70 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                publish.sh
              </div>
              <div class="overflow-x-auto p-4">
                <pre class="font-mono text-xs leading-6 text-zinc-700 dark:text-zinc-300"><code><span class="text-zinc-400">$</span> <span class="font-medium text-zinc-950 dark:text-zinc-100">eventhub publish</span> \
  <span class="text-zinc-500">--source</span> <span class="text-sky-700 dark:text-sky-400">pypi</span> \
  <span class="text-zinc-500">--name</span> <span class="font-medium text-zinc-950 dark:text-zinc-100">RestApiExtract</span> \
  <span class="text-zinc-500">--version</span> <span class="text-amber-700 dark:text-amber-300">2.1.0</span> \
  <span class="text-zinc-500">--compat</span> <span class="text-emerald-700 dark:text-emerald-400">^2.0</span></code></pre>
              </div>
            </div>

            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              <div class="border-b border-zinc-200 bg-zinc-50/70 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                workflow.pointy
              </div>
              <div class="overflow-x-auto p-4">
                <PointyCode :code="workflowSnippet" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         CTA SECTION
         ============================================ -->
    <section class="bg-white py-16 sm:py-24 dark:bg-zinc-950">
      <div class="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
          Ready when you are.
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Open the preview registry, or jump back to the platform for the full Volnux story.
        </p>

        <div class="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
          <RouterLink
            to="/products/eventhub/browse"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <span>Browse the registry</span>
            <span aria-hidden="true">→</span>
          </RouterLink>
          <RouterLink
            to="/"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Volnux home →
          </RouterLink>
        </div>

        <p class="mt-6 font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
          The live event catalogue and detail pages are in development — the preview registry remains available from this build.
        </p>
      </div>
    </section>
  </main>
</template>
