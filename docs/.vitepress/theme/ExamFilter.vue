<script setup lang="ts">
import { ref, watch, onMounted, nextTick } from 'vue'
import { useRoute } from 'vitepress'

type FilterOption = 'All' | 'Quiz 1' | 'Quiz 2' | 'End Term'
const options: FilterOption[] = ['All', 'Quiz 1', 'Quiz 2', 'End Term']

const active = ref<FilterOption>('All')
const visibleCount = ref<number | null>(null)
const totalCount = ref<number>(0)
const counts = ref<Partial<Record<FilterOption, number>>>({})
const rootRef = ref<HTMLElement | null>(null)
const route = useRoute()

function detectExam(h2: HTMLElement): FilterOption | null {
  const badge = h2.querySelector('.VPBadge')
  const text = (badge?.textContent || h2.textContent || '').trim()
  if (/^Quiz 1\b/i.test(text)) return 'Quiz 1'
  if (/^Quiz 2\b/i.test(text)) return 'Quiz 2'
  if (/^End\s*Term\b/i.test(text)) return 'End Term'
  return null
}

function syncOutline(visibleIds: Set<string>, shown: number, total: number) {
  const outlineNavs = document.querySelectorAll('.VPDocAsideOutline')
  outlineNavs.forEach((nav) => {
    const el = nav as HTMLElement
    if (total > 0) {
      el.style.display = shown > 0 ? '' : 'none'
    } else {
      el.style.display = ''
    }
  })

  const outlineLinks = document.querySelectorAll(
    '.VPDocAsideOutline a.outline-link, .VPLocalNavOutlineDropdown a.outline-link'
  )
  outlineLinks.forEach((link) => {
    const href = link.getAttribute('href') || ''
    if (!href.startsWith('#')) return
    const id = decodeURIComponent(href.slice(1))
    const li = link.closest('li') as HTMLElement | null
    if (li) {
      li.style.display = active.value === 'All' || visibleIds.has(id) ? '' : 'none'
    }
  })
}

function applyFilter() {
  const docRoot = rootRef.value?.parentElement || document.querySelector('.vp-doc > div')
  if (!docRoot) return

  const children = Array.from(docRoot.children) as HTMLElement[]
  const groups: {
    exam: FilterOption | null
    elements: HTMLElement[]
    trailingHr: HTMLElement | null
    headingIds: string[]
    questionCount: number
  }[] = []

  let current: (typeof groups)[number] | null = null
  let currentSubCount = 0

  for (const el of children) {
    if (el.tagName === 'H2') {
      if (current) {
        current.questionCount = currentSubCount > 0 ? currentSubCount : 1
        groups.push(current)
      }
      currentSubCount = 0
      current = {
        exam: detectExam(el),
        elements: [el],
        trailingHr: null,
        headingIds: el.id ? [el.id] : [],
        questionCount: 1,
      }
    } else if (current) {
      if (el.tagName === 'HR') {
        current.trailingHr = el
      } else {
        current.elements.push(el)
        if (el.tagName === 'H3') {
          currentSubCount++
          if (el.id) current.headingIds.push(el.id)
        }
      }
    }
  }
  if (current) {
    current.questionCount = currentSubCount > 0 ? currentSubCount : 1
    groups.push(current)
  }

  const nextCounts: Record<FilterOption, number> = {
    All: 0,
    'Quiz 1': 0,
    'Quiz 2': 0,
    'End Term': 0,
  }
  for (const g of groups) {
    nextCounts.All += g.questionCount
    if (g.exam) nextCounts[g.exam] += g.questionCount
  }
  counts.value = nextCounts

  totalCount.value = groups.length
  let shown = 0
  const visibleIds = new Set<string>()
  const visibleGroups: typeof groups = []

  for (const g of groups) {
    const show = active.value === 'All' || g.exam === active.value
    if (show) {
      shown++
      visibleGroups.push(g)
      for (const id of g.headingIds) visibleIds.add(id)
    }
    for (const el of g.elements) {
      el.style.display = show ? '' : 'none'
    }
    if (g.trailingHr) {
      g.trailingHr.style.display = 'none'
    }
  }

  for (let i = 0; i < visibleGroups.length - 1; i++) {
    const hr = visibleGroups[i].trailingHr
    if (hr) hr.style.display = ''
  }

  visibleCount.value = shown
  syncOutline(visibleIds, shown, groups.length)
  nextTick(() => {
    syncOutline(visibleIds, shown, groups.length)
    window.dispatchEvent(new Event('scroll'))
  })
}

function selectFilter(opt: FilterOption) {
  active.value = opt
  applyFilter()
}

onMounted(() => {
  nextTick(() => {
    setTimeout(applyFilter, 0)
  })
})

watch(
  () => route.path,
  () => {
    active.value = 'All'
    nextTick(() => {
      setTimeout(applyFilter, 20)
    })
  }
)
</script>

<template>
  <div ref="rootRef" class="exam-filter-wrap">
    <div class="exam-filter" role="tablist" aria-label="Filter questions by exam">
      <button
        v-for="opt in options"
        :key="opt"
        type="button"
        role="tab"
        :aria-selected="active === opt"
        :class="['exam-filter-btn', { active: active === opt }]"
        @click="selectFilter(opt)"
      >
        <span>{{ opt }}</span>
        <span v-if="counts[opt] !== undefined" class="exam-filter-count">({{ counts[opt] }})</span>
      </button>
    </div>
    <p v-if="totalCount > 0 && visibleCount === 0" class="exam-filter-empty">
      No {{ active }} questions in this week.
    </p>
  </div>
</template>
