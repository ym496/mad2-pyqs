import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import CustomLayout from './CustomLayout.vue'
import ExamFilter from './ExamFilter.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  Layout: CustomLayout,
  enhanceApp({ app }) {
    app.component('ExamFilter', ExamFilter)
  },
} satisfies Theme
