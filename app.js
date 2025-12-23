    const baseUrl = "https://latest.currency-api.pages.dev/v1/currencies";

    const dropdowns = document.querySelectorAll(".dropdown__list select");
    const amountText = document.getElementById("amount__text");
    const fromCurrency = document.getElementById("from__currency");
    const toCurrency = document.getElementById("to__currency");
    const fromCurr = document.querySelector(".from select");
    const toCurr = document.querySelector(".to select");
    const convertBtn = document.getElementById("btn");
    const swap = document.getElementById("swap");

    const result = document.getElementById("exchange__rate");

    // console.log("work");

    // adding currency option from currency code

    for (let select of dropdowns) {
    for (currentCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currentCode;
        newOption.value = currentCode;
        if (select.name === "from" && currentCode === "USD") {
        newOption.selected = "selected";
        } else if (select.name === "to" && currentCode === "PKR") {
        newOption.selected = "selected";
        }
        select.append(newOption);
    }

    select.addEventListener("change", (e) => {
        changeFlag(e.target);
    });
    }

    // btn click convert currency

    convertBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    let amountValue = amountText.value;

    if(amountValue <= 0 || amountValue === '') {
        amountText.value = 1;
        amountValue = 1;
    }

    const URL = `${baseUrl}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    console.log(data);

    let CurrencyData = data[fromCurr.value.toLowerCase()];

    let rate = CurrencyData[toCurr.value.toLowerCase()];

    let finalAmount = amountValue * rate;

    result.innerText = `${finalAmount}`;
    console.log(finalAmount);
    });

    function changeFlag(flag) {
    let currCode = flag.value;
    let countryCode = countryList[currCode];
    let source = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = flag.parentElement.querySelector("img");
    img.src = source;
    }
