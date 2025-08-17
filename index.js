/* Problem 1:
In this little assignment you are given a string of space separated numbers, and have to return the highest and lowest number.

Example:
highAndLow("1 2 3 4 5"); // return "5 1"
highAndLow("1 2 -3 4 5"); // return "5 -3"
highAndLow("1 9 3 4 -5"); // return "9 -5"*/

function highAndLow(numbers){
  // ...
  const numberList = numbers.split(" ").map(Number);
  
  let highestNumber = numberList[0];
  let lowestNumber = numberList[0];
  
  numberList.forEach(function(number){
    if (number > highestNumber) highestNumber = number;
    if (number < lowestNumber) lowestNumber = number;
  });
  
  return `${highestNumber} ${lowestNumber}`;
}

/* Reflection
This problem was so challenging. I thought I’d be able to start at 7kyu but this was very humbling and I will be trying from level 8. 
I’m disappointed because this took much longer than I anticipated. */
