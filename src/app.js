import { weatherPage } from './pages/weather.js'
import { currencyPage } from './pages/currency.js'
import { userGeneratorPage } from './pages/userGenerator.js'
import { jokeGeneratorPage } from './pages/jokes.js'

const pages = {
  weather: weatherPage,
  currency: currencyPage,
  userGenerator: userGeneratorPage,
  jokes: jokeGeneratorPage
}

let currentPage = 'weather'

const App = {
  render() {
    return `
      <header>
        <div class="container">
          <h1>🌐 Multi API Dashboard</h1>
          <p>Real-time data from multiple public APIs</p>
          <nav>
            <button class="nav-btn active" data-page="weather">🌤️ Weather</button>
            <button class="nav-btn" data-page="currency">💱 Currency</button>
            <button class="nav-btn" data-page="userGenerator">👤 Users</button>
            <button class="nav-btn" data-page="jokes">😂 Jokes</button>
          </nav>
        </div>
      </header>
      <div class="container">
        <div class="pages">
          <div class="page active" data-page="weather">
            \${pages.weather.render()}
          </div>
          <div class="page" data-page="currency">
            \${pages.currency.render()}
          </div>
          <div class="page" data-page="userGenerator">
            \${pages.userGenerator.render()}
          </div>
          <div class="page" data-page="jokes">
            \${pages.jokes.render()}
          </div>
        </div>
      </div>
      <footer>
        <p>© 2024 Multi API Dashboard | Powered by Vite & Public APIs</p>
      </footer>
    `
  },

  setupEventListeners() {
    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const pageId = e.target.getAttribute('data-page')
        this.switchPage(pageId)
      })
    })

    Object.values(pages).forEach(page => {
      if (page.setupEventListeners) {
        page.setupEventListeners()
      }
    })
  },

  switchPage(pageId) {
    currentPage = pageId

    document.querySelectorAll('.nav-btn').forEach(btn => {
      btn.classList.remove('active')
    })
    document.querySelector(`[data-page="\${pageId}"]`).classList.add('active')

    document.querySelectorAll('.page').forEach(page => {
      page.classList.remove('active')
    })
    document.querySelector(`.page[data-page="\${pageId}"]`).classList.add('active')

    if (pages[pageId].setupEventListeners) {
      pages[pageId].setupEventListeners()
    }
  }
}

export default App