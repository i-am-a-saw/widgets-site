import './style.css'
import App from './app.js'

document.querySelector('#app').innerHTML = App.render()
App.setupEventListeners()