import DefaultTheme from 'vitepress/theme'
import SlideReader from './SlideReader.vue'
import ReadingMode from './ReadingMode.vue'
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('SlideReader', SlideReader)
    app.component('ReadingMode', ReadingMode)
  }
}
