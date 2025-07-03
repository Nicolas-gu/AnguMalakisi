
console.log("Hello")

console.log(4 + 5);         // 9
console.log("4" + 5);       // 45

//

// let age = prompt('Entrez votre age');
// console.log('Vous aurez 50 ans dans ' + (50 - parseInt(age)) + 'ans');
// console.log('Vous aurez 50 ans dans ' + (50 - parseFloat(age)) + 'ans');
// console.log('Vous aurez 50 ans dans ' + (50 - +age) + 'ans');

// let taille = +prompt("Entrez votre taille en cm ")          // + = parseInt
// let poids = +prompt("Entrez votre poids en kg ")
//console.log("Vous mesurez " + parseInt(taille) + " cm")
// console.log("Vous mesurez " + (parseFloat(taille)/100) + " m")
// console.log("Vous pesez " + parseFloat(poids) + " kg")

// let bmi = (poids / (taille / 100) ** 2).toFixed(2);         // arrondi a 2 décimale

//console.log(bmi)

const inputH = document.getElementById("input_height")
const inputW = document.getElementById("input_weight")
const btnCompute = document.getElementById("btn_compute")
const divResult = document.getElementById("div_result")

btnCompute.addEventListener("click", () => {
    // le calcul se fera a chaque clique du bouton
    let bmi = inputW.valueAsNumber / (inputH.valueAsNumber / 100) ** 2
    // modifie le text de la div
    divResult.innerText = bmi.toFixed(2);
})
