<script setup lang="ts">
import { onMounted, onUnmounted, ref, computed } from 'vue'
import PointyCode from '@/components/PointyCode.vue'

const heroCode = `# AI pipeline with parallel validation
LoadUsers |-> MAP<ValidateProfile>
  -> EnrichWithAI[node="gpu-cluster"] * 3
  -> Process(
    success -> Store -> NotifyTeam,
    failure -> Quarantine -> AlertOps
  )`

// ============================================
// TYPED TEXT EFFECT
// ============================================
const heroWords = ['think', 'flow', 'scale', 'govern']
const currentWordIndex = ref(0)
const displayedText = ref('')
const isDeleting = ref(false)
let typeTimer: ReturnType<typeof setTimeout> | null = null

function typeEffect() {
  const currentWord = heroWords[currentWordIndex.value]

  if (isDeleting.value) {
    displayedText.value = currentWord.substring(0, displayedText.value.length - 1)
  } else {
    displayedText.value = currentWord.substring(0, displayedText.value.length + 1)
  }

  let delay = isDeleting.value ? 50 : 100
  if (!isDeleting.value && displayedText.value === currentWord) {
    isDeleting.value = true
    delay = 2000
  } else if (isDeleting.value && displayedText.value === '') {
    isDeleting.value = false
    currentWordIndex.value = (currentWordIndex.value + 1) % heroWords.length
    delay = 450
  }
  typeTimer = setTimeout(typeEffect, delay)
}

// ============================================
// ACTIVE TAB
// ============================================
const activeTab = ref<'ai' | 'data' | 'streaming' | 'automation'>('ai')

// ============================================
// DATA (Messaging preserved verbatim)
// ============================================
const stats = [
  { value: '10x', label: 'Faster deployment' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '50+', label: 'Enterprise teams' },
]

const problems = [
  { icon: 'M12 14l9-5-9-5-9 5 9 5z', title: 'Unreadable', desc: 'Your workflows require senior engineers to debug' },
  { icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z', title: 'No Governance', desc: 'Compliance asks what it does. You read source code' },
  { icon: 'M13 10V3L4 14h7v7l9-11h-7z', title: 'Single Point', desc: 'One scheduler, one database, one failure mode' },
  { icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', title: 'AI Afterthought', desc: 'Checkpointing bolted on. Not built for agents' },
]

const features = [
  {
    icon: '→',
    title: 'Pointy-lang',
    desc: 'A declarative workflow language that reads like plain English. Express control flow, parallelism, retries, and branching in syntax anyone can understand.',
    wide: true,
    code: `LoadUsers |-> MAP<ValidateProfile>
  -> Process(
    success -> Save -> NotifyTeam,
    failure -> Retry * 3
  )`,
  },
  {
    icon: '⬡',
    title: 'Decentralised P2P',
    desc: 'No central scheduler. No single point of failure. Dispatch tasks to any node or Celery worker.',
    code: `Extract[node="warehouse"]
  -> Transform[executor="celery"]
  -> Load`,
  },
  {
    icon: '↓',
    title: 'Runtime Assembly',
    desc: 'Pull EventBase implementations from PyPI, Git, or private registries at execution time.',
    code: `pypi:Extract@v1.2.2
  -> git:Transform@v3.1
  -> local:Load`,
  },
  {
    icon: '◎',
    title: 'Smart Checkpointing',
    desc: 'Every execution checkpointed automatically. Rehydrate from last known state on any available node.',
  },
  {
    icon: '◈',
    title: 'OpenTelemetry Native',
    desc: 'Every state transition traced automatically. Full audit trails without asking engineers for them.',
  },
]

const useCases: Record<
  string,
  {
    title: string
    subtitle: string
    desc: string
    points: string[]
    code: string
  }
> = {
  ai: {
    title: 'AI Workflows',
    subtitle: 'Orchestrate agents with confidence',
    desc: 'Multi-agent pipelines need reliable execution, automatic checkpointing across LLM calls, and conditional routing.',
    points: ['Checkpoint across async LLM calls', 'Conditional routing based on model output', 'Full OTEL trace for every decision'],
    code: `IngestQuery -> RouteIntent(
  data -> LoadContext -> GenerateResponse,
  action -> ValidatePermission -> Execute * 3,
  unknown -> EscalateToHuman
)`,
  },
  data: {
    title: 'Data Pipelines',
    subtitle: 'ETL that anyone can audit',
    desc: 'Replace fragile scripts with readable, versioned workflows any engineer can write and any stakeholder can review.',
    points: ['Versioned connectors from PyPI', 'Parallel extraction with sync barriers', 'Full lineage via OTEL'],
    code: `PostgresExtract@v2.1 |->
  MAP<Normalise> || Validate
  -> Process(
    valid -> SnowflakeLoad,
    invalid -> Quarantine
  )`,
  },
  streaming: {
    title: 'Streaming',
    subtitle: 'Continuous data, readable pipelines',
    desc: 'Handle continuous data flows with parallel processing, adaptive buffering, and stateful execution.',
    points: ['Parallel stream processing', 'Adaptive buffering', 'Dead letter routing'],
    code: `KafkaIngest |->
  MAP<ValidateEvent> || Checkpoint
  -> Enrich[executor="celery"]
  -> Aggregate -> Sink`,
  },
  automation: {
    title: 'Automation',
    subtitle: 'Business process in plain language',
    desc: 'Express approval workflows and event-driven processes in language your entire organisation understands.',
    points: ['Conditional approval paths', 'Timeout and escalation', 'Complete audit trail'],
    code: `SubmitRequest -> Review * 2(
  approved -> Provision -> Notify,
  rejected -> Log -> Notify,
  timeout -> EscalateToManager
)`,
  },
}

const governancePillars = [
  { num: '01', title: 'Readable', desc: 'Pointy-lang IS the workflow. What you read is what executes.' },
  { num: '02', title: 'Auditable', desc: 'Every execution produces OpenTelemetry traces. Full replay capability.' },
  { num: '03', title: 'Interventable', desc: 'Pause, reroute, replay from checkpoint. Operator controls without code.' },
  { num: '04', title: 'Composable', desc: 'Teams publish to registry. Others consume by name. No shared codebases.' },
]

const comparisonRows = [
  { feature: 'Human-readable syntax', volnux: true, airflow: false, prefect: false, temporal: false },
  { feature: 'Decentralised P2P', volnux: true, airflow: false, prefect: false, temporal: false },
  { feature: 'Runtime assembly', volnux: true, airflow: false, prefect: false, temporal: false },
  { feature: 'Native AI support', volnux: true, airflow: 'partial', prefect: 'partial', temporal: 'partial' },
  { feature: 'Non-engineer readable', volnux: true, airflow: false, prefect: false, temporal: false },
  { feature: 'Built-in governance', volnux: true, airflow: 'partial', prefect: 'partial', temporal: 'partial' },
  { feature: 'No central scheduler', volnux: true, airflow: false, prefect: false, temporal: false },
]

const currentUseCase = computed(() => useCases[activeTab.value])

onMounted(() => {
  typeEffect()
})

onUnmounted(() => {
  if (typeTimer !== null) {
    clearTimeout(typeTimer)
    typeTimer = null
  }
})
</script>

<template>
  <main class="bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
    <!-- ============================================
         HERO SECTION
         ============================================ -->
    <section id="hero" class="relative border-b border-zinc-200 dark:border-zinc-800/80">
      <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <!-- Left: Copy -->
          <div class="lg:col-span-6">
            <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Now in Early Access</span>
            </div>

            <h1 class="mb-5 text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-[3.5rem]">
              Workflows that
              <br />
              <span class="text-zinc-950 underline decoration-zinc-300 decoration-2 underline-offset-8 dark:text-zinc-50 dark:decoration-zinc-700">{{ displayedText }}</span><span class="ml-0.5 inline-block h-[0.9em] w-[2px] translate-y-1 animate-pulse bg-zinc-400 align-baseline dark:bg-zinc-500" />
            </h1>

            <p class="mb-8 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              Volnux is the execution layer for the AI age. Write distributed workflows in
              <span class="font-medium text-zinc-950 dark:text-zinc-100">Pointy-lang</span> — a declarative DSL that engineers deploy and stakeholders understand.
            </p>

            <div class="mb-10 flex flex-col gap-2.5 sm:flex-row">
              <a
                href="#"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>Get Early Access</span>
                <span aria-hidden="true">→</span>
              </a>
              <a
                href="#features"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                See how it works
              </a>
            </div>

            <!-- Stats Strip -->
            <div class="grid grid-cols-3 divide-x divide-zinc-200 rounded-lg border border-zinc-200 bg-zinc-50/60 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div v-for="stat in stats" :key="stat.label" class="px-4 py-3">
                <div class="font-mono text-xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50 sm:text-2xl">
                  {{ stat.value }}
                </div>
                <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- Right: Crisp IDE Code Frame -->
          <div class="lg:col-span-6">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/60">
              <!-- Editor Header -->
              <div class="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                <div class="flex items-center gap-2">
                  <span class="font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200">workflow.pointy</span>
                  <span class="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                    Pointy-lang v2.1
                  </span>
                </div>
                <div class="flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>P2P Mesh · Connected</span>
                </div>
              </div>

              <!-- Code Body -->
              <div class="overflow-x-auto bg-white p-5 dark:bg-zinc-950">
                <PointyCode :code="heroCode" show-line-numbers size="sm" />
              </div>

              <!-- Editor Status Footer -->
              <div class="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-zinc-50/70 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                <div class="flex items-center gap-3">
                  <span class="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    compiled
                  </span>
                  <span class="text-zinc-300 dark:text-zinc-700">|</span>
                  <span>3 nodes active</span>
                </div>
                <span class="text-zinc-400 dark:text-zinc-500">CFG · OTEL enabled</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         PROBLEM SECTION
         ============================================ -->
    <section id="problem" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            The Problem
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Current tools were built for engineers.
            <span class="text-zinc-400 dark:text-zinc-500"> Forgotten by everyone else.</span>
          </h2>
        </div>

        <div class="grid divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div
            v-for="problem in problems"
            :key="problem.title"
            class="p-6"
          >
            <div class="mb-4 flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" :d="problem.icon" />
              </svg>
            </div>
            <h3 class="mb-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ problem.title }}</h3>
            <p class="text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{{ problem.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         FEATURES SECTION
         ============================================ -->
    <section id="features" class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Platform
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Everything your workflows need
          </h2>
        </div>

        <div class="grid gap-4 lg:grid-cols-3">
          <!-- Wide Pointy-lang card -->
          <div class="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 lg:col-span-2 dark:border-zinc-800 dark:bg-zinc-900/40">
            <div>
              <div class="mb-3 flex items-center gap-2.5">
                <span class="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 font-mono text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">→</span>
                <h3 class="text-base font-semibold text-zinc-950 dark:text-zinc-50">Pointy-lang</h3>
              </div>
              <p class="mb-5 max-w-xl text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                A declarative workflow language that reads like plain English. Express control flow, parallelism, retries, and branching in syntax anyone can understand.
              </p>
            </div>
            <div class="overflow-x-auto rounded-md border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <PointyCode :code="features[0].code!" />
            </div>
          </div>

          <!-- Remaining feature cards -->
          <div
            v-for="feature in features.slice(1)"
            :key="feature.title"
            class="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <div>
              <div class="mb-3 flex items-center gap-2.5">
                <span class="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 font-mono text-xs font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                  {{ feature.icon }}
                </span>
                <h3 class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ feature.title }}</h3>
              </div>
              <p class="text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400" :class="feature.code ? 'mb-4' : ''">
                {{ feature.desc }}
              </p>
            </div>
            <div v-if="feature.code" class="overflow-x-auto rounded-md border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-950">
              <PointyCode :code="feature.code" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         USE CASES SECTION
         ============================================ -->
    <section id="usecases" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Use Cases
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Built for what matters
            </h2>
          </div>

          <!-- Segmented Tabs -->
          <div class="inline-flex flex-wrap gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-900">
            <button
              v-for="key in (['ai', 'data', 'streaming', 'automation'] as const)"
              :key="key"
              type="button"
              class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
              :class="
                activeTab === key
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                  : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
              "
              @click="activeTab = key"
            >
              {{ useCases[key].title }}
            </button>
          </div>
        </div>

        <div class="rounded-lg border border-zinc-200 bg-white p-6 sm:p-8 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div class="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h3 class="text-lg font-semibold text-zinc-950 dark:text-zinc-50">{{ currentUseCase.subtitle }}</h3>
              <p class="mt-2 text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                {{ currentUseCase.desc }}
              </p>
              <ul class="mt-5 space-y-2.5">
                <li
                  v-for="point in currentUseCase.points"
                  :key="point"
                  class="flex items-center gap-2.5 text-[13px] text-zinc-700 dark:text-zinc-300"
                >
                  <svg class="h-4 w-4 flex-shrink-0 text-zinc-900 dark:text-zinc-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>

            <div class="overflow-hidden rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
              <div class="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-2 dark:border-zinc-800 dark:bg-zinc-900">
                <span class="font-mono text-xs text-zinc-500 dark:text-zinc-400">{{ activeTab }}.pointy</span>
                <span class="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500">pointy-lang</span>
              </div>
              <div class="overflow-x-auto p-4">
                <PointyCode :code="currentUseCase.code" show-line-numbers size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         GOVERNANCE SECTION
         ============================================ -->
    <section id="governance" class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Governance
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Governance is not a feature.
            <span class="text-zinc-400 dark:text-zinc-500"> It is the foundation.</span>
          </h2>
        </div>

        <div class="grid divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div v-for="pillar in governancePillars" :key="pillar.title" class="p-6">
            <div class="mb-3 font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">{{ pillar.num }}</div>
            <h3 class="mb-1.5 text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ pillar.title }}</h3>
            <p class="text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{{ pillar.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         COMPARISON SECTION
         ============================================ -->
    <section id="comparison" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Comparison
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Not a scheduler.
            <span class="text-zinc-400 dark:text-zinc-500"> Something new.</span>
          </h2>
        </div>

        <div class="overflow-x-auto rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50">
          <table class="w-full text-left text-[13px]">
            <thead>
              <tr class="border-b border-zinc-200 bg-zinc-50/80 text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                <th class="px-5 py-3.5">Capability</th>
                <th class="bg-zinc-100/70 px-5 py-3.5 text-center font-semibold text-zinc-950 dark:bg-zinc-800/60 dark:text-zinc-50">Volnux</th>
                <th class="px-5 py-3.5 text-center">Airflow</th>
                <th class="px-5 py-3.5 text-center">Prefect</th>
                <th class="px-5 py-3.5 text-center">Temporal</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-zinc-200/80 dark:divide-zinc-800/70">
              <tr
                v-for="row in comparisonRows"
                :key="row.feature"
                class="transition-colors hover:bg-zinc-50/70 dark:hover:bg-zinc-800/30"
              >
                <td class="px-5 py-3.5 font-medium text-zinc-900 dark:text-zinc-100">{{ row.feature }}</td>
                <td class="bg-zinc-100/40 px-5 py-3.5 text-center text-zinc-950 dark:bg-zinc-800/30 dark:text-zinc-50">
                  <svg class="mx-auto h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.25" d="M5 13l4 4L19 7" />
                  </svg>
                </td>
                <td class="px-5 py-3.5 text-center font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  <span v-if="row.airflow === true" class="text-zinc-700 dark:text-zinc-300">✓</span>
                  <span v-else-if="row.airflow === 'partial'" class="text-zinc-500 dark:text-zinc-400">Partial</span>
                  <span v-else>—</span>
                </td>
                <td class="px-5 py-3.5 text-center font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  <span v-if="row.prefect === true" class="text-zinc-700 dark:text-zinc-300">✓</span>
                  <span v-else-if="row.prefect === 'partial'" class="text-zinc-500 dark:text-zinc-400">Partial</span>
                  <span v-else>—</span>
                </td>
                <td class="px-5 py-3.5 text-center font-mono text-xs text-zinc-400 dark:text-zinc-500">
                  <span v-if="row.temporal === true" class="text-zinc-700 dark:text-zinc-300">✓</span>
                  <span v-else-if="row.temporal === 'partial'" class="text-zinc-500 dark:text-zinc-400">Partial</span>
                  <span v-else>—</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- ============================================
         CTA SECTION
         ============================================ -->
    <section class="bg-white py-20 dark:bg-zinc-950">
      <div class="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 class="mb-3 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
          Ready to build workflows that think?
        </h2>
        <p class="mx-auto mb-8 max-w-xl text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
          Join hundreds of teams using Volnux to orchestrate AI workflows, data pipelines, and business processes.
        </p>
        <div class="flex flex-col items-center justify-center gap-2.5 sm:flex-row">
          <a
            href="#"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <span>Get Early Access</span>
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="mailto:hello@volnux.ai"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Talk to Sales
          </a>
        </div>
      </div>
    </section>
  </main>
</template>
