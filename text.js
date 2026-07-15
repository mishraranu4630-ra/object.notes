//let const var 

//  let new tarika variable declare krne ka 
// const constant dene tarika 
// var old method hi 

// const name = 'ankit singh'
// name = "ranu" nhi ho skta 
// console.log(name);

let = 50 ; 
// a = "ranu"
// console.log(a);
// var is old method  don't use in your code 


// data types ke bare mai baat krte hai 


// Primitives types
// string  ""
//  number  557
//symbol &*$%$#%#$
//boolean  - true /false

//null 
//undefind 
// non -Primitives types 
// object hota hai iske andar 


// undefined example 
let b  ;
// console.log(b);


// Question 
let y = 50 ;
let x = 20 ;
// z = 30 ;is not good pratice 
// console.log(z);



// varibale 
let afd = 50 ;
var as = 50 ;
const aa = "adi"
aaa = "jfklaslfk"

// console.table([afd , as , aa , aaa]); sabko ek sath print krne ke liye 


//confuse krne wale question

let name = 'adi'
// console.log(name);

let first = name ; 
first = "ankit"
// console.log(first);

// Shallow copy
// deep copy 


// javascript Operator 
// console.log(5+5);
// console.log(5*5);
// console.log(5**5);
// console.log(2%5);
// console.log(10-2);

// // question 
// let renu = 5 ;
// let n = -renu
// console.log(n);
// output = -5

// typeof ye data type pata krne ke liye kam ata hai 

let xx = "ankit singh"
// console.log(typeof xx); datatypes 
// console.log(xx); value 


let yy = 52 ;
// console.log(yy);
// jab mai isak data type check 
// console.log(typeof yy);



// let nnn ;
// console.log(typeof nn);

// let nnn = undefined ;
// console.log(typeof nnn);
// // log

// case study 

// console.log("1" + "1" +"1");
// console.log("1" + '1' + 2);
// console.log(1+1 + "2");
// console.log(1 + "2" + "2");


//scope ke bare mai 


let adi = "ankit"
// console.log(adi);
// let adi = "adi"
{
    let adi = "adi"
    // console.log(adi);
    
}




// global scope and block scope 


// Question 
//  console.log(5==5);
// output - true 
// console.log("5"===5);
// note - data type alag ho skte hai 
// note - value same ho skti hai 

// == for value checking 
// === for value and data type checking 


// if else statement 

// if(5==5){
// console.log('sab sahi hai ');
// ye jab print hoga jab value true hogi 
// }
 
 
// if (5==5) {
//     console.log('5 equal hai ');
    
// } else {
//     console.log('value is not same');
//     // ye jab hogi jab value true nhi hogi 
// }
 
// let x = dhiraj   
function hello(){
    console.log(x);
    
}

// new

 //  global scope same name variable nhi use kr skte hai 
//  error ayega 
//  SyntaxError: Identifier 'x' has already been declared
//  let x = 61+ 4 + "Volvo";
//  console.log(x);
// let x = 'ankit' ye galat hai
// block scope
{
    let x = 100;
    // console.log(x);
    
}

// question
let xm ; 
xm = 'ankit'
// console.log(xm);


// array 
// store multiple value in single variable

const myArr = ['ankit' , 'dhiraj' , 'renu' , 'adi', 252 , true , false ]


//  console.log(myArr);
// indxing base priting
// console.log(myArr[3]);
// console.log(myArr[2]);

// dhiraj question 
const arr = ['dhiraj' , ['adi' , 'renu'] , 'ankit']

//  console.log(arr);
// console.log(arr[1]);
// console.log(arr[1][1]);

 const my = ['ankit' ,['renu' ] , ['adi' , 'dhiraj']]


 console.log(my.flat(2));
 
 console.log(my);
// spread operator 
// ...



// class day 2


// const myArr = [1 , 4 , ['dev' , 'lavish']  , ['dhiraj', 'adi']]
// const myArr = [1 , 4 , 'dev' , 'lavish'  , 'dhiraj', 'adi']

// console.log(myArr[2][0]);
// console.log(myArr[3][1]);

const arr = myArr.flat(Infinity)
// console.log(arr);


// splice and slice ke bare mai hota kya hai ye sab 

// slice 
const ar = ['hello' , 'world' , 'new' , 'jio' , 'heart']

const arrr = ar.slice(1 ,3)
// console.log(arrr);
console.log(ar)

//splice
const arrrr = ar.splice(0,4)
// console.log(ar.splice(0,3));
console.log(ar);


// slice mai change nhi hota original array
// splice mai ho jata hai 



// new topic




// // //  JavaScript Objects
// // // Objects are variables that can store both values and functions
// // // Objects are one of the most important concepts in JavaScript
// // // If you understand objects, you understand JavaScript
// //                   // 0       1      2     3       4
// // // const arr = ["dhiraj" , "dev" , 585 , true , false , ]
// // // console.log(arr[1]);

// // // example 
// // // class 10 
// // const studentOne  = {
// //   Fristname :"ankit" ,
// //   // "fristName" :"ankit" ,
// //   age :20 ,
// //  classNumber : 12 ,
// //  "last name " : 'ankit singh'
// //  }
// // //  console.log(studentOne);
 
// // //  do tarike hote hai 
// // // console.log(studentOne.age)
// // // 2nd method 
// // // console.log(studentOne["age"]) 

// // // how to acces
// // // . notation 
// // // console.log(studentOne["last name "])


// // // function 
// // // repeat task or code likhne ke liye 

 
// const person = {
//   name: "Ranu",
//   age: 18,
//   city: "Delhi"
// };

// person.name
// person["age"]

// // console.log(person);

// console.log(person.name);

// console.log(person["name"]);

const obj = {}
obj.name = "ankit" ,
obj.age = 25 ,
obj.firstName = 'ankit singh'


// console.log(obj)




// delete property 

const dev = {
  name :'ankit kumar' ,
  age:20 ,
  first :'ankit'
}


// console.log(obje);
// delete obje.age

// Use the in operator to check if a property exists in an object:

// console.log('fistname' in obje);


// Nested Objects
// Property values in an object can be other objects:

// const instaLogin = {
//   name:'dev',
//   age:20 ,
//   email :'devinsta@gmail.com',
//   "phone":{
//     iphone :"delhi",
//     oppo :"jaipur",
//     motrola :"nepal"
//   },
//   loginInfo :{
//     "monday" :1 ,
//     "tuesday" :2 
//  }
// }

// console.log(instaLogin);
// console.log(instaLogin.loginInfo.monday);
// console.log(instaLogin.phone.iphone);


// string adding 


// let lavish = 26  ;

// console.log('lavish is age hai' );

// ${}



