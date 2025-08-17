/* You get an array of numbers, return the sum of all of the positives ones. If there is nothing to sum, the sum is default to 0.*/

function positiveSum(arr) {
  let sum = 0;
  arr.forEach(function(number){
    if (number > 0) {
      sum += number;
    }
  });
  return sum;
}

/* I felt pretty confident with this one because in the Learn Javascript course that I did it had a problem similar to this one. I’m going to try for a level 7 again. */
