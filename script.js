// Question 1: Personalized Greeting

// var name = prompt("Enter your name:");
// var age = Number(prompt("Enter your age:"));

// var birthYear = 2026 - age;

// console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);


// Question 2: Currency Converter
// var egp = Number(prompt("Enter amount in EGP:"));

// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp / 61.95;

// console.log(egp + " EGP = $" + usd + " USD, €" + eur + " EUR, £" + gbp + " GBP");


//  Question 3: Even or Odd Checker
// var Number = Number(prompt("Enter your Number"));
// if (Number %2 == 0) {
//       console.log(Number+"is an even number");
// }
// else {
//       console.log(Number+ "is an odd number");
// }


//  Question 4: Time of Day Greeting

// var hour = 14;

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// }
// else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// }
// else if (hour >= 18 && hour <= 23) {
//     console.log("Good evening!");
// }


//  Question 5: Average Score Calculator

// var score1 = Number(prompt("Enter first subject score:"));
// var score2 = Number(prompt("Enter second subject score:"));
// var score3 = Number(prompt("Enter third subject score:"));

// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log("Average: " + average + ", Status: Pass");
// }
// else {
//     console.log("Average: " + average + ", Status: Fail");
// }


// Question 6: Simple Calculator

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));
// var operator = prompt("Enter operator (+, -, *, /):");

// switch (operator) {

//     case "+":
//         console.log(num1 + " + " + num2 + " = " + (num1 + num2));
//         break;

//     case "-":
//         console.log(num1 + " - " + num2 + " = " + (num1 - num2));
//         break;

//     case "*":
//         console.log(num1 + " * " + num2 + " = " + (num1 * num2));
//         break;

//     case "/":
//         console.log(num1 + " / " + num2 + " = " + (num1 / num2));
//         break;

//     default:
//         console.log("Invalid operator");
// }


// Question 7: Multiplication Table

// var num = Number(prompt("Enter a number:"));

// for (var i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + (num * i));
// }


// Question 8: Even Numbers Printer

// for (var i = 2; i <= 10; i += 2) {
//     console.log(i);
// }


// Question 9: Factorial Calculator

// var result = 1;

// for (var i = 5; i >= 1; i--) {
//     result = result * i;
// }

// console.log(result);


// Question 10: Smallest Integer Finder

// var n = 1;

// while (n * n <= 50) {
//     n++;
// }

// console.log(n);


// Question 11: Value Swapper

// var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);


// Question 12: Movie Access Checker

// var age = Number(prompt("Enter your age:"));
// var hasTicket = prompt("Do you have a ticket? (yes/no)");

// if (age >= 18 || hasTicket == "yes") {
//     console.log("Access granted: true");
// }
// else {
//     console.log("Access granted: false");
// }



// Question 13: Largest Number Finder

// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));

// var largest;

// if (a > b) {
//     if (a > c) {
//         largest = a;
//     }
//     else {
//         largest = c;
//     }
// }
// else {
//     if (b > c) {
//         largest = b;
//     }
//     else {
//         largest = c;
//     }
// }

// console.log("Largest number is: " + largest);


// Question 14: Salary Calculator

// var hours = Number(prompt("Enter working hours:"));
// var rate = Number(prompt("Enter hourly rate:"));

// var regular;
// var overtime;
// var total;

// if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
// }
// else {
//     regular = hours * rate;
//     overtime = 0;
// }

// total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);


// Question 15: BMI Calculator

// var weight = Number(prompt("Enter weight in kg:"));
// var height = Number(prompt("Enter height in meters:"));

// var bmi = weight / (height * height);

// if (bmi < 18.5) {
//     console.log("BMI: " + bmi + " - Underweight");
// }
// else if (bmi < 25) {
//     console.log("BMI: " + bmi + " - Normal weight");
// }
// else if (bmi < 30) {
//     console.log("BMI: " + bmi + " - Overweight");
// }
// else {
//     console.log("BMI: " + bmi + " - Obese");
// }


// Question 16: Shopping Cart Total

// var amount = Number(prompt("Enter purchase amount:"));

// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//     discount = amount * 0.05;
// }

// var finalPrice = amount + tax - discount;

// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + finalPrice);


// Question 17: ATM Simulator

// var operation = Number(prompt("Choose operation: 1-Balance, 2-Withdraw, 3-Deposit"));

// var currentBalance = 500;

// var amount;

// switch (operation) {

//     case 1:
//         console.log("Your balance is: $" + currentBalance);
//         break;

//     case 2:
//         amount = Number(prompt("Enter amount to withdraw:"));

//         if (amount <= currentBalance) {
//             currentBalance = currentBalance - amount;
//             console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//         }
//         else {
//             console.log("Insufficient balance");
//         }
//         break;

//     case 3:
//         amount = Number(prompt("Enter amount to deposit:"));

//         currentBalance = currentBalance + amount;

//         console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//         break;

//     default:
//         console.log("Invalid operation");
// }


// Question 18: FizzBuzz

// for (var i = 1; i <= 100; i++) {

//     if (i % 3 == 0 && i % 5 == 0) {
//         console.log("FizzBuzz");
//     }
//     else if (i % 3 == 0) {
//         console.log("Fizz");
//     }
//     else if (i % 5 == 0) {
//         console.log("Buzz");
//     }
//     else {
//         console.log(i);
//     }
// }


// Question 19: Star Pattern Printer

// var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {

//     var stars = "";

//     for (var j = 1; j <= i; j++) {
//         stars = stars + "*";
//     }

//     console.log(stars);
// }


// Question 20: Sum of Digits

// var num = prompt("Enter a number:");

// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//     sum = sum + Number(num[i]);
// }

// console.log("Sum of digits: " + sum);