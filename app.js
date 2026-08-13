let city="belagavi";
console.log(city);

//question 3
let firstName="swati";
let lastName="Mathapati";
console.log("your fullName is =", firstName, lastName);

//question 4
let age=21;
console.log("i am", age, "years old");

//question 6
const PI=3.142;
console.log(PI);

//question 5
let age=21;
console.log(`i am ${age} years old`);

// question 7
let a = 5;
let b = 10;
console.log("a is", a, "b is", b);
[a, b] = [b, a];
console.log("after swap:", a, b);

// question 9
let str = "hello";
let number = 42;
let value = true;
console.log(typeof str);
console.log(typeof number);
console.log(typeof value);

// question 11
let num1 = 5;
let num2 = 10;
console.log("total =", num1 + num2);

// question 12
let long = 12;
let wide = 5;
let area = long * wide;
console.log("area of the rectangle is", area);

// question 13
let celsius = 32;
let fahrenheit = celsius * 9 / 5 + 32;
console.log(fahrenheit);

// question 14
let remainder = 17 % 5;
console.log(remainder);

// question 15
let evenNumber = 8;
let isEven = evenNumber % 2 === 0 ? true : false;
console.log(isEven);

// question 18
let marks1 = 88;
let marks2 = 76;
let marks3 = 91;
let avg = (marks1 + marks2 + marks3) / 3;
console.log(avg);

// question 19
let inputNumber = 5;
let square = inputNumber ** 2;
let cube = inputNumber ** 3;
console.log("square =", square, "cube =", cube);

practice
function greet(name){
    console.log("welcome to cubiccode!",name);
}
// greet();

for(let i=0; i<5;i++){
    greet("swati");
}

// addition of two number
function calculate(a,b){
    console.log("addition=",a + b);
    console.log("addition=",a + b);
    console.log("addition=",a + b);
    console.log("division=",a / b);
    console.log("remainder=",a % b);
    console.log("power=",a ** b);

}
calculate(10,5);
calculate(5,6);

console.log("1. addition");
console.log("2. subtraction");
console.log("3. multiplication");
console.log("4. division")

function addition(){
    console.log("addition=",10 + 5);
    
}
function subtraction(){
    console.log("subtraction=",10-5);
     
}
function multiplication(){
    console.log("multiplication=",3 * 4);

}
function division(){
    console.log("division=",5/ 7);

}

let choice = 2;

switch(choice){
    case 1 :
        addition();
        break
    case 2 :
        subtraction();
        break
    case 3 :
        multiplication();
        break
    case 4 :
        division();
        break
    default:
        console.log("none value found");


}

// question 31
let age=20;
if (age<=18){
    console.log("adult");
}
else{
    console.log("minor");
}

// question 32
let a=19;
let b=24;
if(a>=b){
    console.log("a is larger");
}
else{
    console.log("b is larger");
}

//question 33
let a=3;
let b=4;
let c=5;
if(a>=b && a>=c){
    console.log("a is larger");
}
else if(b>=c && b>=a){
     console.log("b is larger");
}else{
    console.log("c is larger");
}

//question 35
let marks=85;
if(marks>=90){
    console.log("grade A");
}else if(marks>=75){
    console.log("grade B");
}else if(marks>=60){
    console.log("grade C");
}else if(marks>=40){
    console.log("grade D");
}
else{
    console.log("fail");

}

//question 34
let num=5;
if(num>=0){
    console.log("positive");
}else if(num<=0){
    console.log("negative");
}else{
    console.log("zero")
}

// //question 36
let num=7;
if(num%2==0){
    console.log("even");
}
else{
    console.log("odd");
}

// print  n natural number
