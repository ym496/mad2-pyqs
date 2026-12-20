import fs from 'node:fs'
import path from 'node:path'

export interface WeekStat {
  week: number
  label: string
  link: string
  quiz1: number
  quiz2: number
  endTerm: number
  total: number
}

export interface StatsData {
  weeks: WeekStat[]
  totals: {
    quiz1: number
    quiz2: number
    endTerm: number
    total: number
  }
  paperCounts: {
    quiz1: number
    quiz2: number
    endTerm: number
    total: number
  }
}

declare const data: StatsData
export { data }

export default {
  watch: ['./weeks/week-*.md'],
  load(): StatsData {
    const weeksDir = path.resolve(import.meta.dirname, 'weeks')
    const weeks: WeekStat[] = []
    const paperSets = {
      quiz1: new Set<string>(),
      quiz2: new Set<string>(),
      endTerm: new Set<string>(),
    }

    for (let i = 1; i <= 12; i++) {
      const file = path.join(weeksDir, `week-${String(i).padStart(2, '0')}.md`)
      const content = fs.existsSync(file) ? fs.readFileSync(file, 'utf-8') : ''
      const blocks = content.split(/(?=^## Q\d+)/m)
      let quiz1 = 0
      let quiz2 = 0
      let endTerm = 0

      for (const block of blocks) {
        if (!block.startsWith('## Q')) continue
        const header = block.split('\n', 1)[0]
        const h3Matches = block.match(/^### Q\d+\.\d+/gm)
        const qCount = h3Matches ? h3Matches.length : 1
        const badgeMatch = header.match(/text="([^"]+)"/)
        const badge = badgeMatch ? badgeMatch[1] : header

        if (/Quiz 1/i.test(badge)) {
          quiz1 += qCount
          paperSets.quiz1.add(badge)
        } else if (/Quiz 2/i.test(badge)) {
          quiz2 += qCount
          paperSets.quiz2.add(badge)
        } else if (/End\s*Term/i.test(badge)) {
          endTerm += qCount
          paperSets.endTerm.add(badge)
        }
      }

      weeks.push({
        week: i,
        label: `Week ${i}`,
        link: `/weeks/week-${String(i).padStart(2, '0')}`,
        quiz1,
        quiz2,
        endTerm,
        total: quiz1 + quiz2 + endTerm,
      })
    }

    const totals = weeks.reduce(
      (acc, w) => ({
        quiz1: acc.quiz1 + w.quiz1,
        quiz2: acc.quiz2 + w.quiz2,
        endTerm: acc.endTerm + w.endTerm,
        total: acc.total + w.total,
      }),
      { quiz1: 0, quiz2: 0, endTerm: 0, total: 0 }
    )

    return {
      weeks,
      totals,
      paperCounts: {
        quiz1: paperSets.quiz1.size,
        quiz2: paperSets.quiz2.size,
        endTerm: paperSets.endTerm.size,
        total: paperSets.quiz1.size + paperSets.quiz2.size + paperSets.endTerm.size,
      },
    }
  },
}
