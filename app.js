// ============================================================
// US Gas Cost Calculator — app.js
// Pure vanilla JS, all calculations in US units (miles, gallons, MPG)
// ============================================================

(function () {
    "use strict";

    // ----- DOM refs -----
    const distanceInput  = document.getElementById("distance");
    const mpgInput       = document.getElementById("mpg");
    const gasPriceInput  = document.getElementById("gasPrice");
    const tripTypeSelect = document.getElementById("tripType");
    const commuteCheck   = document.getElementById("commuteMode");
    const commuteOptions = document.getElementById("commuteOptions");
    const commuteDaysIn  = document.getElementById("commuteDays");
    const calculateBtn   = document.getElementById("calculateBtn");

    const resultsSection   = document.getElementById("results");
    const gallonsNeededEl  = document.getElementById("gallonsNeeded");
    const totalCostEl      = document.getElementById("totalCost");
    const costPerMileEl    = document.getElementById("costPerMile");
    const commuteResultsEl = document.getElementById("commuteResults");
    const dailyCostEl      = document.getElementById("dailyCost");
    const weeklyCostEl     = document.getElementById("weeklyCost");
    const monthlyCostEl    = document.getElementById("monthlyCost");
    const yearlyCostEl     = document.getElementById("yearlyCost");

    const mpgConverterIn = document.getElementById("mpgInput");
    const lkmConverterIn = document.getElementById("lkmInput");

    // ----- Toggle commute options -----
    commuteCheck.addEventListener("change", function () {
        commuteOptions.classList.toggle("visible", this.checked);
    });

    // ----- Main calculation -----
    calculateBtn.addEventListener("click", calculate);

    function calculate() {
        const distance = parseFloat(distanceInput.value);
        const mpg      = parseFloat(mpgInput.value);
        const price    = parseFloat(gasPriceInput.value);

        if (!distance || !mpg || !price || distance <= 0 || mpg <= 0 || price <= 0) {
            alert("Please enter valid positive numbers for distance, MPG, and gas price.");
            return;
        }

        const isRoundTrip    = tripTypeSelect.value === "roundtrip";
        const effectiveDist  = isRoundTrip ? distance * 2 : distance;

        // Core formula: Fuel cost = (distance / mpg) * price
        const gallons   = effectiveDist / mpg;
        const totalCost = gallons * price;
        const perMile   = totalCost / effectiveDist;

        gallonsNeededEl.textContent = gallons.toFixed(2) + " gal";
        totalCostEl.textContent     = "$" + totalCost.toFixed(2);
        costPerMileEl.textContent   = "$" + perMile.toFixed(3);

        resultsSection.classList.add("visible");

        // Commute breakdown
        if (commuteCheck.checked) {
            const days    = parseInt(commuteDaysIn.value, 10) || 5;
            // "distance" entered is one-way commute; daily = round trip
            const dailyDist  = distance * 2;
            const dailyGal   = dailyDist / mpg;
            const daily      = dailyGal * price;
            const weekly     = daily * days;
            const monthly    = weekly * 4.33;   // average weeks per month
            const yearly     = weekly * 52;

            dailyCostEl.textContent   = "$" + daily.toFixed(2);
            weeklyCostEl.textContent  = "$" + weekly.toFixed(2);
            monthlyCostEl.textContent = "$" + monthly.toFixed(2);
            yearlyCostEl.textContent  = "$" + yearly.toFixed(2);

            commuteResultsEl.classList.add("visible");
        } else {
            commuteResultsEl.classList.remove("visible");
        }
    }

    // ----- MPG <-> L/100km converter -----
    // 1 US MPG = 235.215 / L/100km
    const CONVERSION_FACTOR = 235.215;

    mpgConverterIn.addEventListener("input", function () {
        const val = parseFloat(this.value);
        if (val > 0) {
            lkmConverterIn.value = (CONVERSION_FACTOR / val).toFixed(2);
        } else {
            lkmConverterIn.value = "";
        }
    });

    lkmConverterIn.addEventListener("input", function () {
        const val = parseFloat(this.value);
        if (val > 0) {
            mpgConverterIn.value = (CONVERSION_FACTOR / val).toFixed(2);
        } else {
            mpgConverterIn.value = "";
        }
    });

    // ----- US State Gas Tax Data (federal 18.4 + state, cents/gal) -----
    // Sources: API / EIA approximate 2025 rates
    const gasTaxes = [
        ["Alabama", 44.3],
        ["Alaska", 27.0],
        ["Arizona", 37.4],
        ["Arkansas", 43.0],
        ["California", 77.9],
        ["Colorado", 40.4],
        ["Connecticut", 43.4],
        ["Delaware", 41.4],
        ["District of Columbia", 41.9],
        ["Florida", 36.6],
        ["Georgia", 39.2],
        ["Hawaii", 51.4],
        ["Idaho", 51.4],
        ["Illinois", 59.6],
        ["Indiana", 50.8],
        ["Iowa", 48.4],
        ["Kansas", 42.4],
        ["Kentucky", 44.4],
        ["Louisiana", 38.4],
        ["Maine", 48.4],
        ["Maryland", 47.1],
        ["Massachusetts", 44.9],
        ["Michigan", 45.1],
        ["Minnesota", 46.9],
        ["Mississippi", 37.2],
        ["Missouri", 35.7],
        ["Montana", 50.6],
        ["Nebraska", 44.8],
        ["Nevada", 51.5],
        ["New Hampshire", 42.0],
        ["New Jersey", 50.7],
        ["New Mexico", 35.3],
        ["New York", 48.2],
        ["North Carolina", 54.6],
        ["North Dakota", 41.4],
        ["Ohio", 56.5],
        ["Oklahoma", 37.4],
        ["Oregon", 56.4],
        ["Pennsylvania", 76.1],
        ["Rhode Island", 53.4],
        ["South Carolina", 44.8],
        ["South Dakota", 46.4],
        ["Tennessee", 44.4],
        ["Texas", 38.4],
        ["Utah", 49.0],
        ["Vermont", 50.3],
        ["Virginia", 45.6],
        ["Washington", 67.8],
        ["West Virginia", 54.2],
        ["Wisconsin", 51.3],
        ["Wyoming", 42.4]
    ];

    // Populate tax table (two-column layout)
    const tbody = document.getElementById("gasTaxBody");
    const half  = Math.ceil(gasTaxes.length / 2);

    for (let i = 0; i < half; i++) {
        const tr    = document.createElement("tr");
        const left  = gasTaxes[i];
        const right = gasTaxes[i + half];

        tr.innerHTML =
            "<td>" + left[0] + "</td><td>" + left[1].toFixed(1) + "</td>" +
            (right
                ? "<td>" + right[0] + "</td><td>" + right[1].toFixed(1) + "</td>"
                : "<td></td><td></td>");

        tbody.appendChild(tr);
    }
})();
