<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data as stats } from '../../stats.data'

type ExamMode = 'all' | 'quiz1' | 'quiz2' | 'endTerm'

const mode = ref<ExamMode>('all')

const modes: { key: ExamMode; label: string }[] = [
  { key: 'all', label: 'All Exams' },
  { key: 'quiz1', label: 'Quiz 1' },
  { key: 'quiz2', label: 'Quiz 2' },
  { key: 'endTerm', label: 'End Term' },
]

const modeTotal = computed(() => {
  if (mode.value === 'all') return stats.totals.total
  return stats.totals[mode.value]
})

const maxBarCount = computed(() => {
  const vals = stats.weeks.map((w) => (mode.value === 'all' ? w.total : w[mode.value]))
  return Math.max(1, ...vals)
})

const peakWeeksForMode = computed(() => {
  const getVal = (w: (typeof stats.weeks)[number]) =>
    mode.value === 'all' ? w.total : w[mode.value]
  const mx = Math.max(...stats.weeks.map(getVal))
  return new Set(stats.weeks.filter((w) => mx > 0 && getVal(w) === mx).map((w) => w.week))
})

const mostTestedWeek = computed(() => {
  return [...stats.weeks].sort((a, b) => b.total - a.total)[0]
})

function pct(val: number, denom: number): string {
  if (!denom) return '0%'
  return `${((val / denom) * 100).toFixed(1)}%`
}

function widthPct(val: number, max: number): string {
  if (!max || val <= 0) return '0%'
  return `${(val / max) * 100}%`
}
</script>

<template>
  <div class="pyq-stats">
    <div class="stats-kpis">
      <div class="stat-kpi">
        <div class="stat-kpi-value">{{ stats.totals.total }}</div>
        <div class="stat-kpi-label">Total Questions</div>
      </div>
      <div class="stat-kpi">
        <div class="stat-kpi-value">{{ stats.paperCounts.total }}</div>
        <div class="stat-kpi-label">
          Papers ({{ stats.paperCounts.quiz1 }} Q1 · {{ stats.paperCounts.quiz2 }} Q2 · {{ stats.paperCounts.endTerm }} ET)
        </div>
      </div>
      <div class="stat-kpi">
        <div class="stat-kpi-value">Week {{ mostTestedWeek?.week }}</div>
        <div class="stat-kpi-label">
          Most Tested ({{ mostTestedWeek?.total }} questions)
        </div>
      </div>
      <div class="stat-kpi">
        <div class="stat-kpi-value">{{ stats.weeks.length }}</div>
        <div class="stat-kpi-label">Syllabus Weeks</div>
      </div>
    </div>

    <section class="stats-card">
      <div class="stats-card-head">
        <div>
          <h2 class="stats-card-title">Questions per Week</h2>
        </div>
        <div class="exam-filter" role="tablist" aria-label="Filter chart by exam">
          <button
            v-for="m in modes"
            :key="m.key"
            type="button"
            role="tab"
            :aria-selected="mode === m.key"
            :class="['exam-filter-btn', { active: mode === m.key }]"
            @click="mode = m.key"
          >
            {{ m.label }}
          </button>
        </div>
      </div>

      <div v-if="mode === 'all'" class="stats-legend">
        <span class="legend-item"><i class="legend-dot q1" />Quiz 1 ({{ stats.totals.quiz1 }})</span>
        <span class="legend-item"><i class="legend-dot q2" />Quiz 2 ({{ stats.totals.quiz2 }})</span>
        <span class="legend-item"><i class="legend-dot et" />End Term ({{ stats.totals.endTerm }})</span>
      </div>

      <div class="bar-chart">
        <a
          v-for="w in stats.weeks"
          :key="w.week"
          :href="withBase(w.link)"
          :class="['bar-row', { peak: peakWeeksForMode.has(w.week) }]"
        >
          <span class="bar-week">{{ w.label }}</span>
          <span class="bar-track">
            <template v-if="mode === 'all'">
              <span
                v-if="w.quiz1"
                class="bar-seg q1"
                :style="{ width: widthPct(w.quiz1, maxBarCount) }"
                :title="`Quiz 1: ${w.quiz1}`"
              />
              <span
                v-if="w.quiz2"
                class="bar-seg q2"
                :style="{ width: widthPct(w.quiz2, maxBarCount) }"
                :title="`Quiz 2: ${w.quiz2}`"
              />
              <span
                v-if="w.endTerm"
                class="bar-seg et"
                :style="{ width: widthPct(w.endTerm, maxBarCount) }"
                :title="`End Term: ${w.endTerm}`"
              />
            </template>
            <template v-else>
              <span
                v-if="w[mode]"
                :class="['bar-seg', mode === 'quiz1' ? 'q1' : mode === 'quiz2' ? 'q2' : 'et']"
                :style="{ width: widthPct(w[mode], maxBarCount) }"
              />
            </template>
          </span>
          <span class="bar-val">
            <strong>{{ mode === 'all' ? w.total : w[mode] }}</strong>
            <span class="bar-pct">({{ pct(mode === 'all' ? w.total : w[mode], modeTotal) }})</span>
          </span>
        </a>
      </div>
    </section>
  </div>
</template>
