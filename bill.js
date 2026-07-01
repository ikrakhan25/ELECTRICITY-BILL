let units = Number(prompt("Enter Electricity Units"));
let rate;
let bill;

if (units >= 0 && units <= 100) {
    rate = 10;
}
else if (units >= 101 && units <= 200) {
    rate = 15;
}
else if (units >= 201 && units <= 300) {
    rate = 20;
}
else if (units > 300) {
    rate = 25;
}
else {
    console.log("Invalid Units");
}

bill = units * rate;

console.log("Units: " + units);
console.log("Rate: " + rate);
console.log("Total Bill: " + bill);