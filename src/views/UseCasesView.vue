<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import PointyCode from '@/components/PointyCode.vue'

interface UseCaseItem {
  tag: string
  title: string
  description: string
  wide: boolean
  code: string
}

interface IndustryGroup {
  id: string
  num: string
  kicker: string
  shortLabel: string
  title: string
  titleEm: string
  desc: string
  stats: { value: string; label: string }[]
  cases: UseCaseItem[]
}

const activeIndustry = ref<string>('all')

const heroSnippet = 'IngestQuery -> RouteIntent -> Process(ok -> Respond)'

const industries: IndustryGroup[] = [
  {
    id: 'finance',
    num: '01',
    kicker: 'Financial Services',
    shortLabel: 'Finance',
    title: 'Automation that meets',
    titleEm: 'regulatory standards.',
    desc: 'Financial organisations run on workflows — loan origination, trade settlement, compliance reporting, fraud detection. Volnux gives every workflow an immutable audit trail, readable definition, and checkpoint-capable execution. When regulators ask what happened, the answer is a trace, not an explanation.',
    stats: [
      { value: 'GDPR', label: 'Compliance ready' },
      { value: 'SOC 2', label: 'Audit trail built-in' },
      { value: '4×', label: 'Faster incident response' },
    ],
    cases: [
      {
        tag: 'Lending',
        title: 'Loan Origination Pipeline',
        description:
          'Orchestrate the entire loan lifecycle — from application ingestion through credit scoring, document verification, compliance checks, underwriter review, and conditional disbursement — as a single governed Pointy-lang workflow. Every decision is checkpointed, every branch is traceable, and the compliance team can read the workflow definition without engineering support.',
        wide: true,
        code: `# Full loan lifecycle in Pointy-lang
IngestApplication -> ValidateDocuments * 2
  |-> CreditScoreCheck[node="risk-cluster"]
  |-> AMLScreening[executor="celery"]
  || Checkpoint
  -> UnderwriterReview(
    approved -> Disburse -> NotifyApplicant,
    rejected -> LogDecision -> NotifyApplicant,
    review -> EscalateToSenior
  )`,
      },
      {
        tag: 'Risk',
        title: 'Real-time Fraud Detection',
        description:
          'Stream transaction events through parallel ML scoring, rule-based checks, and velocity analysis. Fan-out with MAP for concurrent model evaluation, sync at a barrier, and route to block, flag, or approve — all with a complete OTEL trace per transaction.',
        wide: false,
        code: `IngestTransaction
  |-> MAP<MLFraudScore>
  |-> VelocityCheck
  || Checkpoint
  -> Adjudicate(
    block -> FreezeAccount,
    flag -> AlertAnalyst,
    pass -> ProcessPayment
  )`,
      },
      {
        tag: 'Compliance',
        title: 'Regulatory Report Generation',
        description:
          'Automate periodic regulatory submissions — GDPR data subject reports, Basel III capital calculations, AML suspicious activity reports — as versioned, auditable workflows that produce the same output on every run and can be replayed from any checkpoint.',
        wide: false,
        code: `pypi:ExtractPositions@v1.2
  -> CalculateCapital[node="risk-engine"]
  -> ValidateThresholds * 3
  -> GenerateReport
  -> SubmitToRegulator`,
      },
    ],
  },
  {
    id: 'health',
    num: '02',
    kicker: 'Healthcare',
    shortLabel: 'Healthcare',
    title: 'Patient data pipelines',
    titleEm: 'built for accountability.',
    desc: 'In healthcare, workflow failures are not technical incidents — they are patient safety events. Volnux brings full checkpoint-and-rehydrate execution, HIPAA-auditable traces, and readable workflow definitions to clinical data pipelines, prior authorisation systems, and patient intake automation.',
    stats: [
      { value: 'HIPAA', label: 'Compliant by design' },
      { value: 'HL7', label: 'FHIR-compatible events' },
      { value: '0×', label: 'Partial state on failure' },
    ],
    cases: [
      {
        tag: 'Clinical',
        title: 'Patient Intake Automation',
        description:
          'Orchestrate the full patient onboarding process — eligibility verification, insurance pre-authorisation, consent collection, record creation, and appointment scheduling — as a single traceable workflow with conditional routing on eligibility outcome.',
        wide: false,
        code: `CollectDemographics
  |-> VerifyInsurance * 3
  |-> CollectConsent
  || Checkpoint
  -> EligibilityDecision(
    eligible -> CreateRecord -> Schedule,
    ineligible -> NotifyPatient
  )`,
      },
      {
        tag: 'Data Pipelines',
        title: 'Clinical Trial Data Processing',
        description:
          'Ingest trial data from multiple sites, validate against protocol schemas, run anonymisation, and load to the analysis warehouse — with a complete audit trail for FDA submission and version-pinned EventBase components for reproducibility.',
        wide: false,
        code: `hub:HL7Ingest@v2.1
  |-> MAP<ValidateProtocol> || Checkpoint
  -> Anonymise[node="secure-enclave"]
  -> hub:WarehouseLoad@v1.0`,
      },
      {
        tag: 'Authorisation',
        title: 'Prior Authorisation Workflow',
        description:
          'Automate the prior authorisation process — clinical criteria evaluation, payer API submission, decision tracking, appeal routing, and provider notification — with full traceability and escalation on timeout or denial.',
        wide: false,
        code: `EvaluateCriteria -> SubmitToPayer * 3
  -> PayerDecision(
    approved -> NotifyProvider,
    denied -> RouteAppeal * 2,
    timeout -> EscalateToTeam
  )`,
      },
      {
        tag: 'AI-assisted',
        title: 'AI-assisted Diagnosis Support',
        description:
          'Process imaging results and patient history through AI diagnostic models with checkpoint-across-inference, retry on model timeout, mandatory clinician review routing, and complete OTEL tracing of every model call for audit.',
        wide: false,
        code: `IngestImagingData
  |-> AIModelScore[node="gpu-cluster"] * 2
  |-> ExtractPatientHistory
  || Checkpoint
  -> ClinicalReview -> UpdateRecord`,
      },
    ],
  },
  {
    id: 'data',
    num: '03',
    kicker: 'Data Engineering',
    shortLabel: 'Data',
    title: 'Pipelines built for',
    titleEm: 'production trust.',
    desc: 'Data pipelines are the connective tissue of every data-driven organisation. Volnux brings readable workflow definitions, version-pinned connectors from EventHub, adaptive streaming for high-volume batches, and full lineage tracing to every ETL, ELT, and streaming pipeline you build.',
    stats: [
      { value: '∞', label: 'Scale without rewrite' },
      { value: 'P2P', label: 'No central scheduler' },
      { value: 'OTEL', label: 'Full lineage tracing' },
    ],
    cases: [
      {
        tag: 'ETL',
        title: 'Postgres to Snowflake with Parallel Validation',
        description:
          'The canonical enterprise ETL pipeline — but governable, readable, and reproducible. Pull versioned connectors from EventHub by name, fan out validation across Celery workers, checkpoint before loading, and route validation failures to a quarantine path rather than silently failing the whole pipeline.',
        wide: true,
        code: `pypi:PostgresExtract@v2.4.1[node="data-warehouse"]
  |-> MAP<SchemaValidate>[executor="celery"]
  || Checkpoint
  -> NormaliseTimestamps
  -> Process(
    valid -> hub:SnowflakeLoad@v1.0.4,
    invalid -> Quarantine -> AlertDataTeam
  )`,
      },
      {
        tag: 'Streaming',
        title: 'Kafka Streaming Pipeline',
        description:
          'Consume Kafka events, validate schema, enrich with lookup data, aggregate into windows, and sink to your destination — with adaptive backpressure management, dead-letter routing for malformed events, and checkpointing for exactly-once semantics.',
        wide: false,
        code: `pypi:KafkaIngest@v1.3
  |-> MAP<ValidateEvent> || Checkpoint
  -> Enrich[executor="celery"]
  -> Aggregate -> hub:ClickhouseSink@v1.0`,
      },
      {
        tag: 'ML Features',
        title: 'ML Feature Engineering Pipeline',
        description:
          'Compute features from raw event data for model training — windowed aggregations, join enrichment, feature normalisation, and feature store writes — with version-pinned transformers for reproducible training datasets across model generations.',
        wide: false,
        code: `hub:EventExtract@v2.0
  |-> WindowAggregate[node="compute-cluster"]
  |-> JoinEnrichment
  || Checkpoint
  -> NormaliseFeatures
  -> hub:FeatureStoreWrite@v1.2`,
      },
    ],
  },
  {
    id: 'ai',
    num: '04',
    kicker: 'AI & Machine Learning',
    shortLabel: 'AI & ML',
    title: 'The execution substrate',
    titleEm: 'for the age of agents.',
    desc: 'AI systems make consequential decisions at machine speed. They need an execution substrate that checkpoints across LLM calls, traces every model invocation, routes on intent, and provides governance evidence for every automated decision. Volnux was built for this world.',
    stats: [
      { value: '∞', label: 'Agent fan-out with MAP' },
      { value: '100%', label: 'Decisions auditable' },
      { value: '0', label: 'Custom infra required' },
    ],
    cases: [
      {
        tag: 'Multi-agent',
        title: 'Multi-agent Customer Support Pipeline',
        description:
          'Route inbound customer queries through a multi-agent pipeline — intent classification, context retrieval, specialised agent execution, response quality evaluation, and human escalation — with checkpoint-across-inference so no work is lost if an LLM call times out, and a full OTEL trace for every conversation turn.',
        wide: true,
        code: `IngestQuery -> ClassifyIntent[node="gpu-cluster"]
  -> RouteIntent(
    billing -> BillingAgent * 2 -> Respond,
    technical -> TechAgent * 2 -> Respond,
    complaint -> EscalateHuman
  )
  -> EvaluateQuality -> LogInteraction`,
      },
      {
        tag: 'RAG',
        title: 'RAG Pipeline Orchestration',
        description:
          'Orchestrate retrieval-augmented generation end-to-end — query understanding, parallel retrieval from multiple sources, context reranking, LLM generation, and citation extraction — with retries on any LLM call and complete source traceability.',
        wide: false,
        code: `IngestQuery
  |-> MAP<RetrieveContext>
  |-> Rerank
  || Checkpoint
  -> Generate[node="llm-cluster"] * 3
  -> ExtractCitations`,
      },
      {
        tag: 'Evaluation',
        title: 'LLM Evaluation Pipeline',
        description:
          'Run systematic evaluation of LLM outputs against ground-truth datasets with parallel inference, statistical aggregation, and automated regression detection. Version your evaluation logic alongside your prompts for reproducible model comparison.',
        wide: false,
        code: `LoadEvalDataset |-> MAP<RunInference>
  || Checkpoint
  -> ScoreOutputs[executor="celery"]
  -> AggregateMetrics
  -> CompareToBaseline`,
      },
    ],
  },
  {
    id: 'ops',
    num: '05',
    kicker: 'Enterprise Operations',
    shortLabel: 'Operations',
    title: 'Business processes that',
    titleEm: 'anyone can audit.',
    desc: 'Approval workflows, provisioning pipelines, change management processes — the operational backbone of the enterprise. Volnux makes these processes readable by everyone with a stake in them and governable by the teams responsible for them, without requiring engineering involvement to understand what runs.',
    stats: [
      { value: '0', label: 'Lines of extra governance code' },
      { value: 'Any', label: 'Stakeholder can read it' },
    ],
    cases: [
      {
        tag: 'HR',
        title: 'Employee Onboarding Automation',
        description:
          'Orchestrate the full employee onboarding sequence — identity provisioning, system access, hardware requests, policy acknowledgements, and manager notifications — as a single readable workflow that HR, IT, and legal can all verify against.',
        wide: false,
        code: `CreateIdentity
  |-> ProvisionSystems[executor="celery"]
  |-> RequestHardware
  |-> SendPolicyDocs
  || Checkpoint
  -> NotifyManager -> ScheduleOrientation`,
      },
      {
        tag: 'Procurement',
        title: 'Purchase Approval Workflow',
        description:
          'Automate purchase request routing through multi-level approval, budget validation, vendor due diligence, and PO generation — with timeout escalation, conditional routing by amount threshold, and a complete audit trail for finance and compliance review.',
        wide: false,
        code: `SubmitRequest -> ValidateBudget
  -> ManagerApproval * 2(
    approved -> VendorCheck -> GeneratePO,
    rejected -> NotifyRequestor,
    timeout -> EscalateDirector
  )`,
      },
      {
        tag: 'IT Operations',
        title: 'Infrastructure Provisioning',
        description:
          'Automate cloud resource provisioning — security group creation, network configuration, compute spin-up, monitoring setup, and team notification — as a versioned, replayable workflow that can be audited, rolled back, and rerun from any checkpoint on failure.',
        wide: false,
        code: `CreateNetworkConfig
  |-> ProvisionCompute[node="cloud-east"]
  |-> ConfigureMonitoring
  || Checkpoint
  -> ValidateHealth * 3
  -> NotifyTeam`,
      },
      {
        tag: 'Change Management',
        title: 'Software Release Pipeline',
        description:
          'Orchestrate the release process from staging to production — automated testing, stakeholder sign-off, change advisory board approval, deployment window scheduling, blue-green rollout, and automatic rollback on health check failure.',
        wide: true,
        code: `RunTestSuite[executor="celery"]
  -> CABApproval(
    approved -> BlueGreenDeploy * 2
      -> HealthCheck(
        healthy -> CutoverTraffic,
        degraded -> Rollback
      ),
    blocked -> PostponeRelease
  )`,
      },
    ],
  },
  {
    id: 'ecom',
    num: '06',
    kicker: 'E-commerce & Retail',
    shortLabel: 'E-commerce',
    title: 'The operational backbone',
    titleEm: 'of retail at scale.',
    desc: "Order fulfilment, inventory synchronisation, returns processing, supplier integration — the operational workflows of retail happen at high volume with tight SLA requirements. Volnux's adaptive execution handles peak load without rewriting pipelines, and every workflow is replayable on failure without customer impact.",
    stats: [
      { value: 'Auto', label: 'Scales to peak load' },
      { value: '0s', label: 'Work lost on failure' },
    ],
    cases: [
      {
        tag: 'Fulfilment',
        title: 'Order Fulfilment Orchestration',
        description:
          'From payment confirmation to dispatch notification — inventory reservation, warehouse pick-and-pack instruction, shipping label generation, carrier handoff, and real-time customer notification — all as a single checkpointed workflow with graceful failure routing.',
        wide: false,
        code: `ConfirmPayment -> ReserveInventory * 2
  -> InventoryCheck(
    available -> GeneratePickList
      -> CreateShippingLabel
      -> HandoffCarrier -> NotifyCustomer,
    out_of_stock -> NotifyCustomer -> RefundPayment
  )`,
      },
      {
        tag: 'Returns',
        title: 'Returns & Refund Processing',
        description:
          'Automate the returns lifecycle — return request validation, return label generation, item condition assessment on receipt, restocking or quarantine routing, and refund processing with conditional approval by return reason and item value.',
        wide: false,
        code: `ValidateReturnRequest
  -> GenerateReturnLabel
  -> AwaitItemReceipt
  -> AssessCondition(
    resellable -> Restock -> ProcessRefund,
    damaged -> Quarantine -> ProcessRefund
  )`,
      },
      {
        tag: 'Inventory',
        title: 'Multi-channel Inventory Sync',
        description:
          'Synchronise inventory levels across multiple sales channels and warehouse systems in real time — extract from each source in parallel, reconcile discrepancies, apply business rules, and publish updates with conflict detection and alerting.',
        wide: false,
        code: `ExtractWMS |-> ExtractShopify |-> ExtractERP
  || Checkpoint
  -> Reconcile(
    aligned -> PublishUpdates,
    discrepancy -> AlertOpsTeam
  )`,
      },
      {
        tag: 'Personalisation',
        title: 'AI-driven Product Recommendation',
        description:
          'Generate personalised product recommendations — user behaviour extraction, embedding computation, similarity search, business rule application, and A/B assignment — with version-pinned ML components for reproducible recommendation logic.',
        wide: false,
        code: `ExtractBehaviour
  |-> hub:EmbedDocuments@v0.9[node="gpu-cluster"]
  |-> VectorSimilarity
  || Checkpoint
  -> ApplyBusinessRules
  -> AssignABVariant -> ServeRecommendations`,
      },
    ],
  },
  {
    id: 'gov',
    num: '07',
    kicker: 'Governance & Compliance',
    shortLabel: 'Governance',
    title: 'Every decision',
    titleEm: 'explained by design.',
    desc: 'Governance workflows are not just about compliance — they are about maintaining trust in automated systems at scale. Whether it is GDPR data requests, SOC 2 evidence collection, or AI decision audit trails, Volnux provides the execution substrate that makes automated decisions explainable without retrofitting observability after the fact.',
    stats: [
      { value: 'OTEL', label: 'Trace per execution' },
      { value: 'Auto', label: 'Audit trail generation' },
    ],
    cases: [
      {
        tag: 'GDPR',
        title: 'Data Subject Request Pipeline',
        description:
          'Automate GDPR data subject access and deletion requests — request validation, identity verification, data discovery across systems, redaction or export generation, and response delivery — with a complete audit trail for each request and configurable SLA enforcement.',
        wide: false,
        code: `ValidateRequest -> VerifyIdentity * 2
  -> MAP<DiscoverData>[executor="celery"]
  || Checkpoint
  -> RequestType(
    access -> ExportData -> DeliverResponse,
    deletion -> RedactData -> ConfirmDeletion
  )`,
      },
      {
        tag: 'SOC 2',
        title: 'Automated Evidence Collection',
        description:
          'Continuously collect SOC 2 evidence — access log exports, configuration snapshots, change record collection, and policy acknowledgement tracking — as scheduled workflows that produce structured, auditor-ready artifacts automatically rather than on demand under audit pressure.',
        wide: false,
        code: `ExtractAccessLogs |-> SnapshotConfig
ExtractChangeLogs |-> PolicyAckStatus
  || Checkpoint
  -> GenerateEvidencePackage
  -> StoreToAuditVault -> NotifyAuditTeam`,
      },
      {
        tag: 'AI Audit',
        title: 'AI Decision Audit Trail',
        description:
          'Generate explainability artifacts for every AI decision in a regulated context — input feature capture, model version recording, decision output logging, confidence threshold checking, and mandatory human review routing when confidence falls below threshold.',
        wide: false,
        code: `CaptureInputFeatures -> RunModel[node="gpu-cluster"] * 2
  -> ConfidenceCheck(
    high -> LogDecision -> Apply,
    low -> HumanReview -> LogDecision
  )`,
      },
      {
        tag: 'Risk',
        title: 'Third-party Risk Assessment',
        description:
          'Automate vendor and third-party risk assessments — questionnaire dispatch and collection, automated scoring, risk classification, escalation to security review for high-risk vendors, and contract flag generation — with complete audit trail for procurement governance.',
        wide: false,
        code: `SendQuestionnaire -> CollectResponses
  -> ScoreRisk -> ClassifyVendor(
    low -> ApproveVendor,
    medium -> RequestMitigation,
    high -> SecurityReview -> EscalateCISO
  )`,
      },
    ],
  },
  {
    id: 'mfg',
    num: '08',
    kicker: 'Manufacturing & Logistics',
    shortLabel: 'Manufacturing',
    title: 'Supply chain workflows',
    titleEm: 'that never lose state.',
    desc: "Manufacturing and logistics workflows are long-running, stateful, and costly to restart from scratch. Volnux's checkpoint-and-rehydrate execution means a workflow that started in a warehouse in Accra can continue on a node in Singapore after a network partition — without losing a single step.",
    stats: [
      { value: 'P2P', label: 'Mesh across sites' },
      { value: 'Auto', label: 'Rehydrate on failure' },
    ],
    cases: [
      {
        tag: 'Supply Chain',
        title: 'Purchase Order to Receipt',
        description:
          'Orchestrate the full purchase order lifecycle across supplier and warehouse nodes — PO generation, supplier acknowledgement, shipment tracking, goods receipt, quality inspection, and three-way match for invoice approval — with cross-site mesh dispatch and automatic retry on supplier API failures.',
        wide: false,
        code: `GeneratePO[node="erp-node"]
  -> SendToSupplier * 3 -> TrackShipment
  -> GoodsReceipt[node="warehouse-gh"]
  -> QualityInspection(
    passed -> ThreeWayMatch -> ApproveInvoice,
    rejected -> RaiseNCR
  )`,
      },
      {
        tag: 'Quality',
        title: 'Production Quality Control',
        description:
          'Automate end-of-line quality control — sensor data collection, statistical process control analysis, AI visual inspection, pass/fail classification, and batch release or quarantine — with parallel data collection from multiple inspection stations and automatic escalation.',
        wide: false,
        code: `CollectSensorData |-> VisualInspection[node="gpu-cluster"]
  || Checkpoint
  -> SPCAnalysis -> ClassifyBatch(
    pass -> ReleaseBatch,
    marginal -> ManualReview,
    fail -> QuarantineBatch -> AlertQE
  )`,
      },
      {
        tag: 'Logistics',
        title: 'Last-mile Delivery Orchestration',
        description:
          'Coordinate last-mile delivery across carrier networks — route optimisation, driver assignment, real-time tracking updates, proof-of-delivery collection, and exception handling for failed deliveries — dispatched across geographic mesh nodes.',
        wide: false,
        code: `OptimiseRoutes[node="routing-engine"]
  |-> MAP<AssignDriver> || Checkpoint
  -> TrackDelivery -> DeliveryOutcome(
    delivered -> CollectPOD -> NotifyCustomer,
    failed -> ScheduleReattempt
  )`,
      },
      {
        tag: 'Predictive',
        title: 'Predictive Maintenance Pipeline',
        description:
          'Stream IoT sensor data from production equipment, run ML anomaly detection in parallel across equipment classes, classify fault probability, and trigger preventive maintenance work orders before equipment failure — with a complete trace for maintenance record compliance.',
        wide: false,
        code: `hub:IoTIngest@v1.0
  |-> MAP<AnomalyDetect>[executor="celery"]
  || Checkpoint
  -> ClassifyFaultRisk(
    critical -> CreateWorkOrder -> AlertMaintenanceMgr,
    monitor -> LogForTrending
  )`,
      },
    ],
  },
]

const totalCases = computed(() => industries.reduce((sum, i) => sum + i.cases.length, 0))

const heroStats = computed(() => [
  { value: `${industries.length}`, label: 'Industries' },
  { value: `${totalCases.value}`, label: 'Use cases' },
  { value: '1', label: 'Engine' },
])

const visibleIndustries = computed(() =>
  activeIndustry.value === 'all'
    ? industries
    : industries.filter((ind) => ind.id === activeIndustry.value),
)

const crossFeatures = [
  { num: '01', title: 'Readable by non-engineers', desc: 'Pointy-lang IS the workflow. What you read is what executes.' },
  { num: '02', title: 'Checkpointable at every step', desc: 'Every execution checkpointed automatically. Rehydrate from any point.' },
  { num: '03', title: 'Auditable by default', desc: 'Every state transition traced. Full replay capability built-in.' },
  { num: '04', title: 'Versioned components', desc: 'Teams publish to registry. Others consume by name. No shared codebases.' },
  { num: '05', title: 'Decentralised execution', desc: 'P2P mesh dispatches tasks regardless of industry or geography.' },
  { num: '06', title: 'Open core', desc: 'Your workflows are not locked to Volnux infrastructure.' },
]

function jumpToIndustry(id: string) {
  activeIndustry.value = 'all'
  requestAnimationFrame(() => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  })
}
</script>

<template>
  <main class="bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
    <!-- ============================================
         HERO SECTION
         ============================================ -->
    <section class="border-b border-zinc-200 dark:border-zinc-800/80">
      <div class="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div class="grid items-start gap-12 lg:grid-cols-12">
          <!-- Left -->
          <div class="lg:col-span-7">
            <div class="mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              <span>Across Industries</span>
            </div>

            <h1 class="mb-5 text-4xl font-semibold leading-[1.08] tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl">
              Workflows that run the world's most
              <span class="text-zinc-400 dark:text-zinc-500"> critical processes.</span>
            </h1>

            <p class="mb-7 max-w-xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              From loan originations to AI agent pipelines, from clinical data processing to real-time retail fulfilment — Volnux's workflow engine provides the same
              <span class="font-medium text-zinc-950 dark:text-zinc-100">readable, auditable, and governable</span>
              execution substrate across every industry.
            </p>

            <!-- Inline Pointy-lang preview -->
            <div class="mb-8 inline-flex max-w-full items-center gap-3 overflow-x-auto rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-900">
              <span class="font-mono text-xs text-zinc-400 select-none">$</span>
              <PointyCode :code="heroSnippet" />
              <span class="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                live
              </span>
            </div>

            <!-- Stats Strip -->
            <div class="grid max-w-md grid-cols-3 divide-x divide-zinc-200 rounded-lg border border-zinc-200 bg-zinc-50/60 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div v-for="stat in heroStats" :key="stat.label" class="px-4 py-3">
                <div class="font-mono text-xl font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50 sm:text-2xl">
                  {{ stat.value }}
                </div>
                <div class="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{{ stat.label }}</div>
              </div>
            </div>
          </div>

          <!-- Right: Industry Index -->
          <div class="lg:col-span-5">
            <div class="overflow-hidden rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/50">
              <div class="flex items-center justify-between border-b border-zinc-200 bg-zinc-50/70 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                <span>Industry index</span>
                <span>{{ totalCases }} workflows</span>
              </div>
              <ul class="divide-y divide-zinc-200 dark:divide-zinc-800">
                <li v-for="ind in industries" :key="ind.id">
                  <button
                    type="button"
                    class="flex w-full items-center justify-between px-4 py-2.5 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                    @click="jumpToIndustry(ind.id)"
                  >
                    <span class="flex items-center gap-3">
                      <span class="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">{{ ind.num }}</span>
                      <span class="text-sm font-medium text-zinc-800 dark:text-zinc-200">{{ ind.kicker }}</span>
                    </span>
                    <span class="font-mono text-[11px] text-zinc-400 dark:text-zinc-500">{{ ind.cases.length }} cases</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         STICKY INDUSTRY FILTER BAR
         ============================================ -->
    <div class="sticky top-14 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/90">
      <div class="mx-auto flex max-w-6xl items-center gap-1.5 overflow-x-auto px-4 py-2.5 sm:px-6 lg:px-8">
        <button
          type="button"
          class="shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
          :class="
            activeIndustry === 'all'
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
              : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
          "
          @click="activeIndustry = 'all'"
        >
          All ({{ totalCases }})
        </button>
        <button
          v-for="ind in industries"
          :key="ind.id"
          type="button"
          class="shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
          :class="
            activeIndustry === ind.id
              ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
              : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
          "
          @click="activeIndustry = ind.id"
        >
          {{ ind.shortLabel }}
        </button>
      </div>
    </div>

    <!-- ============================================
         INDUSTRY SECTIONS
         ============================================ -->
    <section
      v-for="(ind, idx) in visibleIndustries"
      :key="ind.id"
      :id="ind.id"
      class="scroll-mt-28 border-b border-zinc-200 py-16 sm:py-20 dark:border-zinc-800/80"
      :class="idx % 2 === 0 ? 'bg-zinc-50/60 dark:bg-zinc-900/30' : 'bg-white dark:bg-zinc-950'"
    >
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <!-- Industry Header -->
        <div class="mb-10 grid items-end gap-8 lg:grid-cols-12">
          <div class="lg:col-span-8">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {{ ind.num }} · {{ ind.kicker }}
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              {{ ind.title }}
              <span class="text-zinc-400 dark:text-zinc-500"> {{ ind.titleEm }}</span>
            </h2>
            <p class="mt-3 max-w-2xl text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              {{ ind.desc }}
            </p>
          </div>

          <div class="lg:col-span-4">
            <div
              class="grid divide-x divide-zinc-200 rounded-lg border border-zinc-200 bg-white dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50"
              :class="ind.stats.length === 3 ? 'grid-cols-3' : 'grid-cols-2'"
            >
              <div v-for="stat in ind.stats" :key="stat.label" class="px-3.5 py-3">
                <div class="font-mono text-base font-semibold tracking-tight text-zinc-950 tabular-nums dark:text-zinc-50">
                  {{ stat.value }}
                </div>
                <div class="mt-0.5 text-[11px] leading-snug text-zinc-500 dark:text-zinc-400">
                  {{ stat.label }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Use Cases Grid -->
        <div class="grid gap-4 lg:grid-cols-2">
          <div
            v-for="caseItem in ind.cases"
            :key="caseItem.title"
            class="flex flex-col justify-between rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50"
            :class="caseItem.wide ? 'lg:col-span-2' : ''"
          >
            <div :class="caseItem.wide ? 'grid items-start gap-8 lg:grid-cols-2' : 'flex h-full flex-col justify-between'">
              <div>
                <span class="mb-3 inline-block rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  {{ caseItem.tag }}
                </span>
                <h3 class="text-base font-semibold text-zinc-950 dark:text-zinc-50">
                  {{ caseItem.title }}
                </h3>
                <p class="mt-2 text-[13.5px] leading-relaxed text-zinc-600 dark:text-zinc-400" :class="caseItem.wide ? '' : 'mb-5'">
                  {{ caseItem.description }}
                </p>
              </div>

              <div class="overflow-hidden rounded-md border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950">
                <div class="flex items-center justify-between border-b border-zinc-200 bg-white px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-900">
                  <span class="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {{ ind.id }}_{{ caseItem.tag.toLowerCase().replace(/[^a-z0-9]+/g, '_') }}.pointy
                  </span>
                  <span class="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    compiled
                  </span>
                </div>
                <div class="overflow-x-auto p-3.5">
                  <PointyCode :code="caseItem.code" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================
         CROSS-INDUSTRY SECTION
         ============================================ -->
    <section class="border-b border-zinc-200 bg-white py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-950">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div class="lg:col-span-5">
            <p class="mb-2 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Cross-industry
            </p>
            <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-3xl">
              One engine.
              <span class="text-zinc-400 dark:text-zinc-500"> Every use case.</span>
            </h2>
            <p class="mt-3 text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
              Pointy-lang, the Volnux runtime, and the EventHub registry do not change between industries. The same readable syntax, the same P2P mesh, the same checkpoint-and-rehydrate execution model — applied to every workflow in your organisation.
            </p>
            <div class="mt-6">
              <RouterLink
                to="/"
                class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
              >
                <span>Explore the platform</span>
                <span aria-hidden="true">→</span>
              </RouterLink>
            </div>
          </div>

          <div class="lg:col-span-7">
            <div class="grid divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white sm:grid-cols-2 sm:divide-y-0 dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div
                v-for="(feature, i) in crossFeatures"
                :key="feature.num"
                class="p-6"
                :class="[
                  i % 2 === 1 ? 'sm:border-l sm:border-zinc-200 sm:dark:border-zinc-800' : '',
                  i >= 2 ? 'sm:border-t sm:border-zinc-200 sm:dark:border-zinc-800' : '',
                ]"
              >
                <span class="font-mono text-xs font-medium text-zinc-400 dark:text-zinc-500">{{ feature.num }}</span>
                <h3 class="mt-2 text-sm font-semibold text-zinc-950 dark:text-zinc-50">{{ feature.title }}</h3>
                <p class="mt-1 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">{{ feature.desc }}</p>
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
          Ready to start?
        </p>
        <h2 class="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-4xl">
          Your workflows,
          <span class="text-zinc-400 dark:text-zinc-500"> governed by default.</span>
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
          Every use case on this page runs on the same Volnux platform — open core, free to start, and available for early access today. Join the teams building the next generation of governed automation.
        </p>

        <div class="mt-8 flex flex-col justify-center gap-2.5 sm:flex-row">
          <RouterLink
            to="/"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-zinc-900 px-5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
          >
            <span>Get Early Access</span>
            <span aria-hidden="true">→</span>
          </RouterLink>
          <RouterLink
            to="/docs"
            class="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
          >
            Read the Docs
          </RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
