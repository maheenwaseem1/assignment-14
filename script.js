// Q1: Power Function
function power(a, b) {
    return a ** b;
}
let baseNum = +prompt("Q1 Enter Base:");
let exponentNum = +prompt("Enter Power:");
document.write("<h3>Question 1</h3>");
document.write(baseNum + " ^ " + exponentNum + " = " + power(baseNum, exponentNum));
document.write("<hr>");
// Q2: Leap Year
function leapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return "Leap Year";
    } else {
        return "Not Leap Year";
    }
}
let inputYear = +prompt("Q2 Enter Year:");
document.write("<h3>Question 2</h3>");
document.write("Year " + inputYear + " : " + leapYear(inputYear));
document.write("<hr>");
// Q3: Area of Triangle
function calculateS(a, b, c) {
    return (a + b + c) / 2;
}
function area(a, b, c) {
    let s = calculateS(a, b, c);
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}
let sideA = +prompt("Q3 Enter Side A:");
let sideB = +prompt("Enter Side B:");
let sideC = +prompt("Enter Side C:");
document.write("<h3>Question 3</h3>");
document.write("Area of Triangle = " + area(sideA, sideB, sideC).toFixed(2));
document.write("<hr>");
// Q7: Count Two Consecutive Vowels
function isVowel(ch) {
    switch (ch.toLowerCase()) {
        case "a":
        case "e":
        case "i":
        case "o":
        case "u":
            return true;
        default:
            return false;
    }
}
function countPairs(str) {
    let count = 0;
       for (let i = 0; i < str.length - 1; i++) {
        if (isVowel(str[i]) && isVowel(str[i + 1])) {
            count++;
        }
    }
    return count;
}
let vowelSentence = prompt("Q7 Enter a sentence:");
document.write("<h3>Question 7</h3>");
document.write("Number of consecutive vowel pairs = " + countPairs(vowelSentence));
document.write("<hr>");
// Q8: Distance Converter
function meters(km) {
    return km * 1000;
}
function feet(km) {
    return km * 3280.84;
}
function inches(km) {
    return km * 39370.1;
}
function centimeters(km) {
    return km * 100000;
}
let distanceKm = +prompt("Q8 Enter distance in KM:");
document.write("<h3>Question 8</h3>");
document.write("Meters = " + meters(distanceKm) + "<br>");
document.write("Feet = " + feet(distanceKm).toFixed(2) + "<br>");
document.write("Inches = " + inches(distanceKm).toFixed(2) + "<br>");
document.write("Centimeters = " + centimeters(distanceKm));
document.write("<hr>");
// Q9: Overtime Pay
function overtimePay(hoursWorked) {
    if (hoursWorked > 40) {
        return (hoursWorked - 40) * 12;
    } else {
        return 0;
    }
}
let workingHours = +prompt("Q9 Enter Total Working Hours:");
document.write("<h3>Question 9</h3>");
if (workingHours > 40) {
    document.write("Overtime Pay = Rs. " + overtimePay(workingHours));
} else {
    document.write("No Overtime Pay");
}
document.write("<hr>");
// Q10: Currency Notes
function currencyNotes(amount) {
    let hundredNotes = Math.floor(amount / 100);
    amount = amount % 100;
    let fiftyNotes = Math.floor(amount / 50);
    amount = amount % 50;
    let tenNotes = Math.floor(amount / 10);
    document.write("<h3>Question 10</h3>");
    document.write("100 Notes = " + hundredNotes + "<br>");
    document.write("50 Notes = " + fiftyNotes + "<br>");
    document.write("10 Notes = " + tenNotes);
}
let withdrawAmount = +prompt("Q10 Enter Amount:");
currencyNotes(withdrawAmount);
