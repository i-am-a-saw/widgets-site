export const jokeGeneratorPage = {
  render() {
    return `
      <div class="widget">
        <h2>😂 Joke Generator</h2>
        <p>Get random programming and general jokes</p>
        <div class="input-group">
          <select id="jokeType">
            <option value="">All Jokes</option>
            <option value="programming">Programming</option>
            <option value="general">General</option>
            <option value="knock-knock">Knock-Knock</option>
          </select>
          <button id="generateJokeBtn">Get Joke</button>
        </div>
        <div id="jokeResult"></div>
      </div>
    `
  },

  setupEventListeners() {
    const generateBtn = document.getElementById('generateJokeBtn')

    if (generateBtn) {
      generateBtn.addEventListener('click', () => this.getJoke())
    }
  },

  async getJoke() {
    const jokeType = document.getElementById('jokeType').value
    const resultDiv = document.getElementById('jokeResult')

    resultDiv.innerHTML = '<div class="loading"><div class="spinner"></div>Loading joke...</div>'

    try {
      let url = 'https://official-joke-api.appspot.com/random_joke'

      if (jokeType === 'programming') {
        url = 'https://official-joke-api.appspot.com/jokes/programming/random'
      } else if (jokeType === 'knock-knock') {
        url = 'https://official-joke-api.appspot.com/jokes/knock-knock/random'
      }

      const response = await fetch(url)
      const data = await response.json()

      if (Array.isArray(data)) {
        const joke = data[0]
        const joke_text = `Q: \${joke.setup}\nA: \${joke.punchline}`
        resultDiv.innerHTML = `
          <div class="result">
            <div class="joke-text">\${joke_text}</div>
            <p style="color: #999; text-align: center; margin-top: 10px;">Type: \${jokeType || 'General'}</p>
          </div>
        `
      } else {
        const joke_text = `Q: \${data.setup}\nA: \${data.punchline}`
        resultDiv.innerHTML = `
          <div class="result">
            <div class="joke-text">\${joke_text}</div>
            <p style="color: #999; text-align: center; margin-top: 10px;">Type: \${data.type}</p>
          </div>
        `
      }
    } catch (error) {
      resultDiv.innerHTML = `<div class="error">Error fetching joke: \${error.message}</div>`
    }
  }
}