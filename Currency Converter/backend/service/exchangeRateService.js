const axios = require("axios");

class exchangeRateService {
  constructor() {
    this.rates = null;
    this.api = "b04d099a3d827cd5c75136fa";
    this.baseURL = "https://v6.exchangerate-api.com/v6/";
  }

  async getRates() {
    const url = `${this.baseURL}${this.api}/latest/USD`
    console.log(url);

    const response = await axios.get(url)
    if (response.status === 200 && response.data.result === "success") {
      this.rates = response.data.conversion_rates
    }

    return response.data
  }
  convert(amount, sourceCurrency, targetAmount) {
    const sourceRate = this.rates[sourceCurrency]
    const targetRate = this.rates[targetAmount]
    return amount * (targetRate / sourceRate)
  }

}

module.exports = new exchangeRateService()