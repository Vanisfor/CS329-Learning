import DefaultTheme from 'vitepress/theme'
import SlideReader from './SlideReader.vue'
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) { app.component('SlideReader', SlideReader) }
}
