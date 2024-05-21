import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import './style.css'
import App from './App.vue'
import router from './router/router'

import bn from './i18n/bn.json'
import en from './i18n/en.json'

import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: {
    en: { ...en },
    bn: { ...bn }
  }
})

const prefersDarkScheme = window.matchMedia("(prefers-color-scheme: dark)");

// if (prefersDarkScheme.matches) {
//   vuetify.framework.theme.global.name.value = 'dark';
// } else {
//   vuetify.framework.theme.global.name.value = 'light';
// }

//const updateTheme = () => {
  //vuetify.framework.theme.global.name.value = prefersDarkScheme.matches ? 'dark' : 'light';
//};

// Listen for changes in the color scheme preference
//prefersDarkScheme.addEventListener('change', updateTheme);

// Set initial theme
//updateTheme();

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: prefersDarkScheme.matches ? 'dark' : 'light',
    themes: {
      light: {
        dark: false,
        colors: {
          primary: '#FAFFFD',
          secondary: '#424242',
          accent: '#82B1FF',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00'
        }
      },
      dark: {
        dark: true,
        colors: {
          primary: '#FAFFFD',
          secondary: '#424242',
          accent: '#82B1FF',
          error: '#FF5252',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00'
        }
      }
    }
  },
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
})

createApp(App).use(router).use(vuetify).use(i18n).mount('#app')
