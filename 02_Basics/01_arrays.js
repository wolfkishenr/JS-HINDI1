//array 
//How to declare the Array 
//array is the set of the elements that can be of different types as well 
//as in teh array we can define the number ,string ,boolean 
//array requies or works on shallow copy changes uin teh teh orignal array as well
//it can be accessed by writing teh index of teh position of the element in teh array and teh poitioning starts from 0th index

const arry1=[1,2,3,4,5];


const array2=["rajdhani","rajyasama","anything"]
//second method to declare array also 
const Array2 = new Array(1,2,3,4)
//hgow to access it also 
const number = Array2[0];

console.log(number)
//this is the main command to push the element into the array 
Array2.push(6);
console.log(Array2);
//used to remove the last element  in the arrays
Array2.pop();
console.log(Array2);
//whether to check if the elements present ans in the true or false 
console.log(Array2.includes(3));
//whether to check the index of the element present in the  array 
console.log(Array2.indexOf(2));

//this function basically join teh full array and convert into datatype string as well 
const Arraynew=Array2.join();

console.log(Array2);
console.log(typeof Arraynew)//string come as outcome


//slice,splice

console.log("A ",arry1);
//slice example :in slicce original array dont get manupulated and the result is   [5,6]
const mny1= arry1.slice(1,4);//range in index
console.log(mny1);

console.log("B " ,arry1)
//splice example: as in splice teh original array get manupulated and and the range array will also come but teh original array also get manupulated
const myn2 = arry1.splice(1,3)
console.log("C ",arry1)
console.log(myn2)

