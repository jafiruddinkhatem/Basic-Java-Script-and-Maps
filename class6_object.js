// var car = {
//     brand: "Tesla",
//     price: 100000,
//     country: "USA",
//     list:[2,3,4,5],
//     start: function(brand){
//         return brand
//     }
// }
// console.log(car.brand)
// car.brand ="BMW"
// console.log(car.brand)

// var calculate = {
//     add: function(a,b){
//         return a+b
//     },
//     subtract: function(a,b){
//         return a-b
//     },
//     multiply: function(a,b){
//         return a*b
//     },
//     divide: function(a,b){
//         return a/b
//     }

// }
// var prompt = require("prompt-sync")();
// var num1 = prompt("Enter first number: ")
// var num2 = prompt("Enter second number: ")

// function processUserInput(num1,num2){
//     var sum = calculate.add(num1,num2)
//     var sub= calculate.subtract(num1,num2)
//     var mul = calculate.multiply(num1,num2)
//     var div = calculate.divide(num1,num2)
//     console.log("Sum is: ",sum,"\n","Subtract is: ",sub,"\n","Muliply is: ",mul,"\n","Dividation is: ",div)
// }
// processUserInput(num1,num2)

/////////////////////////////////////////////////////

var weatherStations = [
  { stationId: "STN001", location: "City A", measurements: { temp_c: 25, humidity: 60 } },
  { stationId: "STN002", location: "City B", measurements: { temp_c: 18, humidity: 75 } },
  { stationId: "STN003", location: "City C", measurements: { temp_c: 30, humidity: 50 } }
];

function printStationSummaries(stations) {
  for (var i = 0; i < stations.length; i++) {
    var stn = stations[i];
    console.log("Station " + stn.stationId + " in " + stn.location +
                " has a temperature of " + stn.measurements.temp_c + "°C.");
  }
}

printStationSummaries(weatherStations)

///////////////////////////////////////////////
// var mapLayer = {
//   name: "City Parks",
//   featureType: "Polygon",
//   areas_sqkm: [1.5, 0.8, 2.3, 0.4],
//   totalArea: function() {
//     var sum = 0;
//     for (var i = 0; i < this.areas_sqkm.length; i++) {
//       sum =sum + this.areas_sqkm[i];
//     }
//     return sum;
//   }
// };

// console.log("Total park area:", mapLayer.totalArea(), "sq.km")

/////////////////////////////////////////////////////////////////////////////
var location = {
    name: "Mount Everest",
    elevation:8848
};
function printLocation(){
    console.log("Location "+ location.name + "\n"+"Elevation " + location.elevation +" meter")

}
printLocation()
location.country = "Nepal/China";
console.log("Country: " + location.country);
