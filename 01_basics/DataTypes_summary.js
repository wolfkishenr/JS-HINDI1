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

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

//Memory types:

//Stack(primitive datatypes),Heap(non-primitive datatypes)

//stack example 

let myYoutubeChannel = "HarshitOldYtChannel" //declared a variable with value 
let anotherYoutubeName = myYoutubeChannel //declared other with first  value

anotherYoutubeName="HarshitNewytChannel" //assign new value  into new variable

//console.log(myYoutubeChannel);//value willnot be changed it made copy remain same old value that have been assigned
//console.log(anotherYoutubeName);//new value changes and entered in it 

//Heap Example

//declared one objecty
let userOne = {
    email:"Username@yopmail.com",
    upi:"user@ybl"
} 
//declare one variable with same object and give value of first one 
let usertwo=userOne
//assigne new value or chnages a value of new obj 
usertwo.email="newUsername@yopmail.com"
//return both value as same beacuse its a reference and that have been changed
//console.log(userOne.email)
//console.log(usertwo.email)