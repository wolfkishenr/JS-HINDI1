//Interview questions 


//Is js is staticlytyped or dynamicallytyped? :
//JavaScript is dynamically typed.
//You don't declare a variable's type ahead of time,
//  and a variable can hold different types of values over its 
// lifetime—types are determined and checked at runtime, not compile time.




// according to teh norms the datatypes categorizations have been done on teh basis of how teh data can be accessed and how to is d=saved in data storage 
//based on that two categories have been defined: primitive and non-primitive

//Primitive Datatype:call by values(whenever teh dataype is called it gived thevalue as copy and whenever teh changes have been done its done in the value)
//7 types:String,Number,Boolean,null,undefined,Symbol,BigInt

//example :symbol
//const id=Symbol('123');
//const anotherid = Symbol('123')

//console.log(id===anotherid); //false not same
//console.log(anotherid)


//Reference Type(Non-primitive):values that can be allocated directly by reference and changes have been done in original space 
//Array,Object,Functions
//dataype as objects butcalled as function objects

//array example
const heroes = ["shaktiman","IronMan","Hulk"] //this is the array

// this is object example //datatype could be anaything and declared in key :value pair
let myobj = {
    name:"hitesh",
    age:22,
}

//function example:zas also an be treated as variable

 const myfunction=function(){
     console.log("hello world"); //datatype function called as object function
 }

//console.log(typeof myfunction );
