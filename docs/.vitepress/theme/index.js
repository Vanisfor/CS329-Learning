import DefaultTheme from 'vitepress/theme'
import SlideReader from './SlideReader.vue'
import ReadingMode from './ReadingMode.vue'
import './notes.css'
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('SlideReader', SlideReader)
    app.component('ReadingMode', ReadingMode)
  }
}
