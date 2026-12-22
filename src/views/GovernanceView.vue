<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PointyCode from '@/components/PointyCode.vue'

const heroGuarantees = [
  { label: 'Readability', desc: 'Any stakeholder can understand' },
  { label: 'Auditability', desc: 'Full replay capability' },
  { label: 'Traceability', desc: 'Every decision recorded' },
  { label: 'Interventability', desc: 'Pause, reroute, replay' },
]

const heroStats = [
  { value: '73%', label: 'of incidents traced to ungoverned automation' },
  { value: '4×', label: 'faster resolution with audit-ready workflows' },
  { value: '0', label: 'extra code to achieve governance in Volnux' },
  { value: '100%', label: 'of Volnux workflows auditable by default' },
]

const pillars = [
  {
    num: '01',
    title: 'Transparency',
    span: 'See through the machine',
    desc: 'Every workflow is readable by non-engineers. The definition is the documentation. No gap between intent and implementation.',
  },
  {
    num: '02',
    title: 'Auditability',
    span: 'Every move recorded',
    desc: 'Every execution is traced. Every state transition, branch decision, and retry is recorded and replayable on demand.',
  },
  {
    num: '03',
    title: 'Accountability',
    span: 'Names on every action',
    desc: 'Every workflow has an owner. Every component has a publisher. Every change has a version.',
  },
  {
    num: '04',
    title: 'Interventability',
    span: 'Control at any moment',
    desc: 'Running workflows can be paused, inspected, rerouted, or replayed from any checkpoint. Operators have real controls.',
  },
]

const costCards = [
  {
    tag: 'Regulatory',
    title: 'Compliance exposure',
    desc: 'GDPR, SOC 2, HIPAA increasingly require explainability. Ungoverned workflows cannot provide it.',
  },
  {
    tag: 'Operational',
    title: 'Black-box debugging',
    desc: 'Without an audit trail, root cause analysis takes days instead of minutes.',
  },
  {
    tag: 'Organisational',
    title: 'Knowledge rot',
    desc: 'Engineers leave. Documentation goes stale. Critical automation becomes unmaintainable legacy.',
  },
  {
    tag: 'Strategic',
    title: 'AI deployment risk',
    desc: 'Deploying agents without governance is not a technical risk — it is a business risk.',
  },
]

const approvalCode = `# A compliance officer can read this
SubmitRequest -> Review * 2(
  approved -> Provision -> Notify,
  rejected -> LogDecision -> Notify,
  timeout -> EscalateToManager
)`

const otelEntries = [
  { key: 'otel.trace_id', val: '"4bf92f3577b34da6"', kind: 'string' as const },
  { key: 'otel.span_id', val: '"00f067aa0ba902b7"', kind: 'string' as const },
  { key: 'checkpoint', val: '"review:attempt_2"', kind: 'string' as const },
  { key: 'branch_taken', val: '"approved"', kind: 'ok' as const },
  { key: 'duration_ms', val: '142', kind: 'number' as const },
]

const cliCommands = [
  { cmd: 'volnux pause', flag: '--workflow', arg: 'etl-daily' },
  { cmd: 'volnux inspect', flag: '--checkpoint', arg: 'last' },
  { cmd: 'volnux replay', flag: '--from', arg: 'review:attempt_1' },
  { cmd: 'volnux reroute', flag: '--node', arg: 'Transform' },
]

const features = [
  { num: '01', title: 'Pointy-lang readability', desc: 'Arrow-based syntax that expresses full control flow — parallelism, retries, and conditional branching.' },
  { num: '02', title: 'OpenTelemetry traces', desc: 'Complete OTEL trace per execution covering all nodes, edges, branches, retries, and checkpoints.' },
  { num: '03', title: 'Automatic checkpointing', desc: 'Execution is checkpointed at every boundary. Checkpoints are governance records — replayable on demand.' },
  { num: '04', title: 'Versioned components', desc: 'Every EventBase component is version-pinned. The execution record captures the exact resolved version.' },
  { num: '05', title: 'Runtime intervention', desc: 'Pause, inspect, reroute, replay — without modifying code or redeploying.' },
  { num: '06', title: 'P2P mesh accountability', desc: 'Node annotations create an explicit execution topology. Every task is traceable to its node.' },
  { num: '07', title: 'EventHub manifests', desc: 'Structured version history, deprecation notices, parameter schemas, and evaluation strategies.' },
]

const outcomes = [
  'Pass regulatory audits with execution traces, not narratives',
  'Reduce MTTR by tracing incidents to root cause in minutes',
  'Deploy AI agents with explainability built in from day one',
  'Onboard engineers in days with self-documenting workflows',
  'Scale automation without accumulating governance debt',
  'Replace tribal knowledge with auditable process definitions',
]

const useCaseItems = [
  {
    title: 'Regulatory compliance',
    subtitle: 'Finance · Healthcare · Insurance',
    desc: 'Every execution is a compliance record. The workflow definition is the policy. The OTEL trace is the evidence.',
    tags: ['GDPR', 'SOC 2', 'HIPAA', 'Audit Trail'],
  },
  {
    title: 'Operational resilience',
    subtitle: 'Platform engineering · SRE',
    desc: 'When a pipeline fails at 2am, Volnux gives operators a precise replay of every execution.',
    tags: ['Incident Response', 'Root Cause', 'Checkpointing'],
  },
  {
    title: 'AI governance',
    subtitle: 'ML engineering · AI products',
    desc: 'Every LLM call traced back to its input. AI that is explainable without custom instrumentation.',
    tags: ['LLM Tracing', 'Agent Decisions', 'Explainability'],
  },
  {
    title: 'Workflow engineering',
    subtitle: 'Data engineering · Platforms',
    desc: 'Build pipelines any engineer can understand and any auditor can review.',
    tags: ['Self-Documenting', 'Version Control', 'Onboarding'],
  },
]

const principles = [
  {
    num: '01',
    title: 'Governance is not a feature',
    desc: 'It is the foundation. Every system is designed so that governance is the path of least resistance, not an add-on.',
  },
  {
    num: '02',
    title: 'Auditability is structural',
    desc: 'You cannot opt out. Every execution produces a complete trace. Every state transition is recorded. Compliance is the default state.',
  },
  {
    num: '03',
    title: 'Intervention is first-class',
    desc: 'Pause, inspect, reroute, replay — without modifying code or redeploying. Operators are not passengers.',
  },
]
</script>

<template>
  <main class="bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
    <!-- ============================================
         HERO SECTION
         ============================================ -->
    <section class="border-b border-zinc-200 dark:border-zinc-800/80">
      <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div class="grid items-center gap-12 lg:grid-cols-12">
          <!-- Left -->
          <div class="lg:col-span-6">
            <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Volnux — Workflow Governance</span>
            </div>

            <h1 class="mb-5 text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
              The systems that run your business
              <span class="text-zinc-400 dark:text-zinc-500"> deserve to be understood.</span>
            </h1>

            <p class="mb-8 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              Workflow governance is the practice of making every automated process readable, auditable, and controllable by everyone with a stake in it — not just the engineers who built it.
              <span class="font-medium text-zinc-950 dark:text-zinc-100"> Volnux makes this the default.</span>
            </p>

            <div class="flex flex-col gap-2.5 sm:flex-row">
              <a
                href="#volnux-approach"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>See how it works</span>
                <span aria-hidden="true">→</span>
              </a>
              <RouterLink
                to="/"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                ← Back to home
              </RouterLink>
            </div>
          </div>

          <!-- Right: Guarantees Card -->
          <div class="lg:col-span-6">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50">
              <div class="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/70 px-5 py-3 dark:border-zinc-800 dark:bg-zinc-900">
                <div>
                  <div class="text-xs font-semibold text-zinc-950 dark:text-zinc-50">Governance guarantees</div>
                  <div class="text-[11px] text-zinc-500 dark:text-zinc-400">Built into every Volnux workflow</div>
                </div>
                <span class="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Default on
                </span>
              </div>

              <div class="divide-y divide-zinc-200 dark:divide-zinc-800">
                <div
                  v-for="item in heroGuarantees"
                  :key="item.label"
                  class="flex items-center justify-between px-5 py-3.5"
                >
                  <div>
                    <div class="text-sm font-medium text-zinc-950 dark:text-zinc-100">{{ item.label }}</div>
                    <div class="text-xs text-zinc-500 dark:text-zinc-400">{{ item.desc }}</div>
                  </div>
                  <svg class="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Stats Strip -->
        <div class="mt-12 grid grid-cols-2 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-zinc-50/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div v-for="stat in heroStats" :key="stat.label" class="px-5 py-4">
            <div class="font-mono text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              {{ stat.value }}
            </div>
            <div class="mt-1 text-xs leading-snug text-zinc-500 dark:text-zinc-400">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         THE FOUR PILLARS
         ============================================ -->
    <section class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            The four pillars
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            What every governed workflow needs
          </h2>
        </div>

        <div class="grid divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white sm:grid-cols-2 sm:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div
            v-for="(pillar, i) in pillars"
            :key="pillar.title"
            class="p-6 sm:p-8"
            :class="[
              i % 2 === 1 ? 'sm:border-l sm:border-zinc-200 sm:dark:border-zinc-800' : '',
              i >= 2 ? 'sm:border-t sm:border-zinc-200 sm:dark:border-zinc-800' : '',
            ]"
          >
            <div class="mb-3 flex items-center justify-between">
              <span class="font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">{{ pillar.num }}</span>
              <span class="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{{ pillar.span }}</span>
            </div>
            <h3 class="text-base font-semibold text-zinc-950 dark:text-zinc-50">{{ pillar.title }}</h3>
            <p class="mt-2 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">{{ pillar.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         THE COST OF UNGOVERNED AUTOMATION
         ============================================ -->
    <section id="why" class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            The cost
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            The cost of ungoverned automation
          </h2>
        </div>

        <div class="grid divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div v-for="card in costCards" :key="card.title" class="p-6">
            <span class="mb-4 inline-block rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              {{ card.tag }}
            </span>
            <h3 class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ card.title }}</h3>
            <p class="mt-1.5 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{{ card.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         HOW IT WORKS — APPROACH CARDS
         ============================================ -->
    <section id="volnux-approach" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            How it works
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Governance built into the language itself.
          </h2>
        </div>

        <div class="grid gap-4 lg:grid-cols-3">
          <!-- 01: Readable by design -->
          <div class="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div>
              <div class="mb-3 flex items-center justify-between">
                <span class="font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">01</span>
                <span class="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">A language humans can read</span>
              </div>
              <h3 class="text-base font-semibold text-zinc-950 dark:text-zinc-50">Readable by design</h3>
              <p class="mt-2 mb-5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                Pointy-lang is a declarative DSL that reads like plain language. Control flow, parallelism, retries, and conditional routing are all visible in the workflow definition itself.
              </p>
            </div>
            <div class="overflow-hidden rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
              <div class="border-b border-zinc-200 bg-white px-3.5 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                approval-flow.pointy
              </div>
              <div class="overflow-x-auto p-3.5">
                <PointyCode :code="approvalCode" />
              </div>
            </div>
          </div>

          <!-- 02: Auditable by default -->
          <div class="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div>
              <div class="mb-3 flex items-center justify-between">
                <span class="font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">02</span>
                <span class="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">You get this for free</span>
              </div>
              <h3 class="text-base font-semibold text-zinc-950 dark:text-zinc-50">Auditable by default</h3>
              <p class="mt-2 mb-5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                Every Volnux execution emits a complete OpenTelemetry trace automatically. Every state transition, every retry attempt, every checkpoint is recorded without extra code.
              </p>
            </div>
            <div class="overflow-hidden rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
              <div class="border-b border-zinc-200 bg-white px-3.5 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                audit-trail.otel
              </div>
              <div class="overflow-x-auto p-3.5">
                <pre class="font-mono text-xs leading-6"><code><span class="text-zinc-400 dark:text-zinc-500"># Every node emits a trace span</span>
<template v-for="(entry, idx) in otelEntries" :key="entry.key"><span class="text-sky-700 dark:text-sky-400">{{ entry.key.padEnd(14) }}</span><span class="text-zinc-400 dark:text-zinc-500">= </span><span
  :class="{
    'text-emerald-700 dark:text-emerald-400': entry.kind === 'ok',
    'text-amber-700 dark:text-amber-300': entry.kind === 'string' || entry.kind === 'number',
  }"
>{{ entry.val }}</span>{{ idx < otelEntries.length - 1 ? '\n' : '' }}</template></code></pre>
              </div>
            </div>
          </div>

          <!-- 03: Interventable at runtime -->
          <div class="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div>
              <div class="mb-3 flex items-center justify-between">
                <span class="font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">03</span>
                <span class="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">Pause. Breathe. Fix.</span>
              </div>
              <h3 class="text-base font-semibold text-zinc-950 dark:text-zinc-50">Interventable at runtime</h3>
              <p class="mt-2 mb-5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                Volnux workflows can be paused mid-execution, inspected at any checkpoint, rerouted to a different node, or replayed from a known-good state.
              </p>
            </div>
            <div class="overflow-hidden rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
              <div class="border-b border-zinc-200 bg-white px-3.5 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                runtime-control.sh
              </div>
              <div class="overflow-x-auto p-3.5">
                <pre class="font-mono text-xs leading-6"><code><template v-for="(c, idx) in cliCommands" :key="c.cmd"><span class="font-medium text-zinc-950 dark:text-zinc-100">{{ c.cmd }}</span> <span class="text-zinc-500 dark:text-zinc-400">{{ c.flag }}</span> <span class="text-emerald-700 dark:text-emerald-400">{{ c.arg }}</span>{{ idx < cliCommands.length - 1 ? '\n' : '' }}</template></code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         CAPABILITIES
         ============================================ -->
    <section id="features" class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Capabilities
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Every governance capability,
              <span class="text-zinc-400 dark:text-zinc-500"> built in.</span>
            </h2>
          </div>

          <div class="lg:col-span-7">
            <div class="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div v-for="feature in features" :key="feature.title" class="flex gap-4 p-5 sm:p-6">
                <span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 font-mono text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  {{ feature.num }}
                </span>
                <div>
                  <h3 class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ feature.title }}</h3>
                  <p class="mt-1 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">{{ feature.desc }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         BUSINESS VALUE + OUTCOMES
         ============================================ -->
    <section id="business" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-6">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Business value
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Governance as a
              <span class="text-zinc-400 dark:text-zinc-500"> business capability.</span>
            </h2>
            <p class="mt-4 text-[14.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              Workflow governance is not an IT concern. It is a business capability that determines how confidently an organisation can operate at scale, respond to audits, deploy AI, and hold its automated systems accountable.
            </p>
            <p class="mt-3 text-[14.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              The organisations that win the next decade will not be the ones that automate the most — they will be the ones that can explain, audit, and govern what their automation is doing.
            </p>
          </div>

          <div class="lg:col-span-6">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50">
              <div class="border-b border-zinc-200 bg-zinc-50/70 px-5 py-3 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                Outcomes
              </div>
              <ul class="divide-y divide-zinc-200 dark:divide-zinc-800">
                <li
                  v-for="outcome in outcomes"
                  :key="outcome"
                  class="flex items-start gap-3 px-5 py-3.5 text-[13.5px] text-zinc-700 dark:text-zinc-300"
                >
                  <svg class="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{{ outcome }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         APPLICATIONS
         ============================================ -->
    <section class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Applications
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Where it matters most
          </h2>
        </div>

        <div class="grid divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div v-for="item in useCaseItems" :key="item.title" class="flex flex-col justify-between p-6">
            <div>
              <h3 class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ item.title }}</h3>
              <p class="mt-0.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{{ item.subtitle }}</p>
              <p class="mt-3 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{{ item.desc }}</p>
            </div>
            <div class="mt-5 flex flex-wrap gap-1.5">
              <span
                v-for="tag in item.tags"
                :key="tag"
                class="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         GOVERNANCE PRINCIPLES
         ============================================ -->
    <section id="principles" class="bg-zinc-50/60 py-16 sm:py-20 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Design
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Governance principles.
          </h2>
        </div>

        <div class="grid divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white md:grid-cols-3 md:divide-x md:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div v-for="principle in principles" :key="principle.num" class="p-6 sm:p-7">
            <div class="mb-3 font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">
              {{ principle.num }}
            </div>
            <h3 class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ principle.title }}</h3>
            <p class="mt-2 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">{{ principle.desc }}</p>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
