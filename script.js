const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

const number = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});

function parseValue(id) {
  return Number.parseFloat(document.getElementById(id).value);
}

function renderList(container, entries) {
  const list = entries.map((item) => `<li>${item}</li>`).join("");
  container.innerHTML = `<ul class="result-list">${list}</ul>`;
}

document.getElementById("interest-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const principal = parseValue("principal");
  const ratePercent = parseValue("rate");
  const years = parseValue("time");
  const frequency = parseValue("compound-frequency");

  const output = document.getElementById("interest-results");

  if (
    [principal, ratePercent, years, frequency].some((value) => Number.isNaN(value)) ||
    principal < 0 ||
    ratePercent < 0 ||
    years < 0 ||
    frequency < 1
  ) {
    output.innerHTML = "<p>Please enter valid non-negative values (frequency must be at least 1).</p>";
    return;
  }

  const rate = ratePercent / 100;

  const simpleInterest = principal * rate * years;
  const simpleTotal = principal + simpleInterest;

  const compoundTotal = principal * (1 + rate / frequency) ** (frequency * years);
  const compoundInterest = compoundTotal - principal;

  renderList(output, [
    `Simple Interest: <strong>${currency.format(simpleInterest)}</strong>`,
    `Simple Total Amount: <strong>${currency.format(simpleTotal)}</strong>`,
    `Compound Interest: <strong>${currency.format(compoundInterest)}</strong>`,
    `Compound Total Amount: <strong>${currency.format(compoundTotal)}</strong>`,
  ]);
});

document.getElementById("fare-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const baseFare = parseValue("base-fare");
  const distance = parseValue("distance");
  const perKm = parseValue("rate-per-km");
  const extraFee = parseValue("extra-fee");

  const output = document.getElementById("fare-results");

  if (
    [baseFare, distance, perKm, extraFee].some((value) => Number.isNaN(value)) ||
    baseFare < 0 ||
    distance < 0 ||
    perKm < 0 ||
    extraFee < 0
  ) {
    output.innerHTML = "<p>Please enter valid non-negative values.</p>";
    return;
  }

  const distanceCost = distance * perKm;
  const totalFare = baseFare + distanceCost + extraFee;

  renderList(output, [
    `Base Fare: <strong>${currency.format(baseFare)}</strong>`,
    `Distance Charge (${number.format(distance)} km × ${currency.format(perKm)}): <strong>${currency.format(distanceCost)}</strong>`,
    `Additional Fees: <strong>${currency.format(extraFee)}</strong>`,
    `Total Fare: <strong>${currency.format(totalFare)}</strong>`,
  ]);
});
