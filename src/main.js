import { createApp } from 'vue'
import App from './App.vue'
import router from './routes'
import i18n from './i18n' 
import 'bootstrap'; 
import 'selectize';
import 'bootstrap/dist/css/bootstrap.min.css'; 
import 'selectize/dist/css/selectize.css';
import './Admin/assets/sass/main.scss';
import './Admin/assets/js/main';
import './Admin/assets/vendors/css/bootstrap.min.css'
import './Admin/assets/vendors/js/bootstrap.min.js'
const app = createApp(App)

app.use(router)
app.use(i18n) 

app.mount('#app')
window.jQuery = window.$ = jQuery;