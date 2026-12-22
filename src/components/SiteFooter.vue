<script setup lang="ts">
import { RouterLink } from 'vue-router'

const githubUrl = 'https://github.com/nshaibu/volnux'
</script>

<template>
  <footer class="border-t border-zinc-200 bg-white dark:border-zinc-800/80 dark:bg-zinc-950">
    <div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
        <!-- Brand -->
        <div class="lg:col-span-2">
          <RouterLink to="/" class="flex items-center gap-2.5">
            <div class="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950">
              <span class="text-sm font-bold leading-none">V</span>
            </div>
            <span class="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              volnux
            </span>
          </RouterLink>
          <p class="mt-3 max-w-xs text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400">
            The workflow operating system for the AI age. Write once. Run anywhere. Govern everything.
          </p>
          <div class="mt-5 flex gap-2">
            <a
              :href="githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              class="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.419-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
            <a
              :href="githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              class="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            >
              <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>

        <!-- Products -->
        <div>
          <h4 class="mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-950 dark:text-zinc-100">Products</h4>
          <ul class="space-y-2 text-[13px]">
            <li><RouterLink to="/products/pointy-lang" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Pointy-lang</RouterLink></li>
            <li><RouterLink to="/products/eventhub" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">EventHub</RouterLink></li>
            <li><RouterLink to="/products/mesh-runtime" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Mesh Runtime</RouterLink></li>
            <li><RouterLink to="/products/changelog" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Changelog</RouterLink></li>
          </ul>
        </div>

        <!-- Developers -->
        <div>
          <h4 class="mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-950 dark:text-zinc-100">Developers</h4>
          <ul class="space-y-2 text-[13px]">
            <li><RouterLink to="/docs" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Documentation</RouterLink></li>
            <li><a :href="githubUrl" target="_blank" rel="noopener noreferrer" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">GitHub</a></li>
            <li><a :href="githubUrl + '/tree/main/examples'" target="_blank" rel="noopener noreferrer" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Examples</a></li>
            <li><a :href="githubUrl + '/discussions'" target="_blank" rel="noopener noreferrer" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Community</a></li>
          </ul>
        </div>

        <!-- Company -->
        <div>
          <h4 class="mb-3 text-[11px] font-medium uppercase tracking-wider text-zinc-950 dark:text-zinc-100">Company</h4>
          <ul class="space-y-2 text-[13px]">
            <li><RouterLink to="/about" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">About</RouterLink></li>
            <li><RouterLink to="/governance" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Governance</RouterLink></li>
            <li><RouterLink to="/use-cases" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Use Cases</RouterLink></li>
            <li><a href="mailto:hello@volnux.ai" class="text-zinc-500 transition-colors hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100">Contact</a></li>
          </ul>
        </div>
      </div>

      <div class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-200 pt-6 sm:flex-row dark:border-zinc-800/80">
        <p class="text-xs text-zinc-500 dark:text-zinc-500">
          &copy; 2026 Volnux. All rights reserved. &nbsp;·&nbsp;
          <RouterLink to="/privacy" class="transition-colors hover:text-zinc-950 dark:hover:text-zinc-200">Privacy policy</RouterLink>
        </p>
        <p class="text-xs text-zinc-500 dark:text-zinc-500">
          Built with <span class="font-medium text-zinc-800 dark:text-zinc-200">Pointy-lang</span>. Governed by design.
        </p>
      </div>
    </div>
  </footer>
</template>
