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
const greeting=(x,y)=> console.log("hello world",x+y);
greeting(12,78);

// let numbers=[1,2,3,4,5];
// const arr=numbers.forEach();
// console.log(arr);

hello(hey);
function hello(element){
    console.log("hello");
}
function hey(element){
    console.log("hey");
}
//function double(n){return n*2}
const double=n=>n*2;
console.log(double(13));

//takes two numbers and return their sum
const add=(x,y)=>x+y;
console.log(add(16,32));

//takes no arguments and prints hello
const greet=()=>console .log("hello");
greet();
// returns undefined
const triple=n=>{n*3;};
console.log(triple(6));

//
const a=(b)=>console.log("name:",b);
a("name");


//
const status=(marks)=>{
    if(marks>40){
        console.log("pass");
    }else{
        console.log("fail");
    }
}
status(40);
status(35);
status(56);


//each number squared
const nums=[1,2,3,4,5];
const squares=nums.map(n=>n*n);
const cubes=nums.map(n=>n*n*n);
console.log(squares);
console.log(cubes);


// uppercase
const names=["sWaTi","sNeHa"];
console.log(names.map(n=>n.toUpperCase()));
console.log(names.map(n=>n.toLowerCase()));

//celcius to fahreinheit
const celsius=[10,20,30];
const fahreinheit=celsius.map(c=>c*9/5+32);
console.log(fahreinheit);

//using filter method
const nums=[1,2,3,4,5,6];
const evens=nums.filter(num=>num%2==0);
console.log(evens);

//
const nums=[1,2,3,4,5,6];
const evens=nums.filter(nums=>nums!=2);
console.log(evens);

let subjects={
    maths:89,
    DBMS:78,
    microcontroller:82,
    DSA:79,
    c:80
}

console.log(subjects);

//
let speedlimit=70;
const express_highway={
    aboveSpeedlimit:120,
    belowSpeedlimit:50,
    averageSpeedlimit:80
}
const results=Object.entries(express_highway).filter((above, below)=>speedlimit>60 ? above:below);
console.log(results);

const car_limits=[50,60,70,80,90];
const limit=car_limits.filter((car_limits)=> car_limits>50);
console.log(limit);

//print num from 1 to 100
for(let i=0; i<=100;i++){
    console.log(i);
}

//numbers 10 to 1
for(let i=10;i>=1;i--){
    console.log(i);
}

//print even numbers from 1 to 20
for(let i=1;i<=20;i++){
    if(i%2==0){
        console.log(i);
    }
}
//sum of all numbers from 1 to 100
for(let i=1;i<100;i++){
    sum=i+1;
    console.log(sum);
}

//multiplication table of 7 from 7*1 up to 7*10
for(let i=1;i<=10;i++){
    multiplication=7*i;
    console.log(multiplication);
}
//factorial of 5
const fact=5;
for(let i=0;i<=10;i++){
    fact=i*fact(i-1);
    console.log(fact);
}
