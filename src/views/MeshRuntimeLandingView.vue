<script setup lang="ts">
import { RouterLink } from 'vue-router'
import PointyCode from '@/components/PointyCode.vue'

const heroStats = [
  { value: '0', label: 'Coordinator overhead' },
  { value: '∞', label: 'Horizontal scale' },
  { value: '0', label: 'Single points of failure' },
]

const steps = [
  {
    num: '01',
    title: 'Node Discovery',
    desc: 'New nodes broadcast their presence over the mesh. Existing peers respond with topology metadata. No registry. No seed server. The mesh self-assembles.',
    cmd: '$ volnux mesh join --advertise "accra-dw"',
  },
  {
    num: '02',
    title: 'mTLS Handshake',
    desc: 'Every link is mutually authenticated before a single byte of payload crosses. Certificate rotation happens live without dropping connections.',
    cmd: 'mTLS negotiated ↔ peer "lagos-api" ✓',
  },
  {
    num: '03',
    title: 'Task Dispatch',
    desc: 'The runtime reads node and executor annotations from your Pointy-lang workflow and routes each task to the correct peer or Celery worker automatically.',
    cmd: 'pypi:Extract@v2.1[node="accra-dw"]',
    pointy: true,
  },
  {
    num: '04',
    title: 'Failure Recovery',
    desc: 'The watchdog detects dead links in real time. Failed tasks rehydrate from their last checkpoint on any available node. No human intervention required.',
    cmd: 'node lost → rehydrating @step3 ✓',
  },
]

const capabilities = [
  { num: '01', title: 'Peer-to-peer topology', desc: 'No master node. No coordinator process. Every Volnux node is a full peer. The mesh routes, balances, and heals without centralised coordination.' },
  { num: '02', title: 'Adaptive mini-context', desc: 'Execution state switches between small, batch, and aggregate modes automatically. Large workloads stream their results without memory pressure on any node.' },
  { num: '03', title: 'Checkpoint rehydration', desc: "Every task is checkpointed at execution boundaries. A failed node's work rehydrates on any healthy peer. Workflows never restart from zero." },
  { num: '04', title: 'Multi-executor dispatch', desc: 'Route tasks to mesh nodes, Celery workers, or local processes — all from Pointy-lang annotations. No custom routing code required.' },
  { num: '05', title: 'mTLS by default', desc: 'Every inter-node connection is mutually authenticated. Certificate rotation happens live. Zero-trust networking with no extra configuration.' },
  { num: '06', title: 'OTEL telemetry', desc: 'Every packet, every state transition, every retry is traced with OpenTelemetry. Full distributed trace across the entire mesh without instrumentation overhead.' },
]

const capabilityStats = [
  { value: '0ms', label: 'Coordinator overhead' },
  { value: '∞', label: 'Horizontal scale' },
  { value: 'P2P', label: 'Pure mesh topology' },
  { value: '0', label: 'Single points of failure' },
]

const dispatchTargets = [
  { title: 'Mesh Node', desc: 'Dispatch to any peer in the cluster by node ID', tag: 'node="accra-dw"' },
  { title: 'Celery Worker', desc: 'Route to Celery workers via Redis or RabbitMQ', tag: 'executor="celery"' },
  { title: 'Local Process', desc: 'Execute on the current node with default executor', tag: 'local' },
  { title: 'GPU Cluster', desc: 'Pin compute-heavy AI tasks to GPU-equipped peers', tag: 'node="gpu-cluster"' },
]

const pipelineCode = `# Ingest on the data warehouse node
pypi:Extract@v2.1[node="accra-dw"]

# Fan-out validation in parallel
  |-> MAP<Validate>[executor="celery"] || Checkpoint

# AI enrichment on GPU cluster, retry 3x
  -> EnrichWithAI[node="gpu-cluster"] * 3

# Route by outcome, notify team
  -> Process(
    success -> Store -> NotifyTeam,
    failure -> Quarantine -> AlertOps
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
              <span>Volnux — Mesh Runtime</span>
            </div>

            <h1 class="mb-5 text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
              No master.
              <br />
              <span class="text-zinc-400 dark:text-zinc-500">No bottleneck. No limits.</span>
            </h1>

            <p class="mb-8 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              The Volnux Mesh Runtime is a fully decentralised
              <span class="font-medium text-zinc-950 dark:text-zinc-100">P2P execution layer</span>.
              Every node is equal. Tasks route themselves. The cluster heals itself.
            </p>

            <div class="mb-10 flex flex-col gap-2.5 sm:flex-row">
              <RouterLink
                to="/docs"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>Get early access</span>
                <span aria-hidden="true">→</span>
              </RouterLink>
              <a
                href="#architecture"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
              >
                Explore the mesh →
              </a>
            </div>

            <div class="grid grid-cols-3 divide-x divide-zinc-200 rounded-lg border border-zinc-200 bg-zinc-50/60 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div v-for="stat in heroStats" :key="stat.label" class="px-4 py-3">
                <div class="font-mono text-xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50 sm:text-2xl">
                  {{ stat.value }}
                </div>
                <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- Right: Clean Monochrome Mesh Topology Frame -->
          <div class="lg:col-span-6">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
              <div class="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/70 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                <span class="font-mono text-xs font-medium text-zinc-700 dark:text-zinc-300">mesh.volnux.dev/topology</span>
                <span class="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  7 peers · mTLS
                </span>
              </div>

              <div class="relative flex min-h-[260px] items-center justify-center bg-white p-4 dark:bg-zinc-950">
                <svg class="h-[240px] w-full max-w-[440px]" viewBox="0 0 420 260">
                  <!-- Peer edges -->
                  <g class="stroke-zinc-300 dark:stroke-zinc-700" stroke-width="1.25" stroke-dasharray="4 4">
                    <line x1="80" y1="75" x2="205" y2="55" />
                    <line x1="205" y1="55" x2="330" y2="85" />
                    <line x1="80" y1="75" x2="145" y2="170" />
                    <line x1="205" y1="55" x2="275" y2="185" />
                    <line x1="330" y1="85" x2="275" y2="185" />
                    <line x1="145" y1="170" x2="275" y2="185" />
                    <line x1="145" y1="170" x2="60" y2="212" />
                    <line x1="275" y1="185" x2="365" y2="165" />
                    <line x1="330" y1="85" x2="365" y2="165" />
                  </g>

                  <!-- Animated packets -->
                  <circle r="2.5" class="fill-emerald-500">
                    <animateMotion dur="3.5s" repeatCount="indefinite" path="M80,75 L205,55 L330,85" />
                  </circle>
                  <circle r="2.5" class="fill-emerald-500">
                    <animateMotion dur="4.2s" repeatCount="indefinite" path="M145,170 L275,185 L365,165 L330,85" />
                  </circle>

                  <!-- Peer nodes -->
                  <g class="fill-zinc-900 stroke-white dark:fill-zinc-100 dark:stroke-zinc-950" stroke-width="2">
                    <circle cx="80" cy="75" r="6.5" />
                    <circle cx="205" cy="55" r="6.5" />
                    <circle cx="330" cy="85" r="6.5" />
                    <circle cx="145" cy="170" r="6.5" />
                    <circle cx="275" cy="185" r="6.5" />
                    <circle cx="60" cy="212" r="6" />
                    <circle cx="365" cy="165" r="6" />
                  </g>

                  <!-- Node labels -->
                  <g class="fill-zinc-500 font-mono text-[9.5px] dark:fill-zinc-400" text-anchor="middle">
                    <text x="80" y="60">accra-dw</text>
                    <text x="205" y="40">lagos-api</text>
                    <text x="330" y="70">nairobi-etl</text>
                    <text x="145" y="191">gpu-cluster</text>
                    <text x="275" y="206">celery-pool</text>
                    <text x="60" y="232">eu-edge</text>
                    <text x="365" y="185">sg-worker</text>
                  </g>
                </svg>
              </div>

              <div class="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-4 py-2 font-mono text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400">
                <div class="flex items-center gap-3">
                  <span class="inline-flex items-center gap-1.5 text-zinc-700 dark:text-zinc-300">
                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    mesh healthy
                  </span>
                  <span class="text-zinc-300 dark:text-zinc-700">|</span>
                  <span>latency: 2ms</span>
                </div>
                <span>Runtime v0.9</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         ARCHITECTURE
         ============================================ -->
    <section id="architecture" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 max-w-2xl">
          <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Architecture
          </p>
          <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
            A mesh that thinks
            <span class="text-zinc-400 dark:text-zinc-500"> for itself.</span>
          </h2>
          <p class="mt-2 text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
            Volnux replaces the central scheduler with a living network. Nodes discover each other, negotiate execution, and reroute on failure — without any coordination server.
          </p>
        </div>

        <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="step in steps"
            :key="step.num"
            class="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50"
          >
            <div>
              <div class="mb-3 font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">{{ step.num }}</div>
              <h3 class="text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ step.title }}</h3>
              <p class="mt-2 mb-5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{{ step.desc }}</p>
            </div>
            <div class="overflow-x-auto rounded-md border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950">
              <PointyCode v-if="step.pointy" :code="step.cmd" />
              <pre v-else class="font-mono text-[11px] text-zinc-700 dark:text-zinc-300">{{ step.cmd }}</pre>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         CAPABILITIES
         ============================================ -->
    <section id="capabilities" class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 grid items-end gap-6 lg:grid-cols-12">
          <div class="lg:col-span-6">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Capabilities
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Built for real distributed systems.
            </h2>
          </div>
          <div class="lg:col-span-6">
            <p class="text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              Every component designed from first principles for production mesh operation. No coordinator, no single point of failure, no compromises on security or observability.
            </p>
          </div>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="cap in capabilities"
            :key="cap.num"
            class="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/40"
          >
            <span class="font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">{{ cap.num }}</span>
            <h3 class="mt-2.5 text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ cap.title }}</h3>
            <p class="mt-1.5 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">{{ cap.desc }}</p>
          </div>
        </div>

        <div class="mt-8 grid grid-cols-2 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-zinc-50/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div v-for="stat in capabilityStats" :key="stat.label" class="px-5 py-4">
            <div class="font-mono text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
              {{ stat.value }}
            </div>
            <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         DISPATCH MODEL
         ============================================ -->
    <section id="dispatch" class="border-b border-zinc-200 bg-zinc-50/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-6">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Dispatch model
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              Your infrastructure.
              <span class="text-zinc-400 dark:text-zinc-500"> Your annotations.</span>
            </h2>
            <p class="mt-3 text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              Declare where each task runs directly in Pointy-lang. The mesh handles the rest — routing, retrying, and streaming results back.
            </p>

            <div class="mt-6 divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div
                v-for="d in dispatchTargets"
                :key="d.tag"
                class="flex items-center justify-between gap-4 px-4 py-3.5"
              >
                <div class="min-w-0">
                  <div class="text-sm font-medium text-zinc-950 dark:text-zinc-50">{{ d.title }}</div>
                  <div class="text-xs text-zinc-500 dark:text-zinc-400">{{ d.desc }}</div>
                </div>
                <span class="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                  {{ d.tag }}
                </span>
              </div>
            </div>
          </div>

          <div class="lg:col-span-6">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
              <div class="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                <span class="font-mono text-xs text-zinc-700 dark:text-zinc-300">pipeline.pointy</span>
                <span class="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  Mesh dispatch
                </span>
              </div>
              <div class="overflow-x-auto bg-white p-5 dark:bg-zinc-950">
                <PointyCode :code="pipelineCode" show-line-numbers size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         CTA
         ============================================ -->
    <section class="bg-white py-16 sm:py-24 dark:bg-zinc-950">
      <div class="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
          The mesh is
          <span class="text-zinc-400 dark:text-zinc-500"> waiting for your workloads.</span>
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Join the early access programme and be among the first teams running production workflows on the Volnux mesh.
        </p>

        <div class="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
          <RouterLink
            to="/docs"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <span>Get early access</span>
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
          The mesh runtime is in active development — early access builds are available for selected teams.
        </p>
      </div>
    </section>
  </main>
</template>
