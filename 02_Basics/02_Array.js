//two array have been declared
const marvel_heroes=["Thor","IronMan","Spider-Man"]
const DC_heroes = ["Superman","Flash","Batman"]
//to use push function 
marvel_heroes.push(DC_heroes);
console.log(marvel_heroes);//[ 'Thor', 'IronMan', 'Spider-Man', [ 'Superman', 'Flash', 'Batman' ] ]
//thsi is teh output we got which is not needed here we have to merge these two array elements 


//to use concat function to join two array buty we have to hold taht array to showcase 
//returns new array
const All_Heros=marvel_heroes.concat(DC_heroes)
console.log(All_Heros);


//same goes for spread operator as well 
 const All_New_Heroes =[...marvel_heroes,...DC_heroes]
 console.log(All_New_Heroes);
 

 const anaother_array =[1,2,3,[4,5,6],7,[6,7,[4,5]]]
 //using the flat method to merge these kind of complex and nested arrays
 const real_another_array =anaother_array.flat(Infinity) //we have to give depth by number instead we just write infinity 
console.log(real_another_array);//return flat array

//now there s teh questionare as to find out this is the array or not 

console.log(Array.isArray("harshit"));//it says no its gives false
console.log(Array.from("Harshit")); //it converts whole word in to array 

//intersting case 
console.log(Array.from({name:"Harshit"})); //it gives the empty array because it is not defined that teh array must be of keys or values

let score1=100;
let score2=200;
let score3=300;

//how to make array fromteh elements that u have declared

console.log(Array.of(score1,score2,score3)); //it gives array of elements 

