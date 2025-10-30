export const weatherPage = {
  render() {
    return `
      <div class="widget">
        <h2>🌤️ Weather Forecast</h2>
        <p>Get current weather for any location</p>
        <div class="input-group">
          <input type="text" id="cityInput" placeholder="Enter city name (e.g., London)" />
          <button id="weatherBtn">Get Weather</button>
        </div>
        <div id="weatherResult"></div>
      </div>
    `
  },

  setupEventListeners() {
    const weatherBtn = document.getElementById('weatherBtn')
    const cityInput = document.getElementById('cityInput')

    if (weatherBtn) {
      weatherBtn.addEventListener('click', () => this.getWeather())
      cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.getWeather()
      })
    }
  },

  async getWeather() {
    const city = document.getElementById('cityInput').value
    const resultDiv = document.getElementById('weatherResult')

    if (!city) {
      resultDiv.innerHTML = '<div class="error">Please enter a city name</div>'
      return
    }

    resultDiv.innerHTML = '<div class="loading"><div class="spinner"></div>Loading weather...</div>'

    try {
      const geoResponse = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=\${encodeURIComponent(city)}&count=1&language=en&format=json`)
      const geoData = await geoResponse.json()

      if (!geoData.results || geoData.results.length === 0) {
        resultDiv.innerHTML = '<div class="error">City not found. Please try another city.</div>'
        return
      }

      const { latitude, longitude, name, country } = geoData.results[0]

      const weatherResponse = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=\${latitude}&longitude=\${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code&temperature_unit=celsius`)
      const weatherData = await weatherResponse.json()

      const current = weatherData.current
      const weatherCode = this.getWeatherDescription(current.weather_code)

      resultDiv.innerHTML = `
        <div class="result">
          <h3>\${name}, \${country}</h3>
          <div class="weather-grid">
            <div class="weather-card">
              <h4>Temperature</h4>
              <p style="font-size: 2em; color: #ff4444;">\${current.temperature_2m}°C</p>
            </div>
            <div class="weather-card">
              <h4>Condition</h4>
              <p>\${weatherCode}</p>
            </div>
            <div class="weather-card">
              <h4>Humidity</h4>
              <p>\${current.relative_humidity_2m}%</p>
            </div>
            <div class="weather-card">
              <h4>Wind Speed</h4>
              <p>\${current.wind_speed_10m} km/h</p>
            </div>
          </div>
          <p style="margin-top: 20px; color: #999;">
            Latitude: \${latitude}° | Longitude: \${longitude}°
          </p>
        </div>
      `
    } catch (error) {
      resultDiv.innerHTML = `<div class="error">Error fetching weather: \${error.message}</div>`
    }
  },

  getWeatherDescription(code) {
    const descriptions = {
      0: 'Clear sky',
      1: 'Mainly clear',
      2: 'Partly cloudy',
      3: 'Overcast',
      45: 'Foggy',
      48: 'Foggy with rime',
      51: 'Light drizzle',
      53: 'Moderate drizzle',
      55: 'Dense drizzle',
      61: 'Slight rain',
      63: 'Moderate rain',
      65: 'Heavy rain',
      71: 'Slight snow',
      73: 'Moderate snow',
      75: 'Heavy snow',
      80: 'Slight rain showers',
      81: 'Moderate rain showers',
      82: 'Violent rain showers',
      85: 'Slight snow showers',
      86: 'Heavy snow showers',
      95: 'Thunderstorm',
      96: 'Thunderstorm with hail',
      99: 'Thunderstorm with hail'
    }
    return descriptions[code] || 'Unknown'
  }
}