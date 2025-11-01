// 1.sum of all Natural numbers from 1 to n

// function sumofNaturalNumber(num){
//     let sum = 1;
//     for(let i=1; i<=num ; i++){
//         sum = sum + i;
//     }
// //     // return num*(num+1)/2 ;
// }
// console.log(sumofNaturalNumber(5));

// 2. Reverse string

const originalString = 'ganesh';

const reversedString = reverseString(originalString);

console.log(reversedString);

function reverseString(str){
    let reversed = "";

    for(let i=str.length-1; i>=0; i--)
    {
        reversed = reversed+str[i];
    }
    return reversed;
}

// 3.Check palindrome

function ispalindrome(str){
    function reverseString(s){
    let reversed = '';

    for(let i=str.length-1; i>=0; i--)
    {
        reversed += str[i];
    }
    return reversed;
    }
    const correctStr = str.toLowerCase();
    return correctStr === reverseString(correctStr);

}
console.log(ispalindrome('level'));

