<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    code: string
    showLineNumbers?: boolean
    size?: 'xs' | 'sm'
  }>(),
  {
    showLineNumbers: false,
    size: 'xs',
  },
)

type TokenKind =
  | 'comment'
  | 'string'
  | 'operator'
  | 'keyword'
  | 'scheme'
  | 'version'
  | 'event'
  | 'branch-ok'
  | 'branch-err'
  | 'branch-warn'
  | 'branch-info'
  | 'attr'
  | 'number'
  | 'punct'
  | 'plain'

interface Token {
  kind: TokenKind
  text: string
}

const OK_BRANCHES = new Set([
  'success',
  'valid',
  'approved',
  'pass',
  'passed',
  'eligible',
  'healthy',
  'available',
  'resellable',
  'aligned',
  'delivered',
  'high',
  'ok',
])
const ERR_BRANCHES = new Set([
  'failure',
  'failed',
  'invalid',
  'rejected',
  'denied',
  'block',
  'blocked',
  'ineligible',
  'out_of_stock',
  'damaged',
  'complaint',
  'deletion',
  'fail',
  'critical',
])
const WARN_BRANCHES = new Set([
  'timeout',
  'unknown',
  'flag',
  'review',
  'degraded',
  'discrepancy',
  'medium',
  'marginal',
  'monitor',
  'low',
])
const INFO_BRANCHES = new Set(['data', 'action', 'billing', 'technical', 'access'])
const KEYWORDS = new Set(['MAP', 'REDUCE', 'FILTER', 'BATCH', 'BROADCAST'])

const TOKEN_REGEX =
  /(#[^\n]*)|("(?:[^"\\]|\\.)*")|(\|->|->|\|\||\*)|(pypi:|git:|local:|hub:)|(@v?\d+(?:\.\d+)*)|(\b(?:MAP|REDUCE|FILTER|BATCH|BROADCAST)\b)|(\b[a-z][a-zA-Z0-9_]*(?=\s*=))|(\b[a-z][a-zA-Z0-9_]*(?=\s*->))|(\b[A-Z][a-zA-Z0-9_]*\b)|(\b\d+\b)|([()[\]<>,=])/g

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = []
  let lastIndex = 0
  TOKEN_REGEX.lastIndex = 0

  let match: RegExpExecArray | null
  while ((match = TOKEN_REGEX.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ kind: 'plain', text: line.slice(lastIndex, match.index) })
    }

    const [
      full,
      comment,
      str,
      op,
      scheme,
      version,
      keyword,
      attr,
      branch,
      ident,
      num,
      punct,
    ] = match

    if (comment) {
      tokens.push({ kind: 'comment', text: full })
    } else if (str) {
      tokens.push({ kind: 'string', text: full })
    } else if (op) {
      tokens.push({ kind: 'operator', text: full })
    } else if (scheme) {
      tokens.push({ kind: 'scheme', text: full })
    } else if (version) {
      tokens.push({ kind: 'version', text: full })
    } else if (keyword && KEYWORDS.has(keyword)) {
      tokens.push({ kind: 'keyword', text: full })
    } else if (attr) {
      tokens.push({ kind: 'attr', text: full })
    } else if (branch) {
      if (OK_BRANCHES.has(branch)) {
        tokens.push({ kind: 'branch-ok', text: full })
      } else if (ERR_BRANCHES.has(branch)) {
        tokens.push({ kind: 'branch-err', text: full })
      } else if (WARN_BRANCHES.has(branch)) {
        tokens.push({ kind: 'branch-warn', text: full })
      } else if (INFO_BRANCHES.has(branch)) {
        tokens.push({ kind: 'branch-info', text: full })
      } else {
        tokens.push({ kind: 'branch-info', text: full })
      }
    } else if (ident) {
      tokens.push({ kind: 'event', text: full })
    } else if (num) {
      tokens.push({ kind: 'number', text: full })
    } else if (punct) {
      tokens.push({ kind: 'punct', text: full })
    } else {
      tokens.push({ kind: 'plain', text: full })
    }

    lastIndex = TOKEN_REGEX.lastIndex
  }

  if (lastIndex < line.length) {
    tokens.push({ kind: 'plain', text: line.slice(lastIndex) })
  }

  return tokens
}

const tokenClasses: Record<TokenKind, string> = {
  comment: 'text-zinc-400 dark:text-zinc-500',
  string: 'text-amber-700 dark:text-amber-300',
  operator: 'text-zinc-400 dark:text-zinc-500',
  keyword: 'font-semibold text-sky-700 dark:text-sky-400',
  scheme: 'text-sky-700 dark:text-sky-400',
  version: 'text-zinc-500 dark:text-zinc-400',
  event: 'font-medium text-zinc-950 dark:text-zinc-100',
  'branch-ok': 'text-emerald-700 dark:text-emerald-400',
  'branch-err': 'text-red-700 dark:text-red-400',
  'branch-warn': 'text-amber-700 dark:text-amber-400',
  'branch-info': 'text-sky-700 dark:text-sky-400',
  attr: 'text-zinc-500 dark:text-zinc-400',
  number: 'text-amber-700 dark:text-amber-300',
  punct: 'text-zinc-400 dark:text-zinc-500',
  plain: 'text-zinc-700 dark:text-zinc-300',
}

const lines = computed(() => props.code.split('\n').map(tokenizeLine))
</script>

<template>
  <pre
    class="font-mono"
    :class="size === 'sm' ? 'text-[13px] leading-7' : 'text-xs leading-6'"
  ><code><template v-for="(line, idx) in lines" :key="idx"><span
        v-if="showLineNumbers"
        class="inline-block w-6 select-none pr-3 text-right text-zinc-300 dark:text-zinc-700"
      >{{ idx + 1 }}</span><span
        v-for="(tok, tIdx) in line"
        :key="tIdx"
        :class="tokenClasses[tok.kind]"
      >{{ tok.text }}</span>{{ idx < lines.length - 1 ? '\n' : '' }}</template></code></pre>
</template>
