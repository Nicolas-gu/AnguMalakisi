
const inputCelcius = document.getElementById("input_celcius")
const inputFahrenheit = document.getElementById("input_fahrenheit")
const btnResult = document.getElementById("btn_result")
const celciusResult = document.getElementById("result_celcius")
const fahrenheitResult = document.getElementById("result_fahrenheit")

btnResult.addEventListener("click", () => {
    let fahrenheitC = (inputFahrenheit.valueAsNumber - 32)/1.8
    let celciusF = (inputCelcius.valueAsNumber * 1.8) + 32
    celciusResult.innerText = fahrenheitC
    fahrenheitResult.innerText = celciusF
})