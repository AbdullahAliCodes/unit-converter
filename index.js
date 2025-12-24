/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

const meterFeetConv = 3.281
const literGallonConv = 0.264
const kiloPoundConv = 2.204

const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")

const convertBtn = document.getElementById("convert-btn")
const inputEl = document.getElementById("input-el")


convertBtn.addEventListener("click", function() {
    let value = Number(inputEl.value)
    convertLength(value)
    convertVolume(value)
    convertMass(value)
})

function convertLength(value) {
    let feet = (value*meterFeetConv).toFixed(3)
    let meters = (value/meterFeetConv).toFixed(3)
    lengthEl.textContent = `${value} m = ${feet} ft | ${value} ft = ${meters} m`
}

function convertVolume(value) {
    let gallons = (value*literGallonConv).toFixed(3)
    let liter = (value/literGallonConv).toFixed(3)
    volumeEl.textContent = `${value} ℓ = ${gallons} gal | ${value} gal = ${liter} ℓ`
}

function convertMass(value) {
    let pounds = (value*kiloPoundConv).toFixed(3)
    let kilos = (value/kiloPoundConv).toFixed(3)
    massEl.textContent = `${value} kgs = ${pounds} lbs | ${value} lbs = ${kilos} kgs`
}