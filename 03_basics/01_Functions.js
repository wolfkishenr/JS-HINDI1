//functions in java script 

//basic def:In JavaScript, functions are reusable blocks of code—and more importantly, they are first-class citizens (objects under the hood)
// . That means you can store them in variables, pass them as arguments to other functions, and return them from functions 

//function is kind of thr esusable block that can be defined so that it must not be set agin and again for same process
//thsi is how decalre function 
function saymyname()
{
    console.log("H");
    console.log("A");
    console.log("R");
    console.log("S");
    console.log("H");
    console.log("I");
    console.log("T");

}

//to call thsi function 
//saymyname();

//function to add two numbers 

function addtwonumbers(number1,number2)//number1,number2 called as parameters
{
    console.log(number1+number2);
    
}

addtwonumbers()//this will give NaN because we didnt passed the arguements
addtwonumbers(2,3);//passed as arguement but these numbers are called arguements

const result =addtwonumbers(10,20);
 //console.log(result);//the ans is came but teh console reult value is undefined whichis hwy we dont know what type or value has been returned by teh function 


 function addtwonumberstwo(number1,number2)//number1,number2 called as parameters
{
  let result= number1+number2;
  console.log(result);
  
    return result;
}

addtwonumberstwo(15,30);//now its good it gived teh result 45 


//this is also one way to call teh message as well 

//one way is also is if the value hasnt  been passed then we pass default value also 
function LoginUsermessage(username="harshit"/*default value have been passed*/ )
{
    //the if else staemnet example to check undefuined value 
    if(username === undefined){
        console.log("Please Enterr user name")
        return
    }
    return `${username} just loggedIn`
}
//console.log(LoginUsermessage());//which is cause by this  statement

console.log(LoginUsermessage("harshit"))

//if we dont pass any username or param tehn teh resut come aas undefined


//in teh constion we dont know how manay parameters willcome so we have to prep our agruements
//to solve this we will have rest operator or spread operator 

function calculateCartPrice(...num1/*this is called spread operator to pass arguments any number */){
    return num1;//return teh all param in array 
}
 console.log(calculateCartPrice(2,3,5));
 //to use objects in the functios
 const user={
    username:"harshit sethi",
    price:"78" //if its get toprices tehn it will not be accesed by it 
 }

 function handleobject(anyobject)
 {
    console.log(`UserName is ${anyobject.username} and the price is ${anyobject.price} `);
 }
//anyobject is used to define any object clearly 
 handleobject(user)

//we can directly pass teh oject as well in teh function also 

handleobject({username:"sam",price:89})// this is also the way to pass the param in function

//same way in array 
//same defination in array same way define or use array in function 
const myarray =[1,2,3];

function returnsecondvalue(getarray)
{
    return getarray[1];

}

//console.log(returnsecondvalue(myarray));
console.log(returnsecondvalue([100,200,300]));

