//easy example of conversions

//console.log(2>1); //greater than
//console.log(2>=1); //greater than or equal to
//console.log(2<1); //less than
//console.log(2<=1); //less than or equals to
//console.log(2==1);//equals to
//console.log(2!=1); //not equals to  

//in js when we in conversions it give unpredictable results 
console.log(null>0);//gives as false
console.log(null==0); //gives as false
console.log(null>=0); //gives as true

//reason : why as equality check and comparison checks behave differently comparison convert null into as number treating it as 0 
//that's why (3) null>=0 is true and (1)null >0 is false

//=== : thats a strict check it checks datatype too 
console.log("2"===2); //gives as false


