// console.log("Welcome to tutor joes")
// console.log(123)
// console.log(15.78)
// console.log(true)
// console.log([24,58,28,90])
// console.log({fname:'joes',age:25})
// console.table({fname:'joes',age:25})
// console.error("custom sample error")
// console.warn("custom sample error")
// console.clear()
// console.time("Timer")
// for(i=0;i<10;i++)
// {
//     console.log(i)
// } 
// console.timeEnd("Timer")
// var a=25;
// var b=35;
// console.log(a+b)

//1.Scope //var can run inside and outside of the curly braces
//but let and const can run only inside of the curly braces

// if(true)
// {
//     const msg="welcome to tutor joes"
//     console.log(msg)
//     let m="welcome to tutor joes"
//     console.log(m)
// }

//2.variable redeclaration  //var can allow redeclaration but 
//let and const does not allow redeclaration

// var a=34
// console.log(a)

// var a=78
// console.log(a)

//let a=45
//console.log(a)

// const a=65
// console.log(a)

//3.value assignment //var and let allow value assignment
//but const does not allow value assignment in object const
//can allow the value assignment

// var a=25
// console.log(a)
// a=45
// console.log(a)

// let a=25
// console.log(a)
// a=45
// console.log(a)

// const a=25
// console.log(a)
// a=45
// console.log(a)

//OBJECT
// const student={'name':"ram",'age':12};
// console.log(student)
// console.table(student)
// console.log(student.name)
// student.name="rahul"
// console.log(student)
// console.table(student)

//Data types in java script
// JS Dynamic Programming//
//there are two types of data types

//1.Primitive data types

/*
Number
string
boolean
Null
Undefinded
symbols*/

//2.Reference data types

/*
array
object literals
date*/

//PRIMITIVE

// var a=24.5;
// var fname="tutor joes";
// var ismarried=true;
// var phone=null;

// console.log(typeof a);

// //ES6 2015

// const s1=Symbol();
// console.log(s1);

// const s2=Symbol();
// console.log(s2);

// console.log(s1==s2)

// //REFERENCE

// var courses=['c','c++','python','java'];
// console.log(typeof courses)
// var student={
//     'name':'ram',
//     'age':14
// }
// console.log(typeof student)

// var d=new Date();
// console.log(d);
// console.log(typeof d);

//type conversion

// let a
// a= 25
// console.log(a,typeof a)

// Type coercion

// let a="25";
// let b=10;
// console.log(a+b);
// a=25;
// console.log(a+b);

//Arithmetic operator

// let a=100;
// let b=20;
// let c;
// c=a+b;
// c=a-b;
// c=a*b;
// c=a/b;
// c=a%b;
// c=++a;
// c=--b;

// console.log(c);

//Assignment operator

// let a=10;
// //a=a+5;
// a+=6;
// a-=6;
// a*=6;
// a/=5;
// a%=5
// console.log(a);

//comparision operator

// let a=10;
// let b="45";
// console.log(a===b);
// console.log(a!=b);

//Relational operator

// let a=10;
// let b=20;

// console.log("Greater :",a>b);
// console.log("Lesser: ",a<b);

// let a=5;
// let b=10;

// console.log("Greater than equal:",a>=b);
// console.log("Lesserthan equal: ",a<=b);

//logical operator

//&& Logical and
//|| Logical or
//! Logical not

// let mark=45;
// console.log(mark>=35 && mark<=100);

// let a=5;
// console.log(a==2 || a==5);

// a=false;
// console.log(!a);

//Strict equality or Identity operator

// let a=10;
// console.log(a);
// let b='10';
// console.log(a==b);
// console.log(a===b);

//Conditional or ternary operator

// const age=19;
// const result=age>=18?"Eligible":"Not eligible";
// console.log(result);

// const x ={
//     name:"Arun",
//     age:22
// }
// localStorage.setItem("user",JSON.stringify(x))
// console.log(
//    JSON.parse (localStorage.getItem("user"))
// )
// const y=JSON.parse (localStorage.getItem("user"))
// console.log(y.name)

//IF and ELSE IF statement
// let password = 12345
// let opt = 123

// let x = 5

// if(x==5){
//     console.log("its 5")
// }else if(x==6){
//     console.log("its 6")
// }else{
//     console.log("its")
// }

//ARRAY
// let x = [1,2,3,4,5]

// x.push(10)
// console.log(x);

// let x = [1,2,3,4,5,6,7]
// console.log(x)
// x.pop(10)
// console.log(x);

// let z = [1,2,3,4,5]
// z.unshift(10)
// console.log(z)

// let y = [1,2,3,4,5]
// y.shift[10]
// console.log(y)

// x.reverse()
// console.log(x)

// let array = [1,2,3,4,5,6,7,8,9]
// delete array[2]
// console.log(array)

//slice first value takes the index and second value takes the 
//length and length must be greater index
//console.log(x.slice(2,4)) 

//splice la first podura value index next podra
//value vandhu index la irudhu edukura length
//so output la index la irudhu length tha cut panum
//example([1,2,4,5,6,7,8,9]) so (1,4)na 1 la irukura  
//index la irudhu index four varaikum remove pannuum


// let y= [1,2,4,5,6,7,8,9]
// y.splice(1,4)
// console.log(y)

//SPLICE
//1 la iruka index value um 2 irukura index value um
//change pana next rendu value poddanum

// let x= [1,2,4,5,6,7,8,9]
// x.splice(1,2,'x','t')
// console.log(x)

//SPLICE

// let z= [1,2,4,5,6,7,8,9]
// z.splice(1,3,'b')
// console.log(z)

//JOIN converts array into string

// array=[1,2,3,4,5]
// let str = array.join()
// console.log(str)

//SPLIT converts string into array

// let str2 = "g,t,r,e,"
// let arr3 = str2.split( )
// console.log(arr3)

/*-----------FUNCTION-----------*/


//Declaration
//In declaration Function can be call initial and final

// function1(5,10)
// function function1(a,b){
//     console.log(a-b)
// }

//Expression
// In expression Function can call only in initial

// const dear = (a,b)=>{
//     console.log(a+b)
// }
// dear(10,20)

//Default Parameter

// const dear = (a,b=15)=>{
//     console.log(a+b)
// }
// dear(20)

//Spread operator

// const x =[1,2,3,4,5,6,7,8]
// const y=[...x,9,10]
// console.log(y)

// const x =[1,2,3,4,5,6,7,8]
// const y=[10,12,...x]
// console.log(y)

// const fname = "ajay"
// const age = 18
// console.log(`Hello ${fname} how are you he is ${age}`)

//Rest operator

// function sumExpenses(...expenses){
//     return expenses.reduce((a,b)=>{
//         return a + b;
//     })
//     console.log(expenses);
// }

// let result = sumExpenses(234,132,123,321,342,48)
// console.log(`your expenses is ${result}`);

//Destructuring,map,foreach,filter,for of for in
//Object

// const x ={
//     name:"mohit",
//     age:12,
//     place:"salem"
// }

// const {name,age,place}=x
// console.log(x)

//Array
// const x = [1,2,3,4,5,6]
// const[first,second,third,fourth,fivth]=x
// console.log(fivth)

// const x =[1,2,3,4,5,6,7]

// //MAP
// const y = x.map((i,index)=>{
//     return i*2
// })
//     console.log(y)

//FOR EACH
// const numbers =[1,2,3,4,5,6,7]

// numbers.forEach((number,index)=>{
//      console.log(number*2)
   
// })


// const numbers = [
//     {
//         name:"jeeva",
//         age: 14
//     },
//     {
//         name:"ganesan",
//         age: 20
//     }
// ];
// console.log(numbers[0].name)
// numbers.forEach((number,index)=>{
//     console.log(number)
// })
    

// const numbers = [
//     {
//         name : "ganesan",
//         age : 12,
//         skills : ["HTML ,CSS ,JS"]
//     },
//     {
//         name : "jeeva",
//         age : 14,
//         skills : "React",
//     },
// ]
// numbers[0].skills.map((i,index)=>console.log(i))

//FILTER

// const numbers = [1,2,3,4,5]
// console.log(numbers.filter((num) => num%2===0))

//REDUCE

// const numbers = [10,20,30,40,50]
// console.log(numbers.reduce((prev,curr)=>prev+curr,10));

//Looping Statement
//While loop
//syntax
/*
   while (condition){
   //code execute
}
*/
// let i=1;
// while(i<=10){
//     console.log(i)
//     i++;
// }
//Do while loop
/*
do{
     //code to be executed if the condition is true
    } while (condition);
*/
// let table=2;limit=5;i=1;
// do{
//     console.log(table +"X"+i+ "=" +(table*1));
//     i++;
//     while(i<=limit);
// }

//For loop
/*
for(initialize variable; condition; statement) {
    //code to be executed
}
*/

// for(let i=1; i<=10; i++)
// {
//     console.log(i)
// }

// let arr=[]
// for(let i=0;i<=100;i+=2)
// {
//     arr.push(i)
// }
// console.log(arr)
// console.log(arr[49])

//Nested for loop
// let nums=[];
// for(let i=0; i<3; i++)
// {
//     nums.push([]);
//     for(let j=0; j<3; j++)
//     {
//         nums[i].push(j);
//     }
// }
// console.log(nums);
// console.table(nums);

// for loop
// let names =["ram","rahul","revi","rajan","raja"]

// for(let i=0;i<names.length;i++)
// {
//     console.log(names[i]);
// }

// console.log("for of loop")
// for(let name of names){
//     console.log(name);
// }

// console.log("for in loop")
//     let user = {
//         name:"ganesan",
//         age:21,
//         city:"tenkasi",
//         contact:"9783920485",
//     };
    
//     let arr_keys=Object.keys(user);
//     console.table(arr_keys)

//     for(let prop in user)
//     {
//         console.log(prop +":"+user[prop])
//     }

//Arrow function

// const add=(a,b)=>{return a+b;};
// console.log(add(10,20));

//Arrow functions with map()

// let numbers=[1,2,3,4,5,6,7]
// console.log(numbers)
// let doublenumbers=numbers.map(number=>number*2)
// console.log(doublenumbers)

//Using arrow functions with filter()

// let words=["apple","orange","banana","grapes"]
// let filterwords=words.filter(word=>word.length>5)
// console.log(filterwords)

//Using arrow functions with reduce()

// let numbers=[1,2,3,4,5,6,7]
// let total=numbers.reduce((sum,number)=>sum+number,12)
// console.log(total)

// set Timeout function

// setTimeout(function() {
//   console.log("This runs after 2 seconds");
// }, 2000);


//Callback function
//Real life example 
//Imagine you order food 🍔 in a restaurant.
//You (the main function) give your phone number (callback function) to the waiter.
//When the food is ready, the waiter calls you back to inform you.

// function greet(name,callback) {
//   console.log("Hello, " + name); 
//     callback();
// }

// function sayBye() {
//   console.log("Goodbye!");
// }

// greet("Ganesan", sayBye);

//declaration

// function function1(a,b)
// {
//     console.log(a*b);    
// }
// function1(10,20)

// ishalwathere = false;
// function waitinqueue(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             if(ishalwathere){
//                 resolve('buy 1kg halwa');
//             }
//             else{
//                 reject('halwa finish');
//             }        
//         },1000);
//     });
// }
// function buyhalwa(){
//     waitinqueue().then((message)=>{
//         console.log(message);
//     })
//     .catch((error)=>{
//         console.log(error);
//     })
//     .finally(()=>{
//         console.log('go home');
//     })
// }
// buyhalwa()


// ishalwathere = false;

// function waitinqueue(){
//     return new Promise((resolve, reject) => {
//         setTimeout(()=>{
//             if
//                (ishalwathere){
//               resolve('buy 1/2 kg halwa')  
//             }
//             else{
//                 reject('halwa is not there')
//             }
//         },1000);
//     });
// }

// function buyhalwa(){
//     waitinqueue().then((message)=>{
//         console.log(message);
//     })
//     .catch((error)=>{
//         console.log(error);
//     })
//     .finally(()=>{
//         console.log('go to home');
//     })

// }

// async function buyhalwa(){
//     try{
//         let result = await waitinqueue();
//         console.log(result);
//     }
//     catch(error){
//         console.log('halwa over');
//     }
// }
// buyhalwa();
// console.log('halwa wala');

// let mohit= "b"
// if (mohit=="a" || mohit== "e" || mohit== "i" || mohit=="o" || mohit=="u") {
//     console.log("vowels")
// } else {
//   console.log("constant")  
// }

