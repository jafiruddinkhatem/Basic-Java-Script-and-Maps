// var prompt = require("prompt-sync")()
// var num1 = Number(prompt("Enter first number: "))
// var num2 = Number(prompt("Enter second number: "))

// function add(num1, num2){
//     var a = num1
//     var b = num2
//     var c = a+b
//     return c
// }
// var addition = add(num1,num2)
// var add2 = add(7,8)
// console.log(" The addition of two number is: ",add2)
// console.log(" The addition of two number by users: ",addition)

////////////////////////////////////////////////////////////////
// function div(a,b){
//     return a/b
// }
// function mod(a,b){
//     return a%b
// }
// function exp(a,b){
//     return a**b
// }
// function calculate(num1,num2){
//     var divVal = div(num1,num2)
//     var modVal = mod(num1,num2)
//     var expVal = exp(num1,num2)
//     console.log("The division value is: ",divVal)
//     console.log("The modulus value is: ",modVal)
//     console.log("The exponentiation value is: ",expVal)
// }
// calculate(10,3)
////////////////////////////////////
function calculate(a){
    var Z= 3*a**2-4*a+9
    return Z
}
console.log(calculate(2))
//////////////////////////////

// var prompt = require("prompt-sync")()
// function searchWeather(name="Chattogram"){
//     console.log("You are searching weather for: ",name)
// }
// searchWeather("Dhaka")
// searchWeather()

// /////////////////////////////////
// var celcius = [12,10,20,30,40]
// function fahrenheit(c){
//     var f = c*1.8+32
//     return f
// }
// var farScale = celcius.map(fahrenheit)
// console.log(farScale)