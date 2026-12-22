<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useTheme } from '@/composables/useTheme'

const route = useRoute()
const { isDark, toggleTheme } = useTheme()

const featuresOpen = ref(false)
const mobileOpen = ref(false)
const mobileFeaturesSub = ref(false)
const dropdownRef = ref<HTMLElement | null>(null)
const isScrolled = ref(false)

const featureLinks = [
  { label: 'Pointy-lang', to: '/products/pointy-lang' },
  { label: 'EventHub', to: '/products/eventhub' },
  { label: 'Mesh Runtime', to: '/products/mesh-runtime' },
] as const

function closeFeatures() {
  featuresOpen.value = false
}

function toggleMobile() {
  mobileOpen.value = !mobileOpen.value
  if (!mobileOpen.value) mobileFeaturesSub.value = false
  document.body.style.overflow = mobileOpen.value ? 'hidden' : ''
}

function closeMobile() {
  mobileOpen.value = false
  mobileFeaturesSub.value = false
  document.body.style.overflow = ''
}

function onDocClick(e: MouseEvent) {
  const el = dropdownRef.value
  if (!el?.contains(e.target as Node)) featuresOpen.value = false
}

function onScroll() {
  isScrolled.value = window.scrollY > 12
}

watch(() => route.fullPath, () => closeMobile())

onMounted(() => {
  document.addEventListener('click', onDocClick)
  window.addEventListener('scroll', onScroll, { passive: true })
})
onUnmounted(() => {
  document.removeEventListener('click', onDocClick)
  window.removeEventListener('scroll', onScroll)
  document.body.style.overflow = ''
})
</script>

<template>
  <header
    class="fixed left-0 right-0 top-0 z-50 border-b transition-colors duration-200"
    :class="
      isScrolled
        ? 'border-zinc-200 bg-white/95 backdrop-blur-md dark:border-zinc-800/80 dark:bg-zinc-950/95'
        : 'border-zinc-200/70 bg-white/90 backdrop-blur-sm dark:border-zinc-800/60 dark:bg-zinc-950/90'
    "
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <nav class="flex h-14 items-center justify-between">
        <!-- Logo -->
        <RouterLink to="/" class="flex items-center gap-2.5">
          <div class="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950">
            <span class="text-sm font-bold leading-none">V</span>
          </div>
          <span class="text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
            volnux
          </span>
        </RouterLink>

        <!-- Desktop nav -->
        <ul class="hidden items-center gap-1 lg:flex">
          <li>
            <RouterLink
              to="/"
              class="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors"
              :class="
                route.path === '/'
                  ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-50'
                  : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              "
            >
              Home
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/about"
              class="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors"
              :class="
                route.path === '/about'
                  ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-50'
                  : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              "
            >
              About
            </RouterLink>
          </li>
          <li ref="dropdownRef" class="relative">
            <button
              type="button"
              class="flex items-center gap-1 rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors"
              :class="
                featuresOpen || route.path.startsWith('/products')
                  ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-50'
                  : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              "
              @click.stop="featuresOpen = !featuresOpen"
            >
              Products
              <svg class="h-3.5 w-3.5 transition-transform duration-150" :class="featuresOpen ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <Transition
              enter-active-class="transition duration-150 ease-out"
              enter-from-class="opacity-0 translate-y-1"
              enter-to-class="opacity-100 translate-y-0"
              leave-active-class="transition duration-100 ease-in"
              leave-from-class="opacity-100 translate-y-0"
              leave-to-class="opacity-0 translate-y-1"
            >
              <ul
                v-if="featuresOpen"
                class="absolute left-0 top-full z-50 mt-1.5 w-48 rounded-lg border border-zinc-200 bg-white p-1 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
              >
                <li v-for="feature in featureLinks" :key="feature.label">
                  <RouterLink
                    class="flex items-center justify-between rounded-md px-3 py-2 text-[13px] font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-50"
                    :to="feature.to"
                    @click="closeFeatures"
                  >
                    <span>{{ feature.label }}</span>
                    <span class="text-xs text-zinc-400">→</span>
                  </RouterLink>
                </li>
              </ul>
            </Transition>
          </li>
          <li>
            <RouterLink
              to="/governance"
              class="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors"
              :class="
                route.path === '/governance'
                  ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-50'
                  : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              "
            >
              Governance
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/docs"
              class="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors"
              :class="
                route.path.startsWith('/docs')
                  ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-50'
                  : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              "
            >
              Docs
            </RouterLink>
          </li>
          <li>
            <RouterLink
              to="/use-cases"
              class="rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors"
              :class="
                route.path === '/use-cases'
                  ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800/90 dark:text-zinc-50'
                  : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              "
            >
              Use Cases
            </RouterLink>
          </li>
        </ul>

        <!-- Right side: Theme toggle + GitHub -->
        <div class="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            class="flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            @click="toggleTheme"
          >
            <svg v-if="isDark" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>

          <a
            href="https://github.com/nshaibu/volnux"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex h-8 items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 text-[13px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
          >
            <svg class="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            GitHub
          </a>
        </div>

        <!-- Mobile hamburger -->
        <button
          type="button"
          class="flex h-8 w-8 items-center justify-center rounded-md text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900 lg:hidden"
          aria-label="Toggle navigation menu"
          @click="toggleMobile"
        >
          <div class="flex flex-col items-center justify-center gap-1.5">
            <span
              class="block h-0.5 w-4 rounded-full bg-current transition-all duration-200"
              :class="mobileOpen ? 'translate-y-2 rotate-45' : ''"
            />
            <span
              class="block h-0.5 w-4 rounded-full bg-current transition-all duration-150"
              :class="mobileOpen ? 'opacity-0' : 'opacity-100'"
            />
            <span
              class="block h-0.5 w-4 rounded-full bg-current transition-all duration-200"
              :class="mobileOpen ? '-translate-y-2 -rotate-45' : ''"
            />
          </div>
        </button>
      </nav>
    </div>

    <!-- Mobile nav overlay -->
    <Transition
      enter-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="mobileOpen"
        class="fixed inset-0 z-40 bg-white dark:bg-zinc-950 lg:hidden"
        @click.self="closeMobile"
      >
        <div class="flex h-full flex-col overflow-y-auto px-4 pb-8 pt-20">
          <div class="mb-4 flex items-center justify-between rounded-lg border border-zinc-200 px-3 py-2.5 dark:border-zinc-800">
            <span class="text-sm font-medium text-zinc-600 dark:text-zinc-400">Theme</span>
            <button
              type="button"
              class="flex h-8 w-8 items-center justify-center rounded-md text-zinc-600 dark:text-zinc-400"
              @click="toggleTheme"
            >
              <svg v-if="isDark" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <svg v-else class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            </button>
          </div>

          <ul class="flex flex-col gap-1">
            <li>
              <RouterLink
                to="/"
                class="block rounded-md px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                :class="route.path === '/' ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50' : ''"
                @click="closeMobile"
              >
                Home
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/about"
                class="block rounded-md px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                :class="route.path === '/about' ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50' : ''"
                @click="closeMobile"
              >
                About
              </RouterLink>
            </li>
            <li>
              <button
                type="button"
                class="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                @click="mobileFeaturesSub = !mobileFeaturesSub"
              >
                Products
                <svg class="h-4 w-4 text-zinc-400 transition-transform" :class="mobileFeaturesSub ? 'rotate-180' : ''" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <ul v-if="mobileFeaturesSub" class="ml-3 mt-1 space-y-1 border-l border-zinc-200 pl-3 dark:border-zinc-800">
                <li v-for="feature in featureLinks" :key="feature.label">
                  <RouterLink
                    :to="feature.to"
                    class="block rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    @click="closeMobile"
                  >
                    {{ feature.label }}
                  </RouterLink>
                </li>
              </ul>
            </li>
            <li>
              <RouterLink
                to="/governance"
                class="block rounded-md px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                :class="route.path === '/governance' ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50' : ''"
                @click="closeMobile"
              >
                Governance
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/docs"
                class="block rounded-md px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                :class="route.path.startsWith('/docs') ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50' : ''"
                @click="closeMobile"
              >
                Docs
              </RouterLink>
            </li>
            <li>
              <RouterLink
                to="/use-cases"
                class="block rounded-md px-3 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
                :class="route.path === '/use-cases' ? 'bg-zinc-100 text-zinc-950 dark:bg-zinc-800 dark:text-zinc-50' : ''"
                @click="closeMobile"
              >
                Use Cases
              </RouterLink>
            </li>
          </ul>

          <div class="mt-auto pt-8">
            <a
              href="https://github.com/nshaibu/volnux"
              target="_blank"
              rel="noopener noreferrer"
              class="flex w-full items-center justify-center gap-2 rounded-md border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-50"
            >
              <svg class="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
              GitHub
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </header>

  <div class="h-14" />
</template>
