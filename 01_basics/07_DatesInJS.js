//Dates

let myDate=new Date();
console.log(myDate);//it gives very difficult format 2026-12-21T11:12:37.548Z
console.log(myDate.toString());//it gives =>format  Mon Dec 21 2026 11:13:41 GMT+0000 (Coordinated Universal Time)
console.log(myDate.toDateString());//return date only 
console.log(myDate.toISOString());//return in iso format 
console.log(myDate.toJSON());//used by speacial json stringify method 
console.log(myDate.toLocaleString());//12/21/2026, 11:17:05 AM is returned

console.log(typeof myDate); //return object 

let myCreatedDate = new Date(2023,1,20,12,15,23)//(year,moth,date,hours,min,sec)
console.log(myCreatedDate.toDateString());//represents only date =>Mon Feb 20 2023
console.log(myCreatedDate.toLocaleString());//represents=>2/20/2023, 12:15:23 PM

//declare a specific format for teh date as well
let mycreateddate3 =new Date("2023-01-14")//yy-mm-dd
console.log(mycreateddate3)

//++++++++++++++++++++++++++++++++++TimeStamps+++++++++++++++++++++++++++++++++++

let mytimeStamp = Date.now();//findout timestamp in miliseconds 
console.log(mytimeStamp);//used for time comparisons
console.log(myCreatedDate.getTime());
console.log(Math.floor(Date.now()/1000))


let newDate= new Date();
console.log(newDate.getDay());//to find out day in date 
console.log(newDate.getMonth()+1);//to find month in date











