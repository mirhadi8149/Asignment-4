/*Mirhadi Naiini. 
*Assignment 4: JavaScript Function Practice
*Four JavaScript functions are created to find minimum and maximum values, choose A or an, and count a chosen character in a string.*/
//function 1//function FindMax (a, b, c){
    let max = a;
    if (b > max) {
        max = b;
    }
    if (c > max) {
        max = c;
    }
    return max;

//I have stored my function-calling in a new variable./ let maxresult= FindMax(41, -58, 62);
console.log("The maximum value is: " + maxresult);
//function 2//function FindMin (a, b, c){
    let min = a;
    if (b < min) {
        min = b;
    }
    if (c < min) {
        min = c;
    }
    return min;
//I have stored my function-calling in a new variable./ let minresult = FindMin(54, 62, -5);    
console.log(`The minimum value is: ${minresult}`);
//function 3//function addArticle (word){
//I could use "slice" me    thod to get the first letter and convert it to lowercase as well.//
       let firstLetter   = word [0].toLowerCase();{
        if (firstLetter === 'a' || firstLetter === 'e' || firstLetter === 'i' || firstLetter === 'o' || firstLetter === 'u') {
            return "an " + word;}
            else {
                return "a " + word;
}    }
       console.log (addArticle("egg"));
       console.log (addArticle("car"));
       console.log (addArticle("Apple"));
       console.log (addArticle("book"));
       console.log (addArticle("umbrella"));

    //function 4//function checkForCharOccurrence(text, letter){
    //I use a while loop and an if blog within that loop to return my function. I could use a for loop as well. a "count" variable is created for determining the number of occurrences and an "i" variable is used to iterate through the string.//
    let count = 0;
    let i = 0;

    while (i < text.length) {
        if (text[i] === letter) {
            count++;
        }
        i++;
        }
    return count;
console.log (checkForCharOccurrence("mississipi", "s"));
console.log (checkForCharOccurrence("banana", "a"));
console.log (checkForCharOccurrence("hello ", "z"));
console.log (checkForCharOccurrence("Apple", "p"));
console.log (checkForCharOccurrence("AaA", "a"));
console.log (checkForCharOccurrence("", "a"));