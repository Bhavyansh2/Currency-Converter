const API_URL = "https://api.exchangerate-api.com/v4/latest/USD";

const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const resultDiv = document.getElementById("result");
const errorDiv = document.getElementById("error");
const chartCanvas = document.getElementById("trendChart");

let rates = {};
let chart;

// Fetch currency data
fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    rates = data.rates;
    populateDropdowns(rates);
  })
  .catch(() => showError("Failed to load currency rates."));

function populateDropdowns(rateData) {
  const options = Object.keys(rateData)
    .map(code => `<option value="${code}">${code}</option>`)
    .join("");
  fromCurrency.innerHTML = options;
  toCurrency.innerHTML = options;

  fromCurrency.value = "USD";
  toCurrency.value = "INR";
}

convertBtn.addEventListener("click", () => {
  clearError();
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amt = parseFloat(amountInput.value);

  if (isNaN(amt) || amt <= 0) {
    return showError("Enter a valid positive amount.");
  }

  const converted = (amt / rates[from]) * rates[to];
  resultDiv.textContent = `${amt.toFixed(2)} ${from} = ${converted.toFixed(2)} ${to}`;

  drawTrendChart(from, to);
});

function showError(message) {
  errorDiv.textContent = message;
  errorDiv.classList.remove("hidden");
  resultDiv.textContent = "";
}

function clearError() {
  errorDiv.textContent = "";
  errorDiv.classList.add("hidden");
}