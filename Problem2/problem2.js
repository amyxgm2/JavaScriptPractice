/* Create a function with two arguments that will return an array of the first n multiples of x.
Assume both the given number and the number of times to count will be positive numbers greater than 0.
Return the results as an array or list ( depending on language ).*/

function countBy(x, n) {
  let z = [ ];
  
  for (let i = 1; i <= n; i++){
    z.push(x * i);
  }

  return z;
}

/* Reflection
This problem felt easier because it feels like something I’m used to seeing. 
I recently reviewed that ‘.push’ is used to add an element to the end of an array and that was useful to include during this problem.*/
