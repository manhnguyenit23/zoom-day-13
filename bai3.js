function reverseNumber(n) {
    let reversed = 0

    for(; n>0; n=Math.floor(n / 10)){
        reversed = reversed * 10 + n%10
    }

    return reversed
}

function isPalindrome(n) {
    return n === reverseNumber(n)
}

console.log(reverseNumber(1234))
console.log(reverseNumber(1200))
console.log(isPalindrome(12321))
console.log(isPalindrome(1221))
console.log(isPalindrome(123))