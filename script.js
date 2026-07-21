const input = document.getElementById("numberInput");
const conversion = document.getElementById("conversionType");
const button = document.getElementById("convertBtn");
const result = document.getElementById("result");

button.addEventListener("click", () => {


    const value = Number(input.value);

    if (isNaN(value) || input.value === "") {
    result.textContent = "Please enter a valid number.";
    return;
}

if (conversion.value === "kmToMi") {

    const miles = value * 0.621371;

result.textContent =
`${value} kilometers = ${miles.toFixed(2)} miles`;


}
else {

    const kilometers = value * 1.60934;

    result.textContent =
    `${value} miles = ${kilometers.toFixed(2)} kilometers`;

}

});