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

const COPY_ICON =
  '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M0 6.75C0 5.784.784 5 1.75 5h1.5a.75.75 0 0 1 0 1.5h-1.5a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-1.5a.75.75 0 0 1 1.5 0v1.5A1.75 1.75 0 0 1 9.25 16h-7.5A1.75 1.75 0 0 1 0 14.25Z"/><path fill="currentColor" d="M5 1.75C5 .784 5.784 0 6.75 0h7.5C15.216 0 16 .784 16 1.75v7.5A1.75 1.75 0 0 1 14.25 11h-7.5A1.75 1.75 0 0 1 5 9.25Zm1.75-.25a.25.25 0 0 0-.25.25v7.5c0 .138.112.25.25.25h7.5a.25.25 0 0 0 .25-.25v-7.5a.25.25 0 0 0-.25-.25Z"/></svg>'

const CHECK_ICON =
  '<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M13.78 4.22a.75.75 0 0 1 0 1.06l-7.25 7.25a.75.75 0 0 1-1.06 0L2.22 9.28a.751.751 0 0 1 .018-1.042.751.751 0 0 1 1.042-.018L6 10.94l6.72-6.72a.75.75 0 0 1 1.06 0Z"/></svg>'

function detectExam(h2: HTMLElement): FilterOption | null {
  const badge = h2.querySelector('.VPBadge')
  const text = (badge?.textContent || h2.textContent || '').trim()
  if (/^Quiz 1\b/i.test(text)) return 'Quiz 1'
  if (/^Quiz 2\b/i.test(text)) return 'Quiz 2'
  if (/^End\s*Term\b/i.test(text)) return 'End Term'
  return null
}

function wrapInlineCode(text: string): string {
  const clean = text.replace(/\u200B/g, '')
  if (!clean.includes('`')) return `\`${clean}\``
  return `\`\` ${clean} \`\``
}

function serializeInline(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) {
    return (node.textContent || '').replace(/\u200B/g, '')
  }
  if (node.nodeType !== Node.ELEMENT_NODE) return ''
  const el = node as HTMLElement
  const tag = el.tagName

  if (el.classList.contains('header-anchor') || el.classList.contains('q-copy-btn')) {
    return ''
  }
  if (tag === 'CODE') {
    return wrapInlineCode(el.textContent || '')
  }
  if (tag === 'STRONG' || tag === 'B') {
    const inner = Array.from(el.childNodes).map(serializeInline).join('')
    return inner ? `**${inner}**` : ''
  }
  if (tag === 'EM' || tag === 'I') {
    const inner = Array.from(el.childNodes).map(serializeInline).join('')
    return inner ? `*${inner}*` : ''
  }
  if (tag === 'BR') return '\n'
  if (tag === 'A') {
    const inner = Array.from(el.childNodes).map(serializeInline).join('')
    const href = el.getAttribute('href')
    return href && !href.startsWith('#') ? `[${inner}](${href})` : inner
  }
  return Array.from(el.childNodes).map(serializeInline).join('')
}

function extractCodeFence(el: HTMLElement): string {
  let lang = el.querySelector('span.lang')?.textContent?.trim() || ''
  if (!lang) {
    const langClass = Array.from(el.classList).find((c) => c.startsWith('language-'))
    if (langClass) lang = langClass.slice('language-'.length)
  }
  const codeEl = el.querySelector('pre code') || el.querySelector('code')
  let code = ''
  if (codeEl) {
    const lines = codeEl.querySelectorAll('.line')
    if (lines.length > 0) {
      code = Array.from(lines)
        .map((line) => line.textContent || '')
        .join('\n')
    } else {
      code = codeEl.textContent || ''
    }
  } else {
    code = el.textContent || ''
  }
  code = code.replace(/\n$/, '')
  const fence = code.includes('```') ? '````' : '```'
  return `${fence}${lang}\n${code}\n${fence}`
}

function serializeHeading(el: HTMLElement): string {
  const level = el.tagName === 'H2' ? '##' : '###'
  let title = ''
  for (const child of Array.from(el.childNodes)) {
    if (child.nodeType === Node.ELEMENT_NODE) {
      const ce = child as HTMLElement
      if (
        ce.classList.contains('VPBadge') ||
        ce.classList.contains('header-anchor') ||
        ce.classList.contains('q-copy-btn')
      ) {
        continue
      }
    }
    title += serializeInline(child)
  }
  return `${level} ${title.trim()}`
}

function serializeTable(table: HTMLElement): string {
  const rows = Array.from(table.querySelectorAll('tr'))
  if (rows.length === 0) return ''
  const lines: string[] = []
  rows.forEach((row, idx) => {
    const cells = Array.from(row.querySelectorAll('th, td')).map((cell) =>
      Array.from(cell.childNodes).map(serializeInline).join('').replace(/\|/g, '\\|').trim()
    )
    lines.push(`| ${cells.join(' | ')} |`)
    if (idx === 0) {
      lines.push(`| ${cells.map(() => '---').join(' | ')} |`)
    }
  })
  return lines.join('\n')
}

function serializeList(list: HTMLElement): string {
  const ordered = list.tagName === 'OL'
  const items = Array.from(list.children).filter((c) => c.tagName === 'LI')
  return items
    .map((li, idx) => {
      const marker = ordered ? `${idx + 1}.` : '-'
      const indent = ordered ? '   ' : '  '
      const blocks: string[] = []
      let inlineBuf = ''

      const flushInline = () => {
        const trimmed = inlineBuf.trim()
        if (trimmed) blocks.push(trimmed)
        inlineBuf = ''
      }

      for (const child of Array.from(li.childNodes)) {
        if (child.nodeType === Node.ELEMENT_NODE) {
          const ce = child as HTMLElement
          if (ce.tagName === 'P') {
            flushInline()
            const txt = Array.from(ce.childNodes).map(serializeInline).join('').trim()
            if (txt) blocks.push(txt)
            continue
          }
          if (ce.classList.contains('vp-code') || Array.from(ce.classList).some((c) => c.startsWith('language-'))) {
            flushInline()
            blocks.push(extractCodeFence(ce))
            continue
          }
          if (ce.tagName === 'PRE') {
            flushInline()
            blocks.push(extractCodeFence(ce))
            continue
          }
          if (ce.tagName === 'UL' || ce.tagName === 'OL') {
            flushInline()
            blocks.push(serializeList(ce))
            continue
          }
        }
        inlineBuf += serializeInline(child)
      }
      flushInline()

      if (blocks.length === 0) return `${marker}`
      const first = `${marker} ${blocks[0]}`
      if (blocks.length === 1) return first
      const rest = blocks
        .slice(1)
        .map((b) =>
          b
            .split('\n')
            .map((line) => (line ? `${indent}${line}` : ''))
            .join('\n')
        )
        .join('\n\n')
      return `${first}\n${rest}`
    })
    .join('\n')
}

function serializeElementsToMarkdown(elements: HTMLElement[]): string {
  const parts: string[] = []
  for (const el of elements) {
    if (el.tagName === 'DETAILS' || el.classList.contains('details')) {
      continue
    }
    if (el.tagName === 'H2' || el.tagName === 'H3') {
      parts.push(serializeHeading(el))
      continue
    }
    if (el.tagName === 'P') {
      const txt = Array.from(el.childNodes).map(serializeInline).join('').trim()
      if (txt) parts.push(txt)
      continue
    }
    if (Array.from(el.classList).some((c) => c.startsWith('language-'))) {
      parts.push(extractCodeFence(el))
      continue
    }
    if (el.tagName === 'PRE') {
      parts.push(extractCodeFence(el))
      continue
    }
    if (el.tagName === 'UL' || el.tagName === 'OL') {
      const lst = serializeList(el)
      if (lst) parts.push(lst)
      continue
    }
    if (el.tagName === 'TABLE') {
      const tbl = serializeTable(el)
      if (tbl) parts.push(tbl)
      continue
    }
    if (el.tagName === 'BLOCKQUOTE') {
      const bq = (el.textContent || '')
        .trim()
        .split('\n')
        .map((l) => `> ${l}`)
        .join('\n')
      if (bq) parts.push(bq)
      continue
    }
    const fallback = (el.textContent || '').trim()
    if (fallback) parts.push(fallback)
  }
  return parts.join('\n\n')
}

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text)
    return
  }
  const ta = document.createElement('textarea')
  ta.value = text
  ta.style.position = 'fixed'
  ta.style.opacity = '0'
  document.body.appendChild(ta)
  ta.focus()
  ta.select()
  document.execCommand('copy')
  document.body.removeChild(ta)
}

function attachCopyButton(heading: HTMLElement, elementsProvider: () => HTMLElement[]) {
  const existing = heading.querySelector('.q-copy-btn')
  if (existing) existing.remove()

  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'q-copy-btn ignore-header'
  btn.title = 'Copy question Markdown for an LLM'
  btn.setAttribute('aria-label', 'Copy question Markdown for an LLM')
  btn.innerHTML = `${COPY_ICON}<span>Copy</span>`

  let resetTimer: number | undefined
  btn.addEventListener('click', async (e) => {
    e.preventDefault()
    e.stopPropagation()

    const markdown = serializeElementsToMarkdown(elementsProvider())
    const prompt = [
      `I'm trying to solve this question. Please walk through it step by step and explain the correct answer:`,
      '',
      markdown,
    ].join('\n')

    try {
      await copyText(prompt)
      btn.classList.add('copied')
      btn.innerHTML = `${CHECK_ICON}<span>Copied</span>`
      if (resetTimer) window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => {
        btn.classList.remove('copied')
        btn.innerHTML = `${COPY_ICON}<span>Copy</span>`
      }, 1800)
    } catch {
      // ignore clipboard errors silently
    }
  })

  heading.appendChild(btn)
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
    h2: HTMLElement
    exam: FilterOption | null
    elements: HTMLElement[]
    stemElements: HTMLElement[]
    subGroups: { h3: HTMLElement; elements: HTMLElement[] }[]
    trailingHr: HTMLElement | null
    headingIds: string[]
    questionCount: number
  }[] = []

  let current: (typeof groups)[number] | null = null
  let currentSub: { h3: HTMLElement; elements: HTMLElement[] } | null = null

  for (const el of children) {
    if (el.tagName === 'H2') {
      if (current) {
        current.questionCount = current.subGroups.length > 0 ? current.subGroups.length : 1
        groups.push(current)
      }
      currentSub = null
      current = {
        h2: el,
        exam: detectExam(el),
        elements: [el],
        stemElements: [el],
        subGroups: [],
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
          if (el.id) current.headingIds.push(el.id)
          currentSub = { h3: el, elements: [el] }
          current.subGroups.push(currentSub)
        } else if (currentSub) {
          currentSub.elements.push(el)
        } else {
          current.stemElements.push(el)
        }
      }
    }
  }
  if (current) {
    current.questionCount = current.subGroups.length > 0 ? current.subGroups.length : 1
    groups.push(current)
  }

  for (const g of groups) {
    attachCopyButton(g.h2, () => g.elements)
    for (const sub of g.subGroups) {
      attachCopyButton(sub.h3, () => [...g.stemElements, ...sub.elements])
    }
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
