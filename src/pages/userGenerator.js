export const userGeneratorPage = {
  render() {
    return `
      <div class="widget">
        <h2>👤 Random User Generator</h2>
        <p>Generate random user profiles</p>
        <div class="input-group">
          <select id="countryFilter">
            <option value="">All Countries</option>
            <option value="us">United States</option>
            <option value="gb">United Kingdom</option>
            <option value="fr">France</option>
            <option value="de">Germany</option>
            <option value="au">Australia</option>
            <option value="br">Brazil</option>
            <option value="nl">Netherlands</option>
            <option value="es">Spain</option>
          </select>
          <button id="generateUserBtn">Generate User</button>
        </div>
        <div id="userResult"></div>
      </div>
    `
  },

  setupEventListeners() {
    const generateBtn = document.getElementById('generateUserBtn')

    if (generateBtn) {
      generateBtn.addEventListener('click', () => this.generateUser())
    }
  },

  async generateUser() {
    const country = document.getElementById('countryFilter').value
    const resultDiv = document.getElementById('userResult')

    resultDiv.innerHTML = '<div class="loading"><div class="spinner"></div>Generating user...</div>'

    try {
      const url = country ? `https://randomuser.me/api/?nat=\${country}` : 'https://randomuser.me/api/'
      const response = await fetch(url)
      const data = await response.json()

      if (!data.results || data.results.length === 0) {
        resultDiv.innerHTML = '<div class="error">Failed to generate user</div>'
        return
      }

      const user = data.results[0]
      const name = `\${user.name.first} \${user.name.last}`
      const email = user.email
      const phone = user.phone
      const country_name = user.location.country
      const city = user.location.city
      const picture = user.picture.large

      resultDiv.innerHTML = `
        <div class="result-item">
          <img src="\${picture}" alt="\${name}" />
          <div class="result-content">
            <p><strong>Name:</strong> \${name}</p>
            <p><strong>Email:</strong> \${email}</p>
            <p><strong>Phone:</strong> \${phone}</p>
            <p><strong>Location:</strong> \${city}, \${country_name}</p>
            <p><strong>Username:</strong> \${user.login.username}</p>
          </div>
        </div>
      `
    } catch (error) {
      resultDiv.innerHTML = `<div class="error">Error generating user: \${error.message}</div>`
    }
  }
}