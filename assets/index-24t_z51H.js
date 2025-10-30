(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const r of n)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function o(n){const r={};return n.integrity&&(r.integrity=n.integrity),n.referrerPolicy&&(r.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?r.credentials="include":n.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(n){if(n.ep)return;n.ep=!0;const r=o(n);fetch(n.href,r)}})();const g={render(){return`
      <div class="widget">
        <h2>🌤️ Weather Forecast</h2>
        <p>Get current weather for any location</p>
        <div class="input-group">
          <input type="text" id="cityInput" placeholder="Enter city name (e.g., London)" />
          <button id="weatherBtn">Get Weather</button>
        </div>
        <div id="weatherResult"></div>
      </div>
    `},setupEventListeners(){const e=document.getElementById("weatherBtn"),t=document.getElementById("cityInput");e&&(e.addEventListener("click",()=>this.getWeather()),t.addEventListener("keypress",o=>{o.key==="Enter"&&this.getWeather()}))},async getWeather(){const e=document.getElementById("cityInput").value,t=document.getElementById("weatherResult");if(!e){t.innerHTML='<div class="error">Please enter a city name</div>';return}t.innerHTML='<div class="loading"><div class="spinner"></div>Loading weather...</div>';try{const a=await(await fetch("https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json")).json();if(!a.results||a.results.length===0){t.innerHTML='<div class="error">City not found. Please try another city.</div>';return}const{latitude:n,longitude:r,name:s,country:i}=a.results[0],l=(await(await fetch("https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code&temperature_unit=celsius")).json()).current,v=this.getWeatherDescription(l.weather_code);t.innerHTML=`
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
      `}catch{t.innerHTML='<div class="error">Error fetching weather: ${error.message}</div>'}},getWeatherDescription(e){return{0:"Clear sky",1:"Mainly clear",2:"Partly cloudy",3:"Overcast",45:"Foggy",48:"Foggy with rime",51:"Light drizzle",53:"Moderate drizzle",55:"Dense drizzle",61:"Slight rain",63:"Moderate rain",65:"Heavy rain",71:"Slight snow",73:"Moderate snow",75:"Heavy snow",80:"Slight rain showers",81:"Moderate rain showers",82:"Violent rain showers",85:"Slight snow showers",86:"Heavy snow showers",95:"Thunderstorm",96:"Thunderstorm with hail",99:"Thunderstorm with hail"}[e]||"Unknown"}},m={render(){return`
      <div class="widget">
        <h2>💱 Currency Converter</h2>
        <p>Convert between 200+ currencies in real-time</p>
        <div class="input-group">
          <input type="number" id="amount" placeholder="Enter amount" value="1" min="0" />
          <select id="fromCurrency">
            <option value="usd">USD - US Dollar</option>
            <option value="eur">EUR - Euro</option>
            <option value="gbp">GBP - British Pound</option>
            <option value="jpy">JPY - Japanese Yen</option>
            <option value="cad">CAD - Canadian Dollar</option>
            <option value="rub">RUB - Russian Ruble</option>
          </select>
          <select id="toCurrency">
            <option value="eur">EUR - Euro</option>
            <option value="gbp">GBP - British Pound</option>
            <option value="usd">USD - US Dollar</option>
            <option value="jpy">JPY - Japanese Yen</option>
            <option value="cad">CAD - Canadian Dollar</option>
            <option value="rub">RUB - Russian Ruble</option>
          </select>
          <button id="convertBtn">Convert</button>
        </div>
        <div id="currencyResult"></div>
      </div>
    `},setupEventListeners(){const e=document.getElementById("convertBtn"),t=document.getElementById("amount");e&&(e.addEventListener("click",()=>this.convert()),t.addEventListener("keypress",o=>{o.key==="Enter"&&this.convert()}))},async convert(){const e=parseFloat(document.getElementById("amount").value),t=document.getElementById("fromCurrency").value,o=document.getElementById("toCurrency").value,a=document.getElementById("currencyResult");if(isNaN(e)||e<=0){a.innerHTML='<div class="error">Please enter a valid amount</div>';return}a.innerHTML='<div class="loading"><div class="spinner"></div>Converting...</div>';try{const i=(await(await fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${from}.json")).json())[t][o];if(!i){a.innerHTML='<div class="error">Conversion rate not available</div>';return}const d=(e*i).toFixed(2);a.innerHTML=`
        <div class="result">
          <div class="exchange-result">
            <div class="exchange-item">
              <h4>\${from.toUpperCase()}</h4>
              <p style="font-size: 1.8em; color: #ff4444;">\${amount}</p>
            </div>
            <div class="exchange-item">
              <h4 style="color: #66ff66;">→</h4>
            </div>
            <div class="exchange-item">
              <h4>\${to.toUpperCase()}</h4>
              <p class="exchange-rate">\${result}</p>
            </div>
          </div>
          <p style="margin-top: 20px; color: #999; text-align: center;">
            Rate: 1 \${from.toUpperCase()} = \${rate.toFixed(4)} \${to.toUpperCase()}
          </p>
        </div>
      `}catch{a.innerHTML='<div class="error">Error converting currency: ${error.message}</div>'}}},h={render(){return`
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
    `},setupEventListeners(){const e=document.getElementById("generateUserBtn");e&&e.addEventListener("click",()=>this.generateUser())},async generateUser(){const e=document.getElementById("countryFilter").value,t=document.getElementById("userResult");t.innerHTML='<div class="loading"><div class="spinner"></div>Generating user...</div>';try{const n=await(await fetch(e?"https://randomuser.me/api/?nat=${country}":"https://randomuser.me/api/")).json();if(!n.results||n.results.length===0){t.innerHTML='<div class="error">Failed to generate user</div>';return}const r=n.results[0],s="${user.name.first} ${user.name.last}",i=r.email,d=r.phone,p=r.location.country,l=r.location.city,v=r.picture.large;t.innerHTML=`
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
      `}catch{t.innerHTML='<div class="error">Error generating user: ${error.message}</div>'}}},y={render(){return`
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
    `},setupEventListeners(){const e=document.getElementById("generateJokeBtn");e&&e.addEventListener("click",()=>this.getJoke())},async getJoke(){const e=document.getElementById("jokeType").value,t=document.getElementById("jokeResult");t.innerHTML='<div class="loading"><div class="spinner"></div>Loading joke...</div>';try{let o="https://official-joke-api.appspot.com/random_joke";e==="programming"?o="https://official-joke-api.appspot.com/jokes/programming/random":e==="knock-knock"&&(o="https://official-joke-api.appspot.com/jokes/knock-knock/random");const n=await(await fetch(o)).json();if(Array.isArray(n)){const r=n[0],s="Q: ${joke.setup}\nA: ${joke.punchline}";t.innerHTML=`
          <div class="result">
            <div class="joke-text">\${joke_text}</div>
            <p style="color: #999; text-align: center; margin-top: 10px;">Type: \${jokeType || 'General'}</p>
          </div>
        `}else{const r="Q: ${data.setup}\nA: ${data.punchline}";t.innerHTML=`
          <div class="result">
            <div class="joke-text">\${joke_text}</div>
            <p style="color: #999; text-align: center; margin-top: 10px;">Type: \${data.type}</p>
          </div>
        `}}catch{t.innerHTML='<div class="error">Error fetching joke: ${error.message}</div>'}}},c={weather:g,currency:m,userGenerator:h,jokes:y},u={render(){return`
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
    `},setupEventListeners(){document.querySelectorAll(".nav-btn").forEach(e=>{e.addEventListener("click",t=>{const o=t.target.getAttribute("data-page");this.switchPage(o)})}),Object.values(c).forEach(e=>{e.setupEventListeners&&e.setupEventListeners()})},switchPage(e){document.querySelectorAll(".nav-btn").forEach(t=>{t.classList.remove("active")}),document.querySelector('[data-page="${pageId}"]').classList.add("active"),document.querySelectorAll(".page").forEach(t=>{t.classList.remove("active")}),document.querySelector('.page[data-page="${pageId}"]').classList.add("active"),c[e].setupEventListeners&&c[e].setupEventListeners()}};document.querySelector("#app").innerHTML=u.render();u.setupEventListeners();
