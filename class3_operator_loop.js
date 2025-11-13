// var prompt = require('prompt-sync')()
// var name = prompt("Enter your name: ")
// if(name == "Jhon" || name == "Calvin" || name == "Paul"){
//     console.log("Welcome!",name)
// }
// else{
//     console.log("Sorry! you are not authorized")
// }

// var name = prompt("Enter your name: ")
// var age = Number(prompt("Enter your age: "))
// if(name == "Jafir"||"Khatem" && age<24){
//     console.log("Welcome!",name)
// }
// else{
//     console.log("Sorry! you are not authorized")
// }

// var num = Number(prompt("Enter your number: "))
// if(num<40){
//     console.log("Your grade is F")
// }
// else if(num>=40 && num<50){
//     console.log("Your grade is E")
// }
// else if(num>=50 && num<60){
//     console.log("Your grade is D")
// }
// else if(num>=60 && num<70){
//     console.log("Your grade is B")
// }
// else if(num>=70 && num<80){
//     console.log("Your grade is A")
// }
// else if(num>=80 && num<100){
//     console.log("Your grade is A+")
// }

// var prompt = require('prompt-sync')();
// for (var i = 1;i<100;i++){
//     console.log(i)}
// var sum = 0
// for (var i = 1;i<100;i++){
//     sum = sum + (i**2)
// }
// console.log(sum)

// Nested Loop
// for (var i = 1; i<=10;i++){
//     console.log("I am from i",i)
// for (var j=1; j<=5; j++){
//     console.log("I am from J block",j*i)
// }
// }
//2+4+6+.......+2000

// var number = Number(prompt("Enter first number of the series: "))
// var number2= Number(prompt("Enter second number of the series: "))
// var dif= Number(prompt("Enter the difference of each step: "))
// var sum = 0;
// for(;number<= number2;number= number + dif){
//     sum= sum + number
// }
// console.log("The sum of the series: ",sum)

// var sum = 0;
// for (var i = 1; i<=1000; i++){
//     if(i % 5 !== 0 && i % 7 !== 0){
//         sum = sum + i;
//     }
// }
// console.log("the sum of numbers between 1 and 1000 that are not divisible by 5 or 7: ",sum)
var a = 2
var r = 3
var n = 50
var ntherm = a*(r**(n-1))
console.log("50th term of the series is: ",ntherm)
var nsum = a*((r**n -1)/(r-1))
console.log("Sum of first 50th term is: ",nsum)