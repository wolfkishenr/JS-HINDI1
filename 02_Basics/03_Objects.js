//object basic def:In JavaScript, an object is a collection of key-value pairs (called properties)
//  used to store structured data and related functions (called methods) in one place.

//there are two ways to define that literal and by constructor
//when teh objects are defined as literlal then there is no singleton made 

//object literals
//how to declarae the object as literal 
//the difference between array and object is atht in array we can only access teh value by declaring teh index teh postion only 
//in object it called keys and values

const mySym = Symbol("Key1");
const jsUser={
    name:"Harshit",
    "fullname":"harshit sethi", //only can be accessed fromteh second method
    [mySym]:"mykey1",//if we decalred like this then its declared  in rght way 
    age:18,
    location:"karnal",
    email:"harshit@yopmail.com",
    isloggedin:false,
    lastLoginDays:["Monday","Saturday"]
}
//this is the object taht have been defined by values

//now there are two methods to acess the objct as well 
//console.log(jsUser.name);//this is also new correct method but not that effiecient 
//console.log(jsUser["name"]);//this is more effective as it covers all the case as if there is an key written in string and value too
 
//there is teh difference between useing or declaring teh symbol as well 

//console.log(jsUser.mySym)//teh value is same but the datatype is string which is wrong
//console.log(jsUser[mySym]) //the right way to do it is this 

//how can we overwrite the values in the object :
//jsUser.email="harshit1234@yopmail.com";
//how to freeze the values so taht it cant be altered 
//Object.freeze(jsUser)//this is how u freeze the values in the object 


//we can decalre functions as well in the object :

jsUser.greetings =function()
{
    console.log("hello js user");
    
}
//this is how u call it
console.log(jsUser.greetings());

//now we will make teh other function as well 

jsUser.greetingstwo= function(){
    console.log(`hello this world ${this.name}`); //by usin this is used to reffer the properties in the same object of teh function 
    
}

console.log(jsUser.greetingstwo());



