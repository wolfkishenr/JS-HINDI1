 let a =100;
// const b=20 ;
// var c =30;


//scope :{} called as scope of function of ifelse statement

if(true)//scope is in only if statemnet it outside
    {
       let a =10;
        const b=20 ;
       console.log("inner:",a)
    }

    console.log(a);//gives teh issye as its not in scope is good
   // console.log(b);//samenot in scope issue 
   // console.log(c);//still printed  issue

//now what i   have written in outside of if is global scope and other inside is block scope

//windows: