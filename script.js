// // // //  JavaScript Objects
// // // // Objects are variables that can store both values and functions
// // // // Objects are one of the most important concepts in JavaScript
// // // // If you understand objects, you understand JavaScript
// // //                   // 0       1      2     3       4
// // // // const arr = ["dhiraj" , "dev" , 585 , true , false , ]
// // // // console.log(arr[1]);

// // // // example 
// // // // class 10 
// // // const studentOne  = {
// // //   Fristname :"ankit" ,
// // //   // "fristName" :"ankit" ,
// // //   age :20 ,
// // //  classNumber : 12 ,
// // //  "last name " : 'ankit singh'
// // //  }
// // // //  console.log(studentOne);
 
// // // //  do tarike hote hai 
// // // // console.log(studentOne.age)
// // // // 2nd method 
// // // // console.log(studentOne["age"]) 

// // // // how to acces
// // // // . notation 
// // // // console.log(studentOne["last name "])


// // // // function 
// // // // repeat task or code likhne ke liye 

 
// // const person = {
// //   name: "Ranu",
// //   age: 18,
// //   city: "Delhi"
// // };

// // person.name
// // person["age"]

// // // console.log(person);

// // console.log(person.name);

// // console.log(person["name"]);

// const obj = {}
// obj.name = "ankit" ,
// obj.age = 25 ,
// obj.firstName = 'ankit singh'


// // console.log(obj)




// // delete property 

// const dev = {
//   name :'ankit kumar' ,
//   age:20 ,
//   first :'ankit'
// }


// // console.log(obje);
// // delete obje.age

// // Use the in operator to check if a property exists in an object:

// // console.log('fistname' in obje);


// // Nested Objects
// // Property values in an object can be other objects:

// // const instaLogin = {
// //   name:'dev',
// //   age:20 ,
// //   email :'devinsta@gmail.com',
// //   "phone":{
// //     iphone :"delhi",
// //     oppo :"jaipur",
// //     motrola :"nepal"
// //   },
// //   loginInfo :{
// //     "monday" :1 ,
// //     "tuesday" :2 
// //  }
// // }

// // console.log(instaLogin);
// // console.log(instaLogin.loginInfo.monday);
// // console.log(instaLogin.phone.iphone);


// // string adding 


// // let lavish = 26  ;

// // console.log('lavish is age hai' );

// // ${}


// const facebook = {
//   name:'ranu',
//   age:18 ,
//   email :'mishraranu4630@gmail.com',
//   "phone":{
//     vivo :"haidrabad",
//     infinix :"mumbai",
//     samsung :"delhi",
//   },
//   loginInfo :{
//     "monday" :3 ,
//     "tuesday" :4,
//  }
// }

// // console.log(facebook);
// // console.log(facebook.email);
// console.log(facebook.loginInfo.monday);



// update property 

const obj = {
  name :"ankit"  ,
  age :50 
}
obj.name = 'dev'
  // console.log(obj);

  // object ke andar array
{
const dev = {
  last :"dhiraj",
  skill :['html' , 'css' , 'js']
}}
// console.log(dev.skill[2]);

const dhiraj = [
{
  name :"dhiraj",
  age :52 

}
, 
{
  name :"dev",
  age :20 

}
, 

]
// console.log(dhiraj[0].age);
// console.log(dhiraj[1]);
// Object.keys()

// Returns all keys.

const user = {
    name:"Ankit",
    age:21
};

// console.log(Object.keys(user));
// console.log(Object.values(user));

// # 25. Freeze Object

const renu = {
  name:'renu'
}
Object.freeze(renu)
renu.name = 'dev'
console.log(renu);


