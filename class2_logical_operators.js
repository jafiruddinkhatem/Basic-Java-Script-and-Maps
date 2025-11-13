var prompt = require('prompt-sync')()

// var num1 = prompt('enter first number: ')
// var num2 = prompt('enter second number: ')
// var sum = Number(num1)+Number(num2)
// var sub = Number(num1)-Number(num2)
// var mul = Number(num1)*Number(num2)
// var div = Number(num1)/Number(num2)

// console.log("The sum of two number is:",sum)
// console.log("The subtraction of two number is:",sub)
// console.log("The multiplication of two number is:",mul)
// console.log("The dividation of two number is:",div)

// var num1 = prompt('enter a number: ')
// var reminder = num1 % 2
// console.log("The result of divide of two number is: ",reminder)

// Increment Operator
// num1++
// var a = num1
// console.log(a)
// console.log(num1)

var prompt = require('prompt-sync')()
var password = prompt("Enter a password: ")
var pass1 = "Khatem"
var pass2 = "Jafir"
if(password ==pass1){
    console.log("Welcome "+password)
}
else if (password ==pass2){
    console.log("Welcome "+ password)
}
else{
    console.log("Sorry! We don’t find you in the system.")
}
// var password = prompt("Enter a password: ")
// // var pass1 = "Khatem"
// // var pass2 = "Jafir"
// if(password =="Khatem"){
//     console.log("Welcome "+password)
// }
// else if (password =="Jafir"){
//     console.log("Welcome "+ password)
// }
// else{
//     console.log("Sorry! We don’t find you in the system.")
// }

// var year= prompt("Enter a year: ")
// if(year%4 == 0){
//     console.log(year + " is leap year")
// }
// else{
//     console.log(year +" is not leap year")
// }
// var product1= Number(prompt("Enter product1: "))
// var product2= Number(prompt("Enter product2: "))
// var product3= Number(prompt("Enter product3: "))
// var totalcost = product1 + product2 + product3
// if(totalcost>1000){
//     console.log("FinalCost",(totalcost-(totalcost*0.05)))
// }
// else if(totalcost>500){
//     console.log("FinalCost",(totalcost-(totalcost*0.025)))
// }
// else{
//     console.log("FinalCost")
// }

var math= Number(prompt("Enter math score: "))
var science= Number(prompt("Enter science score: "))
var english= Number(prompt("Enter english score: "))
var avr = (math + science + english)/3
console.log("final average score",avr)

if(avr>=80){
    console.log("Grade is A+")
}
else if(avr>=60){
    console.log("Grade is A")
}
else if(avr>=50){
    console.log("Grade is B")
}
else if(avr>=40){
    console.log("Grade is C")
}
else{
    console.log("Garde is F")
}