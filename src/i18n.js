import { createI18n } from 'vue-i18n'
import dashboard from './Admin/lang/en/dashboard.json'
import messages from './Admin/lang/en/messages.json'
import admin from './Admin/lang/en/admin.json'
import resource from './Admin/lang/en/resource.json'
import sidebar from './Admin/lang/en/sidebar.json'
const i18n = createI18n({
  locale: 'en', 
  fallbackLocale: 'en',
  messages: {
    en: {
      admin,
      messages,
      dashboard,
      resource,
      sidebar
    }
  }
})

export default i18n
