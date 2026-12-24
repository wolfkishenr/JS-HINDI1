//declaring teh object by the use of teh constructors

//const tinderuser=new object{};//thsi is alo teh objec declared but its a singleton  object
const tinderuser={};//this is also teh object taht have been decalred as non singleton object 

//how to add elements or properties in the object 
tinderuser.id="132abc";
tinderuser.name="sammy";
tinderuser.isloggedIn=false;


 console.log(tinderuser);

//how to decalre teh nested object as well 

const regulerUser={
    email:"some@gmail.com",
    fullname:{
        firstname:"harshit",
        lastname:"sethi"
    }
}

//now  how to access
//console.log(regulerUser.fullname.firstname);//thsi how declared by accessing by dot 

//how to combine teh objects liek array 

const obj1={a:"1",b:"2",c:"3"};
const obj2 ={d:"4",e:"5",f:"6"};
const obj4 ={g:"7",h:"8",i:"9"};

const obj3 =Object.assign({},obj1,obj2,obj4)//used object.assignn to mergere teh objects

//console.log(obj3)

//we can use spread operator as well to mergere the the objects as well

//how to just access teh kesy or values and returned as in array 
console.log(Object.keys(tinderuser));//keys returned in array 
console.log(Object.values(tinderuser));//values reurned only in array 

console.log(Object.entries(tinderuser));//give entries in key value pair in array

//tells that this object have thsi property or not ?
console.log(tinderuser.hasOwnProperty('islogged'));//gives thre resut in teh boolean as true or false 

//+++++++++++++++++++++++++++++++++++++object destructuring++++++++++++++++++++++++++++++++++++++++++++
//first we have to decalre teh object 

const course=
{
    name:"javascript",
    platform :"Youtube",
    courseInstructor:"histesh Ch"
}

//if we have to fetch teh courseinstructore we do traditional approach 
course.courseInstructor //it will be done every time whwn we have to fetch or extract teh data a well

//modern approach : first define in const asw what we have to fetch and from where in which const as our choice
const {courseInstructor:instructor}=course
console.log(instructor);//this is called destructuring
















