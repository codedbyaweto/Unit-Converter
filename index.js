const input = document.getElementById("input-el");
const convertBtn = document.getElementById("convert-btn");
const resetBtn = document.getElementById("reset-btn");
const convertText1 = document.getElementById("convert-text-1");
const convertText2 = document.getElementById("convert-text-2");
const convertText3 = document.getElementById("convert-text-3");


convertBtn.addEventListener("click", function() {
    const raw = input.value.trim();
    const value = parseFloat(raw);

if (raw === "" || isNaN(value)) {
    convertText1.textContent = "Please input a number";
    convertText2.textContent = "lease input a number";
    convertText3.textContent = "lease input a number";
} else {
    convertText1.textContent = `${value} meters = ${(value * 3.2808).toFixed(3)} feet | ${value} feet = ${(value / 3.2808).toFixed(3)} meters`;
    convertText2.textContent = `${value} liters = ${(value * 0.264172).toFixed(3)} gallons | ${value} gallons = ${(value / 0.264172).toFixed(3)} liters`;
    convertText3.textContent = `${value} kilos = ${(value * 2.20462).toFixed(3)} pounds | ${value} pounds = ${(value / 2.20462).toFixed(3)} kilos`;
}
});

resetBtn.addEventListener("click", function() {
    input.value = "";
    convertText1.textContent = "";
    convertText2.textContent = "";
    convertText3.textContent = "";
    window.location.reload();
});

