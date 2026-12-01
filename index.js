// ** Q1 **
// var userName = prompt("What is your name?");
// var userAge = prompt("How old are you?");
// var currentYear = 2026;
// var bYear = currentYear - userAge;

// console.log("Hello " + userName + "!" + " You are " + userAge + " years old and you were born around " + bYear);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q2 **
// var egp = Number(prompt("Enter the amount in EGP:"));
// var usdAmount = 47.22;
// var eurAmount = 54.35;
// var gbpAmount = 61.95;
// var usd = egp / usdAmount;
// var eur = egp / eurAmount;
// var gbp = egp / gbpAmount;

// console.log(egp + " EGP = " +"$"+ usd.toFixed(2) + " USD ," +"€"+ eur.toFixed(2) + " EUR ," +"£"+ gbp.toFixed(2) + " GBP ");
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q3 **
// var num = Number(prompt("Enter a number:"));

// if (num % 2 === 0) {
//   console.log(num + " is an even number");
// } else {
//   console.log(num + " is an odd number");
// }
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q4 **
// var hour = 20; 

// if (hour >= 0 && hour <= 11) {
//   console.log("Good morning!");
// } else if (hour >= 12 && hour <= 17) {
//   console.log("Good afternoon!");
// } else if (hour >= 18 && hour <= 23) {
//   console.log("Good evening!");
// } else {
//   console.log("Invalid hour. Please use a number from 0 to 23.");
// }
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q5 **
// var score1 = Number(prompt("Enter the first score:"));
// var score2 = Number(prompt("Enter the second score:"));
// var score3 = Number(prompt("Enter the third score:"));
// var average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     status = "Pass";
// }else{
//     status = "Fail";
// }

// console.log("Average: " + average.toFixed(2) + ", Status: " + status);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q6 **
// var num1 = Number(prompt("Enter the first number:"));
// var num2 = Number(prompt("Enter the second number:"));
// var operator = prompt("Enter an operator (+, -, *, /):");
// var result;

// switch (operator) {
//   case "+":
//     result = num1 + num2;
//     console.log(num1 +" + "+ num2 +" = "+ result);
//     break;
//   case "-":
//     result = num1 - num2;
//     console.log(num1 +" - "+ num2 +" = "+ result);
//     break;
//   case "*":
//     result = num1 * num2;
//     console.log(num1 +" * "+ num2 +" = "+ result);
//     break;
//   case "/":
//     result = num1 / num2 ;
//     console.log(num1 +" / "+ num2 +" = "+ result);
//     break;
//   default:
//     result = "Error (invalid operator)";
//     console.log(result);
// }
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q7 **
// var num = Number(prompt("Enter a number:"));

// for (var i = 1; i <= 10; i++) {
//   var res = i*num;
//   console.log(num +" x "+ i +" = "+ res  )
 
// }
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q8 **
// var output = "";
// for (var i = 1; i <= 10; i++) {
//   if(i%2==0){
//     output += i;
//   }
// }

// console.log(output); 
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q9 **
// var factorial = 1;
// for (var i = 5; i >= 1; i--) {
//   factorial *= i;
// }

// console.log(factorial);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q10 **
// var n = 1;
// while (n * n <= 50) {
//   n++;
// }

// console.log(n); 
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q11 **
// var num1 = Number(prompt("Enter the first number:"));
// var num2 = Number(prompt("Enter the second number:"));
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: "+" num1="+ num1 + " , " +" num2="+ num2);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++


// ** Q12 **
// var age = Number(prompt("Enter your age:"));
// var ticketState = prompt("Do you have a ticket? (yes/no)");
// var hasTicket = Boolean(ticketState === "yes");
// var accessGranted = false;
// if (age >= 18 || hasTicket) {
//   accessGranted = true;
// }

// console.log("AccessGranted: " + accessGranted);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q13 **
// var a = Number(prompt("Enter the first number:"));
// var b = Number(prompt("Enter the second number:"));
// var c = Number(prompt("Enter the third number:"));
// var largest = 0 ;
// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   } else {
//     largest = c;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   } else {
//     largest = c;
//   }
// }

// console.log("Largest number is: "+ largest);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++



// ** Q14 **
// var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));
// var regular, overTime;
// if (hours > 40) {
//   regular = 40 * rate;
//   overTime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }
// var total = regular + overTime;

// console.log("Regular:"+ " $" + regular +", "+ "Overtime:" + " $" + overTime+", "+ "Total:"+" $" + total);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++




// ** Q15 **
// var w = Number(prompt("Enter your weight (kg):"));
// var h = Number(prompt("Enter your height (m):"));
// var bmi = w / (h * h);
// var category;
// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log("BMI: "+ bmi.toFixed(2) +" - "+ category);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++




// ** Q16 **
// var amount = Number(prompt("Enter purchase amount:"));
// var tax = amount * 0.10;
// var discount = 0;
// if (amount > 100) {
//   discount = amount * 0.05;
// }
// var finalPrice = amount + tax - discount;

// console.log("Subtotal:" +" $" + amount +", "+ "Tax:"+ " $" + tax +", "+ "Discount:" + " $" + discount + ", " + "Final:" + " $" + finalPrice);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++




// ** Q17 **
// var operation = Number(prompt("Choose operation (1: Balance, 2: Withdraw, 3: Deposit):"));
// var currentBalance = Number(prompt("Enter your current balance:"));
// var amount;

// switch (operation) {
//   case 1:
//     console.log("Your balance is: " + "$" + currentBalance);
//     break;

//   case 2:
//     amount = Number(prompt("Enter amount to withdraw:"));
//     if (amount > 0 && amount <= currentBalance) {
//       currentBalance -= amount;
//       console.log("Withdrew " + "$" + amount + ". " + "New balance: " + "$" + currentBalance);
//     } else {
//       console.log("Invalid amount or insufficient funds.");
//     }
//     break;

//   case 3:
//     amount = Number(prompt("Enter amount to deposit:"));
//     if (amount > 0) {
//       currentBalance += amount;
//       console.log("Deposited " + "$" + amount + ". " + "New balance: " + "$" + currentBalance);
//     } else {
//       console.log("Invalid amount.");
//     }
//     break;

//   default:
//     console.log("Invalid operation.");
// }
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++




// ** Q18 **
// var output = "";
// for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     output += "FizzBuzz ";
//   } else if (i % 3 === 0) {
//     output += "Fizz ";
//   } else if (i % 5 === 0) {
//     output += "Buzz ";
//   } else {
//     output += i + " ";
//   }
// }

// console.log(output);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++




// ** Q19 **
// var rows = Number(prompt("Enter number of rows:"));
// for (var i = 1; i <= rows; i++) {
//   var star = "";

//   for (var s = 1; s <= i; s++) {
//     star += "*";
//   }

//   console.log(star);
// }
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++




// ** Q20 **
// var num = prompt("Enter a number:");
// var sum = 0;
// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);
//+++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++