//numbers

//declare a normal number as score by default it will be declared as number datatype by default 
const score=400
//console.log(score) ;
//by this statement as below now it will be specifically defined as number datatype
const balance = new Number(100)
//console.log(balance);

//instant method for numbers datatype
//console.log(balance.toString());//converts number into string 
//console.log(balance.toString().length); //tells teh length of string 
//console.log(balance.toFixed(2)) //return teh precise value after decimal places upto 2 which can be declared anytime later


const anothernumber = 145.23652
//console.log(anothernumber.toPrecision(4)); //this method help use to focus on the places that is used in precision as if 
                                           //its at 4 places then the numbers after 4 place will be get rounded off 

const hundreds=1000000
//console.log(hundreds.toLocaleString('en-IN'))  //tolocalestring method to convert any number into comma seprated teh amount according to any value
                                               // as indian standerds and others by default its english we can make in any standered by giving param 


//++++++++++++++++++++++++++++MATHS+++++++++++++++++++++++++++++++++++++++++++++


//Maths in built library 

//math is library inbuilt functions

//console.log(Math);
//console.log(Math.abs(-4)); //return teh positive value of aany number even if its negative
//console.log(Math.round(4.6));//return teh rounded off number always if its 4.6 tehn 5 if 4.4. then 4 if 4.5 then same 
//console.log(Math.ceil(4.4));//return upper value as round that is 5 
//console.log(Math.floor(4.4));//return lower value as always as 4
//console.log(Math.min(3,5,9,7)); //return lower or minimum value 
//console.log(Math.max(3,5,9,11));//return teh max value always


//console.log(Math.random()); //return the random value between 0 and 1 

//console.log((Math.random()* 10)+1 ); //used to return teh number between 1 and 10 and also sometimes it gived 0 to escape from this 
//console.log(Math.floor(Math.random()*10)+1);//to retunr only one value not with decimal as well


//now to retunr value between 10 and 20 

const min = 10 
const max = 20

console.log(Math.floor(Math.random()*(max-min+1))+min)//to retun a value any value between 10 and 20 

