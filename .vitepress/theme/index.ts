import DefaultTheme from 'vitepress/theme'
import AppShot from './AppShot.vue'
import StartRoutes from './StartRoutes.vue'
import ShotPair from './ShotPair.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('AppShot', AppShot)
    app.component('ShotPair', ShotPair)
    app.component('StartRoutes', StartRoutes)
  }
}
