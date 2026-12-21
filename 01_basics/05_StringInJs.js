//Strings

//strings have been represented as single as well as in double quotes
//"harshit",'harshitnew' :both are strings

//concatiation in strings
const name ="Sethi"
const Dob ="02/07/2003"
const repoCount = 90
//outdated syntax
//console.log(name + Dob + " Value"); //values as Sethi02/07/2003 Value

//new syntax as concept string interpolation
//use back ticks and ${} as place holders
//console.log(`Hi my name is ${name} and  i was born on  ${Dob} and my repocount is ${repoCount}`)

const gameName = new String('Hitesh-game-com') //declared string as object 
//let gamename2=gameName
//gamename2='Hiteshgame2'

//console.log(gameName.length); //find out length
//console.log(gameName.toLowerCase());//lowercase
//console.log(gameName.toUpperCase());//uppercase
//console.log(gameName.charAt(8));//find any char at any index position
//console.log(gameName.indexOf('t')); //find index or porition of any character in string 
const newtsring =gameName.substring(0,4) //make the substring out of string we have to declare start and end pos.
//console.log(newtsring);

const anothersubstring = gameName.slice(-10,4) // same as substring but different is it can strat from reverse if we give negative value 
//console.log(anothersubstring)
//console.log(gamename2);

//console.log(gameName[1]);

const trimstring ="     harshit  "; //remove extra white space befor and after text in string 
//console.log(trimstring);
//console.log(trimstring.trim());

const url="https://harshit.com/harshit20%sethi";

//console.log(url.replace('20%','-')); //method to use to replace any char in string with any character or text we have declare text whcih will be replaced and by what 

//console.log(url.includes('harshit')); //return bool as if its present in that url or not 

console.log(gameName.split('-'))//split function to reutn array of subtrings have limit and seprator 








