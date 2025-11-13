// // Padma, Meghna , Jamuna
// var ar1 = ["Padma","Meghna","Jamuna"]
// console.log(ar1)
// var ar = []
// ar[0] = "Padma"
// ar[1]= "Meghna"
// ar[10]= "Titas"
// console.log(ar)
// var riverList = ["Padma","Meghna","Jamuna"]
// var numList = [2,3,7,6,4,2,3,5]
// console.log(numList)
// console.log(numList.sort())
// var sortedarray = riverList.sort()
// console.log(riverList)
// console.log("Sorted array is: ",sortedarray)

// var input = require('prompt-sync')();
// var num = [7]
// for(var i=0; i<4;i++){
//     var userinput = Number(input('Enter a number: '))
//     if(userinput == num){
//         console.log("Congrats! it's matched in your",i+1,"th attempt")
//     }
//     else{
//         console.log("Try again ")
//     }
// }

// var twoDAr = [[1,2],
//               [5,3],
//               [7,4]]
// for (var i = 0;i< twoDAr.length;i++){
//     for(var j = 0;j<2;j++){
//         console.log(twoDAr[i][j])
//     }
// }              

// var matrix = [
//   [3, 4, 5],
//   [6, 7, 8],
//   [9, 10, 11]
// ];

// console.log("Original Matrix:",matrix);


// for (var i = 0; i < matrix.length; i++) {
//   for (var j = 0; j < 3; j++) {
//     if (matrix[i][j] % 2 !== 0) {
//       matrix[i][j] = 0;
//     }
//   }
// }

// console.log("Updated Matrix :",matrix)
////////////////////////////////////////////////////
// var input = require('prompt-sync')();
// var categ = []
// for(var i=0;i<5;i++){
//   var num = Number(input("Enter a Number: "));
//   if(num<10){
//     categ.push("Low")
//   }
//   else if(num>= 10 && num<=50){
//     categ.push("Medium")
//   }
//   else{
//     categ.push("High")
//   }
// }
// console.log("Categorized List: ",categ)
/////////////////////////////////////////////

// var input = require('prompt-sync')();
// var categ = []
// for(var i=0;i<5;i++){
//   var num = Number(input("Enter a Number: "));
//   if(num>=0){
//     categ.push("Positive")
//   }
//   else{
//     categ.push("Negative")
//   }
// }
// console.log("Categorized List: ",categ)
//////////////////////////////////////////////
var matrix = [
  [4, 7, 10],
  [11, 13, 17],
  [6, 9, 8]
];
var primes = [];
for (var i = 0; i < matrix.length; i++) {
  for (var j = 0; j < 3; j++) {
    var num = matrix[i][j];
    var count = 0;
    for (var k = 1; k <= num; k++) {
      if (num % k == 0) {
        count++;
      }
    }
    if (count == 2) {
      primes.push(num);
    }
  }
}
console.log("Prime Numbers in 1D List:", primes)
