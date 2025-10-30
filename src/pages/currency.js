export const currencyPage = {
  render() {
    return `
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
    `
  },

  setupEventListeners() {
    const convertBtn = document.getElementById('convertBtn')
    const amountInput = document.getElementById('amount')

    if (convertBtn) {
      convertBtn.addEventListener('click', () => this.convert())
      amountInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') this.convert()
      })
    }
  },

  async convert() {
    const amount = parseFloat(document.getElementById('amount').value)
    const from = document.getElementById('fromCurrency').value
    const to = document.getElementById('toCurrency').value
    const resultDiv = document.getElementById('currencyResult')

    if (isNaN(amount) || amount <= 0) {
      resultDiv.innerHTML = '<div class="error">Please enter a valid amount</div>'
      return
    }

    resultDiv.innerHTML = '<div class="loading"><div class="spinner"></div>Converting...</div>'

    try {
      const response = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/\${from}.json`)
      const data = await response.json()

      const rates = data[from]
      const rate = rates[to]

      if (!rate) {
        resultDiv.innerHTML = '<div class="error">Conversion rate not available</div>'
        return
      }

      const result = (amount * rate).toFixed(2)

      resultDiv.innerHTML = `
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
      `
    } catch (error) {
      resultDiv.innerHTML = `<div class="error">Error converting currency: \${error.message}</div>`
    }
  }
}