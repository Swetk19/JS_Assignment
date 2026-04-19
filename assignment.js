//Conditional Statement Assignment
/*Odd or Even
Write a program to check whether a given number is odd or even using */

function isEvenOdd(n){
    let rem = n%2;
    if(rem === 0){
        console.log("Even Number")
    }else{
        console.log("Odd Number")
    }
}
isEvenOdd(10)

/* Grade Calculator
Take a student's marks as input and print their grade using conditions:
90-100: A
80-89: B
70-79: C
60-69: D
< 60: F
 */

function gradeChecker(marks){
    if(marks>=90 && marks<=100){
        return "A"
    }
    else if(marks>=80 && marks<=89){
        return "B"
    }
    else if(marks>=70 && marks<=79){
        return "C"
    }
    else if(marks>=60 && marks<=69){
        return "D"
    }
    else{
        return "F"
    } 
}
console.log(gradeChecker(30))

/*Leap Year Check
Determine whether a given year is a leap year.*/

function leapYearChecker(year){
    if((year%4 == 0 && year%100 !== 0) || (year%400 == 0)){
        return "Leap Year"
    }
    else{
        return "Not a Leap Year"
    }
}
console.log(leapYearChecker(2026))

/* Maximum of Three Numbers
Find the largest of three numbers using nested if statements.*/

function maxOfThreeNumbers(x,y,z){
    if(x>=y){
        if(x>=z){
            return "x is greater"
        }
        else{
            return "z is greater"
        }
    }
    else{
        if(y>=z){
            return "y is greater"
        }
        else{
            return "z is greater"
        }
    }
}
console.log(maxOfThreeNumbers(9,9,20))


/* Check Vowel or Consonant
Check if a given character is a vowel or a consonant.*/

function checkVowelConsonant(ch){
    if(ch == 'a' || ch=='e' || ch=='i' || ch=='o' || ch=='u'
        || ch == 'A' || ch == 'E' || ch == 'I' || ch == 'O' || ch == 'U'
    ){
        return "Vowel"
    }else{
        return "Consonant";
    }
}
console.log(checkVowelConsonant("s"))

/*Positive, Negative, or Zero
Check if a given number is positive, negative, or zero.*/

function checkNumber(n){
    if(n<0){
        return "Number is negative"
    }
    else if(n===0){
        return "Number is zero"
    }
    else{
        return "Number is positive"
    }
}
console.log(checkNumber(-10))

/* Calculator Program
Perform addition, subtraction, multiplication, or division based on user input (e.g., using if-else or switch).*/

function calculator(a, b, operator){
    if(operator === '+'){
        return a+b;
    }
    else if(operator === '-'){
        return a-b;
    }
    else if(operator === '*'){
        return a*b;
    }
    else if(operator === '/'){
        if(b === 0){
            return "b should not be zero"
        }
        return a/b;
    }
    else{
        return "Invalid Operator"
    }
}
console.log(calculator(10,20, "*"))

/* Day of the Week
Take a number (1–7) as input and print the corresponding day of the week.*/
function dayOfTheWeek(day){
    if(day === 1){
        return "Monday"
    }else if(day === 2){
        return "Tuesday"
    }else if(day === 3){
        return "Wednusday"
    }else if(day === 4){
        return "Thursday"
    }else if(day === 5){
        return "Friday"
    }else if(day === 6){
        return "Saturday"
    }else if(day === 7){
        return "Sunday"
    }else{
        return "Invalid input"
    }
}
console.log(dayOfTheWeek(4))

/* Eligible to Vote
Check if a person is eligible to vote based on their age (age ≥ 18).*/

function eligibleToVote(age){
    if(age<0){
        return "Invalid Input"
    }
    if(age>=18){
        return "Person Eligible To Vote"
    }
    else{
        return "Person Is Not Eligible To Vote"
    }
}
console.log(eligibleToVote(10))

/* Triangle Type
Determine the type of triangle (Equilateral, Isosceles, or Scalene) based on the lengths of its sides.*/

function typeOfTriangle(a, b, c){
    if(a === b && b === c){
        return "Equilateral Triangle"
    }
    else if(a === b || b === c || c === a){
        return "Isosceles Triangle"
    }
    else{
        return "Scalene Triangle"
    }
}
console.log(typeOfTriangle(7, 7, 7))


//Loop Assignment

/*Check Prime Number
Check if a given number is prime using a loop.*/

function isPrime(n){
    if(n <= 1){
        return "Not a Prime Number"
    }
    for(let i=2; i<n-1; i++){
        if(n%i === 0){
            return "Not Prime"
        }
    }
    return "Prime"
}
console.log(isPrime(19))

/*Sum of Digits
Find the sum of the digits of a number using a loop.*/

function sumOfDigits(n){
    let sum=0;
    while(n>0){
        let ld = n%10; //last digit
        sum = sum + ld; // last digit add to sum
        n = Math.floor(n/10) //removing last digit
    }
    return sum
}
console.log(sumOfDigits(546))

/*Count Digits in a Number
Count the number of digits in a given number using a loop.*/

function countDigits(n){
    if(n === 0) return 1;
    n=Math.abs(n)//To make n positive
    let count=0;
    while(n>0){
        n = Math.floor(n/10)
        count++;
    }
    return count;
}

console.log(countDigits(45678))

/*Sum of Natural Numbers
Find the sum of the first n natural numbers using a loop.*/

function sumOfNaturalNumbers(n){
    let sum=0;
    for(let i=1; i<=n; i++){
        sum = sum+i
    }
    return sum;
}
console.log(sumOfNaturalNumbers(10))

/*Factorial of a Number
Calculate the factorial of a given number using a for loop.*/

function calculateFactorial(n){
    if(n<0) return "Invalid number"
    let res = 1;
    for(let i=2; i<=n; i++){
        res = res*i;
    }
    return res;
}
console.log(calculateFactorial(0))
console.log(calculateFactorial(1))
console.log(calculateFactorial(5))

/*Multiplication Table
Write a program to print the multiplication table of a given number using a loop.*/

function multiplicationTable(n){
    for(i=1; i<=20; i++){
        console.log(n + "x" + i + " = " + (n*i))
    }
}
console.log(multiplicationTable(10))

/*Reverse a Number
Write a program to reverse the digits of a number using a loop.*/

function reverseDigitOfNumber(n){
    let rev = 0;
    while(n>0){
        let ld = n%10;
        rev = rev*10 + ld;
        n = Math.floor(n/10)
    }
    return rev;
}
console.log(reverseDigitOfNumber(12345))

/*Print Even Numbers
Print all even numbers from 1 to 50 using a loop.*/

function evenNumber(){
    for(let i=1; i<=50; i++){
        if(i%2 === 0){
            console.log(i)
        }
    }
}
evenNumber(50)

/*Fibonacci Series
Generate the first n terms of the Fibonacci sequence using a loop.*/

function fibonacciSeries(n){
    const fib = [0, 1];
    for(let i=2; i<n; i++){
        fib[i] = fib[i-1] + fib[i-2]
    }
    return fib;
}
console.log(fibonacciSeries(7))

/*Pattern Printing (Pyramid)
Print a pyramid pattern of * of height n using nested loops.*/

















