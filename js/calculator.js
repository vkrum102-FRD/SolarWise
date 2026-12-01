// ========================================
// GET ELEMENTS
// ========================================

const applianceForm =
    document.getElementById("appliance-form");

const applianceInput =
    document.getElementById("appliance");

const powerInput =
    document.getElementById("power");

const quantityInput =
    document.getElementById("quantity");

const hoursInput =
    document.getElementById("hours");

const tariffInput =
    document.getElementById("tariff");


// ========================================
// SUMMARY ELEMENTS
// ========================================

const dailyEnergyDisplay =
    document.getElementById("daily-energy");

const monthlyEnergyDisplay =
    document.getElementById("monthly-energy");

const monthlyCostDisplay =
    document.getElementById("monthly-cost");


// ========================================
// APPLIANCE LIST ELEMENTS
// ========================================

const applianceList =
    document.getElementById("appliance-list");

const applianceCount =
    document.getElementById("appliance-count");

const emptyState =
    document.getElementById("empty-state");


// ========================================
// SOLAR ESTIMATOR ELEMENTS
// ========================================

const solarCapacityDisplay =
    document.getElementById("solar-capacity");

const batteryCapacityDisplay =
    document.getElementById("battery-capacity");

const inverterCapacityDisplay =
    document.getElementById("inverter-capacity");


// ========================================
// ENERGY BREAKDOWN ELEMENTS
// ========================================

const energyBreakdownList =
    document.getElementById("energy-breakdown-list");

const breakdownEmpty =
    document.getElementById("breakdown-empty");

const energyChartCanvas =
    document.getElementById("energy-chart");

let energyChart = null;


// ========================================
// BUTTONS
// ========================================

const clearAllButton =
    document.getElementById("clear-all-btn");

const printReportButton =
    document.getElementById("print-report");


// ========================================
// FORM ERROR ELEMENTS
// ========================================

const applianceError =
    document.getElementById("appliance-error");

const powerError =
    document.getElementById("power-error");

const quantityError =
    document.getElementById("quantity-error");

const hoursError =
    document.getElementById("hours-error");

const tariffError =
    document.getElementById("tariff-error");


// ========================================
// APPLIANCE DATA
// ========================================

let appliances = [];


// ========================================
// LOCAL STORAGE
// ========================================

function saveAppliances() {

    localStorage.setItem(
        "solarWiseAppliances",
        JSON.stringify(appliances)
    );
}


function loadAppliances() {

    const savedAppliances =
        localStorage.getItem(
            "solarWiseAppliances"
        );

    if (savedAppliances) {

        try {

            appliances =
                JSON.parse(savedAppliances);

        } catch (error) {

            appliances = [];

        }
    }
}


function saveTariff() {

    localStorage.setItem(
        "solarWiseTariff",
        tariffInput.value
    );
}


function loadTariff() {

    const savedTariff =
        localStorage.getItem(
            "solarWiseTariff"
        );

    if (savedTariff !== null) {

        tariffInput.value =
            savedTariff;
    }
}


// ========================================
// SHOW FORM ERROR
// ========================================

function showError(
    input,
    errorElement,
    message
) {

    errorElement.textContent =
        message;

    input
        .closest(".form-group")
        .classList.add("has-error");
}


// ========================================
// CLEAR FORM ERROR
// ========================================

function clearError(
    input,
    errorElement
) {

    errorElement.textContent = "";

    input
        .closest(".form-group")
        .classList.remove("has-error");
}


// ========================================
// VALIDATE APPLIANCE FORM
// ========================================

function validateForm() {

    let isValid = true;


    // Clear old errors

    clearError(
        applianceInput,
        applianceError
    );

    clearError(
        powerInput,
        powerError
    );

    clearError(
        quantityInput,
        quantityError
    );

    clearError(
        hoursInput,
        hoursError
    );


    // Appliance

    if (!applianceInput.value) {

        showError(
            applianceInput,
            applianceError,
            "Please select an appliance."
        );

        isValid = false;
    }


    // Power

    if (powerInput.value === "") {

        showError(
            powerInput,
            powerError,
            "Please enter the appliance power."
        );

        isValid = false;

    } else if (
        Number(powerInput.value) <= 0
    ) {

        showError(
            powerInput,
            powerError,
            "Power must be greater than 0 W."
        );

        isValid = false;
    }


    // Quantity

    if (quantityInput.value === "") {

        showError(
            quantityInput,
            quantityError,
            "Please enter the quantity."
        );

        isValid = false;

    } else if (
        Number(quantityInput.value) < 1
    ) {

        showError(
            quantityInput,
            quantityError,
            "Quantity must be at least 1."
        );

        isValid = false;
    }


    // Hours

    if (hoursInput.value === "") {

        showError(
            hoursInput,
            hoursError,
            "Please enter usage hours."
        );

        isValid = false;

    } else if (
        Number(hoursInput.value) <= 0
    ) {

        showError(
            hoursInput,
            hoursError,
            "Hours must be greater than 0."
        );

        isValid = false;

    } else if (
        Number(hoursInput.value) > 24
    ) {

        showError(
            hoursInput,
            hoursError,
            "Hours cannot be more than 24 per day."
        );

        isValid = false;
    }


    return isValid;
}


// ========================================
// ADD APPLIANCE
// ========================================

applianceForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        // Validate form

        if (!validateForm()) {
            return;
        }


        // Get values

        const appliance =
            applianceInput.value;

        const power =
            Number(powerInput.value);

        const quantity =
            Number(quantityInput.value);

        const hours =
            Number(hoursInput.value);


        // Calculate daily energy

        const dailyEnergy =
            (
                power *
                quantity *
                hours
            ) / 1000;


        // Create appliance object

        const applianceData = {

            id: Date.now(),

            name: appliance,

            power: power,

            quantity: quantity,

            hours: hours,

            dailyEnergy: dailyEnergy

        };


        // Add appliance

        appliances.push(
            applianceData
        );


        // Save appliance

        saveAppliances();


        // Update page

        displayAppliances();

        updateSummary();


        // Reset form

        applianceForm.reset();

        quantityInput.value = 1;

    }
);


// ========================================
// DISPLAY APPLIANCES
// ========================================

function displayAppliances() {

    applianceList.innerHTML = "";


    // Empty state

    if (appliances.length === 0) {

        emptyState.style.display =
            "block";

    } else {

        emptyState.style.display =
            "none";
    }


    // Display appliances

    appliances.forEach(
        function (item) {

            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>
                    ${item.name}
                </td>

                <td>
                    ${item.power} W
                </td>

                <td>
                    ${item.quantity}
                </td>

                <td>
                    ${item.hours} hrs
                </td>

                <td>
                    ${item.dailyEnergy.toFixed(2)} kWh
                </td>

                <td>

                    <button
                        class="delete-btn"
                        onclick="deleteAppliance(${item.id})"
                        type="button"
                        aria-label="Delete ${item.name}"
                    >

                        <i class="ph ph-trash"></i>

                    </button>

                </td>

            `;


            applianceList.appendChild(
                row
            );

        }
    );


    // Appliance count

    applianceCount.textContent =
        `${appliances.length} ${
            appliances.length === 1
                ? "appliance"
                : "appliances"
        }`;

}


// ========================================
// UPDATE SUMMARY
// ========================================

function updateSummary() {

    let totalDailyEnergy = 0;

    let totalPower = 0;


    // Calculate totals

    appliances.forEach(
        function (item) {

            totalDailyEnergy +=
                item.dailyEnergy;

            totalPower +=
                item.power *
                item.quantity;

        }
    );


    // Monthly energy

    const totalMonthlyEnergy =
        totalDailyEnergy * 30;


    // Electricity tariff

    const tariff =
        Number(tariffInput.value) || 0;


    // Monthly cost

    const monthlyCost =
        totalMonthlyEnergy *
        tariff;


    // ====================================
    // SOLAR CONSTANTS
    // ====================================

    const peakSunHours = 5;

    const systemEfficiency = 0.80;

    const designMargin = 1.20;

    const batteryDepthOfDischarge = 0.80;

    const inverterMargin = 1.25;


    // ====================================
    // SOLAR PANEL CAPACITY
    // ====================================

    const solarCapacity =
        (
            totalDailyEnergy /
            peakSunHours
        )
        / systemEfficiency
        * designMargin;


    // ====================================
    // BATTERY CAPACITY
    // ====================================

    const batteryCapacity =
        (
            totalDailyEnergy /
            batteryDepthOfDischarge
        )
        * designMargin;


    // ====================================
    // INVERTER CAPACITY
    // ====================================

    const inverterCapacity =
        (
            totalPower /
            1000
        )
        * inverterMargin;


    // ====================================
    // DISPLAY SUMMARY
    // ====================================

    dailyEnergyDisplay.textContent =
        `${totalDailyEnergy.toFixed(2)} kWh`;


    monthlyEnergyDisplay.textContent =
        `${totalMonthlyEnergy.toFixed(2)} kWh`;


    monthlyCostDisplay.textContent =
        `₦${monthlyCost.toLocaleString(
            "en-NG",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        )}`;


    // ====================================
    // DISPLAY SOLAR RESULTS
    // ====================================

    solarCapacityDisplay.textContent =
        `${solarCapacity.toFixed(2)} kW`;


    batteryCapacityDisplay.textContent =
        `${batteryCapacity.toFixed(2)} kWh`;


    inverterCapacityDisplay.textContent =
        `${inverterCapacity.toFixed(2)} kW`;


    // ====================================
    // UPDATE ENERGY BREAKDOWN
    // ====================================

    updateEnergyBreakdown();

}


// ========================================
// DELETE APPLIANCE
// ========================================

function deleteAppliance(id) {

    appliances =
        appliances.filter(
            function (item) {

                return item.id !== id;

            }
        );


    saveAppliances();

    displayAppliances();

    updateSummary();

}


// ========================================
// CLEAR ALL APPLIANCES
// ========================================

clearAllButton.addEventListener(
    "click",
    function () {

        if (appliances.length === 0) {
            return;
        }


        const confirmClear =
            confirm(
                "Are you sure you want to remove all appliances?"
            );


        if (!confirmClear) {
            return;
        }


        appliances = [];


        localStorage.removeItem(
            "solarWiseAppliances"
        );


        displayAppliances();

        updateSummary();

    }
);


// ========================================
// TARIFF VALIDATION
// ========================================

function validateTariff() {

    clearError(
        tariffInput,
        tariffError
    );


    if (tariffInput.value === "") {

        showError(
            tariffInput,
            tariffError,
            "Please enter your electricity tariff."
        );

        return false;
    }


    if (
        Number(tariffInput.value) < 0
    ) {

        showError(
            tariffInput,
            tariffError,
            "Tariff cannot be negative."
        );

        return false;
    }


    return true;

}


// ========================================
// TARIFF INPUT
// ========================================

tariffInput.addEventListener(
    "input",
    function () {

        validateTariff();

        saveTariff();

        updateSummary();

    }
);


// ========================================
// LIVE FORM VALIDATION
// ========================================


// Appliance

applianceInput.addEventListener(
    "change",
    function () {

        if (applianceInput.value) {

            clearError(
                applianceInput,
                applianceError
            );

        }

    }
);


// Power

powerInput.addEventListener(
    "input",
    function () {

        if (
            Number(powerInput.value) > 0
        ) {

            clearError(
                powerInput,
                powerError
            );

        }

    }
);


// Quantity

quantityInput.addEventListener(
    "input",
    function () {

        if (
            Number(quantityInput.value) >= 1
        ) {

            clearError(
                quantityInput,
                quantityError
            );

        }

    }
);


// Hours

hoursInput.addEventListener(
    "input",
    function () {

        const hours =
            Number(hoursInput.value);


        if (
            hours > 0 &&
            hours <= 24
        ) {

            clearError(
                hoursInput,
                hoursError
            );

        }

    }
);


// ========================================
// ENERGY BREAKDOWN
// ========================================

function updateEnergyBreakdown() {

    energyBreakdownList.innerHTML = "";


    // ====================================
    // NO DATA
    // ====================================

    if (appliances.length === 0) {

        breakdownEmpty.style.display =
            "block";


        // Remove old chart

        if (energyChart) {

            energyChart.destroy();

            energyChart = null;

        }


        return;
    }


    breakdownEmpty.style.display =
        "none";


    // ====================================
    // CALCULATE TOTAL ENERGY
    // ====================================

    let totalEnergy = 0;


    appliances.forEach(
        function (item) {

            totalEnergy +=
                item.dailyEnergy;

        }
    );


    // ====================================
    // SORT APPLIANCES
    // ====================================

    const sortedAppliances =
        [...appliances].sort(
            function (a, b) {

                return (
                    b.dailyEnergy -
                    a.dailyEnergy
                );

            }
        );


    // ====================================
    // CREATE BREAKDOWN LIST
    // ====================================

    sortedAppliances.forEach(
        function (item) {

            const percentage =
                totalEnergy > 0
                    ? (
                        item.dailyEnergy /
                        totalEnergy
                    ) * 100
                    : 0;


            const breakdownItem =
                document.createElement("div");


            breakdownItem.className =
                "breakdown-item";


            breakdownItem.innerHTML = `

                <div class="breakdown-header">

                    <span class="breakdown-name">
                        ${item.name}
                    </span>

                    <span class="breakdown-value">
                        ${item.dailyEnergy.toFixed(2)}
                        kWh
                        (${percentage.toFixed(1)}%)
                    </span>

                </div>


                <div class="breakdown-bar">

                    <div
                        class="breakdown-bar-fill"
                        style="width: ${percentage}%"
                    ></div>

                </div>

            `;


            energyBreakdownList.appendChild(
                breakdownItem
            );

        }
    );


    // ====================================
    // PREPARE CHART DATA
    // ====================================

    const labels =
        sortedAppliances.map(
            function (item) {

                return item.name;

            }
        );


    const energyValues =
        sortedAppliances.map(
            function (item) {

                return item.dailyEnergy;

            }
        );


    // ====================================
    // REMOVE PREVIOUS CHART
    // ====================================

    if (energyChart) {

        energyChart.destroy();

    }


    // ====================================
    // CREATE DOUGHNUT CHART
    // ====================================

    if (
        energyChartCanvas &&
        typeof Chart !== "undefined"
    ) {

        energyChart =
            new Chart(
                energyChartCanvas,
                {

                    type: "doughnut",

                    data: {

                        labels: labels,

                        datasets: [
                            {
                                data: energyValues,

                                borderWidth: 2
                            }
                        ]

                    },


                    options: {

                        responsive: true,

                        maintainAspectRatio: false,


                        plugins: {

                            legend: {

                                position: "bottom"

                            },


                            tooltip: {

                                callbacks: {

                                    label:
                                        function (context) {

                                            const value =
                                                context.raw;


                                            const percentage =
                                                totalEnergy > 0
                                                    ? (
                                                        value /
                                                        totalEnergy
                                                    ) * 100
                                                    : 0;


                                            return `${value.toFixed(2)} kWh (${percentage.toFixed(1)}%)`;

                                        }

                                }

                            }

                        }

                    }

                }
            );

    }

}


// ========================================
// PRINT / DOWNLOAD REPORT
// ========================================

printReportButton.addEventListener(
    "click",
    function () {

        window.print();

    }
);


// ========================================
// LOAD SAVED DATA
// ========================================

loadAppliances();

loadTariff();


// ========================================
// INITIAL DISPLAY
// ========================================

displayAppliances();

updateSummary();