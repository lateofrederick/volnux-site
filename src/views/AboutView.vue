<script setup lang="ts">
import { RouterLink } from 'vue-router'

const heroStats = [
  { value: '4', label: 'Stack layers' },
  { value: '0', label: 'Central schedulers' },
  { value: '1', label: 'DSL to learn' },
]

const timeline = [
  {
    num: '01',
    phase: 'The Problem',
    body: 'Every organisation running at scale is running on automation. Data pipelines orchestrate decisions worth millions. AI agents execute actions without supervision. Approval workflows route through five systems before reaching a human.',
  },
  {
    num: '02',
    phase: 'The Insight',
    body: 'The infrastructure that runs all of this was designed for a world that no longer exists. Central schedulers built for batch ETL jobs are now expected to orchestrate AI inference pipelines. Workflow definitions live in source code that only senior engineers can read.',
  },
  {
    num: '03',
    phase: 'The Conviction',
    body: 'Volnux was founded to solve it — not with a better scheduler or a simpler SDK, but with a fundamentally different architecture. A decentralised P2P execution mesh. A purpose-built DSL readable by every stakeholder. OpenTelemetry tracing baked into every state transition. Governance that is structural, not bolted on.',
  },
]

const values = [
  {
    num: '01',
    title: 'Governance is structural',
    desc: 'A workflow that cannot be audited, explained, or intervened upon is not ready for production. Every Volnux system is designed so governance is the path of least resistance — not an add-on, not a checkbox.',
  },
  {
    num: '02',
    title: 'Decentralisation by default',
    desc: 'Central schedulers are single points of failure and single points of control. Every Volnux system operates without a coordinator — nodes negotiate, tasks self-route, failures self-heal without a command chain.',
  },
  {
    num: '03',
    title: 'The definition is the documentation',
    desc: 'Separate docs always go stale. When the workflow definition itself is readable by any stakeholder, governance is self-maintaining as the system evolves. Pointy-lang is executable documentation.',
  },
  {
    num: '04',
    title: 'Infrastructure should be boring',
    desc: 'Workflow engines should be the least interesting part of your stack — reliable, transparent, invisible when things go well. Excitement in infrastructure is usually a symptom of something broken.',
  },
  {
    num: '05',
    title: 'Open core, not open bait',
    desc: 'The runtime, the language, and the core execution model are and will remain open source. We make money on the managed cloud and enterprise governance — not by restricting the infrastructure itself.',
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
          <!-- Left: Headline + Key Figures -->
          <div class="lg:col-span-6">
            <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>About Volnux</span>
            </div>

            <h1 class="mb-6 text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-[3.25rem]">
              Building the OS
              <br />
              <span class="text-zinc-400 dark:text-zinc-500">for operations.</span>
            </h1>

            <div class="grid grid-cols-3 divide-x divide-zinc-200 rounded-lg border border-zinc-200 bg-zinc-50/60 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div v-for="stat in heroStats" :key="stat.label" class="px-4 py-3">
                <div class="font-mono text-xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50 sm:text-2xl">
                  {{ stat.value }}
                </div>
                <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- Right: Mission Card -->
          <div class="lg:col-span-6">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50">
              <div class="space-y-4 p-6 sm:p-8">
                <p class="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                  Volnux is an infrastructure company founded on a single conviction: the tools for
                  business automation have not kept pace with the complexity of the businesses that
                  depend on them.
                </p>
                <p class="text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                  We are building the execution substrate that makes every workflow
                  <span class="font-medium text-zinc-950 dark:text-zinc-100">readable</span>,
                  <span class="font-medium text-zinc-950 dark:text-zinc-100">reliable</span>, and
                  <span class="font-medium text-zinc-950 dark:text-zinc-100">governable</span>
                  by design.
                </p>
              </div>
              <div class="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-6 py-2.5 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 sm:px-8">
                <span>Est. 2024</span>
                <span>Open Core · Decentralised P2P</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         ORIGIN SECTION
         ============================================ -->
    <section class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Origin
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            Why we started.
          </h2>
        </div>

        <div class="grid divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white lg:grid-cols-3 lg:divide-x lg:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50">
          <div v-for="step in timeline" :key="step.num" class="p-6 sm:p-7">
            <div class="mb-4 flex items-center justify-between">
              <span class="font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">
                {{ step.num }}
              </span>
              <span class="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                {{ step.phase }}
              </span>
            </div>
            <p class="text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              {{ step.body }}
            </p>
          </div>
        </div>

        <!-- Founding Thesis Quote -->
        <div class="mt-6 rounded-lg border border-zinc-200 bg-white px-6 py-6 sm:px-8 sm:py-7 dark:border-zinc-800 dark:bg-zinc-900/50">
          <blockquote class="text-lg font-medium tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-xl">
            “The most expensive automation is the automation you cannot explain.”
          </blockquote>
          <p class="mt-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            — Volnux founding thesis
          </p>
        </div>
      </div>
    </section>

    <!-- ============================================
         VALUES SECTION
         ============================================ -->
    <section class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Values
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              What we believe.
            </h2>
            <p class="mt-3 max-w-md text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              These are not aspirational statements. They are constraints that shape every
              architectural decision, product priority, and partnership we choose.
            </p>
          </div>

          <div class="lg:col-span-7">
            <div class="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div v-for="v in values" :key="v.num" class="flex gap-4 p-6">
                <span class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 font-mono text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  {{ v.num }}
                </span>
                <div>
                  <h3 class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">
                    {{ v.title }}
                  </h3>
                  <p class="mt-1.5 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {{ v.desc }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         CTA SECTION
         ============================================ -->
    <section class="bg-zinc-50/60 py-16 sm:py-24 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Get involved
        </p>
        <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
          Build with us.
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Whether you want to adopt Volnux, contribute to the open-source core, or explore
          partnership opportunities — we would love to hear from you.
        </p>

        <div class="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
          <a
            href="mailto:hello@volnux.ai"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <span>hello@volnux.ai</span>
            <span aria-hidden="true">→</span>
          </a>
          <RouterLink
            to="/"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Explore the platform
          </RouterLink>
          <RouterLink
            to="/docs"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Read the docs
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
