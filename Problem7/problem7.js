/* Trolls are attacking your comment section!
A common way to deal with this situation is to remove all of the vowels from the trolls' comments, neutralizing the threat.
Your task is to write a function that takes a string and return a new string with all vowels removed.
For example, the string "This website is for losers LOL!" would become "Ths wbst s fr lsrs LL!".
Note: for this kata y isn't considered a vowel. */

function disemvowel(str) {
    var newStr = "",
        i;

    for (let i = 0; i < str.length; i++) {
        if (!"aeiou".includes(str[i].toLowerCase())) {
            newStr += str[i];
        }
    return newStr;
    }
}

/* Reflection
This one wasn't so bad as this was some of the stuff that was reviewed in learn javascript course.
I feel like this specific problem summarizes most of that content and I felt confident answering this one. */
