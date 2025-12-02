// String Concatenation Challenge 
/** 1. basic concatenation using + sign */
let name = "Hana";
let location = "Kampala";
let product = "Bag"

let concatnatedString = name + " lives in "+ location+ " she likes to buy " + product;
console.log(concatnatedString);

/** 2. Template Literals uses backticks `` */

name1 = "Alice"
let age = 30;
let conMessage = `Hello, my name is ${name1} and I am ${age} years old.`;
console.log(conMessage);

/** 3. Type checking and conversion  */
//String to numbers 
let value1 = "43abA";
let value2 = 3.14;
let value3 = "43"
let value4 = "3.14";
console.log(parseInt(value1)+ typeof parseInt(value1)); //output: 43 number
console.log(parseInt(value2) +typeof parseInt(value2) );  //output: 3 number
console.log(parseInt(value3)); //output: 43
console.log(parseInt(value4)); //output: 3
console.log(parseFloat(value4)); //output: 3.14
//numbers to string
let num1 = 100;
let pi = 3.14;
let stringNum= num1.toString()
console.log(String(num1) + typeof String(num1))//output: 100string
console.log(pi.toString()+ typeof pi.toString())//output: 3.14string
// boolean conversion
console.log(Boolean(1));//true
console.log(Boolean("1"));//true
console.log(Boolean(0));//false
console.log(Boolean("0"));//true
console.log(Number(true));// 1
console.log(Number(false));// 0

/** 4. String Method Challenges */

// toUpperCase() - this method converst all letters in a string to uppercase
let course = "javascript is fun";
let uppercaseCourse = course.toLocaleUpperCase();
console.log(uppercaseCourse);//JAVASCRIPT IS FUN

// toLowerCase() - this method converts all letters in a string to lowercase

let message = "HOW IT WORKS";
let lowerdMessage = message.toLocaleLowerCase();
console.log(lowerdMessage);

//replace() search for a substring(firs argument) inside our string then replace that substring with second argument
let sentence = "I love cats.";
console.log(sentence.replace("cats.","dogs."))

//trim()- this method removes spaces at the begning and end of a string 
let messayMessage = "    Good Morning Everyone   ";
let messayMessage2 = "    Good Morning      Everyone   ";// it doesn't remove space in the middle
console.log(messayMessage.trim()); //output: Good Morning Everyone
console.log(messayMessage2.trim()); //output: Good Morning      Everyone

// split() takes a separator like space, comma, or letter then breaks the string into pieces based on the separator
//split() always returns an array
let text1 = "Hana Debay Alemayehu";
let text2 = "Hana,Debay,Alemayehu";
let text3 = "Hana#Debay#Alemayehu";
let text4 = "HanaDebay";

let splittedText1 = text1.split(" ");
let splittedText2 = text2.split(",");
let splittedText3 = text3.split("#");
console.log(splittedText1);
console.log(splittedText2);
console.log(splittedText3);
console.log(text4.split(""), text4.split("").length);