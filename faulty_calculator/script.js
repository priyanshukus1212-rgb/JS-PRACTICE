let random = Math.random()

var num1 = prompt("Enter your first number: ")
var opr = prompt("Enter operation")
var num2 = prompt("Enter your second number: ")

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "*",
}

if (random > 0.1) {
    // Perform correct operation
    alert(`The result is ${eval(`${num1} ${opr} ${num2}`)}`)
}
else{
    // Perform wrong operation
    c = obj[c]
    alert(`The result is ${eval(`${num1} ${opr} ${num2}`)}`)
}
