function sumOfDigits(n) {
    let sum = 0

    for(; n>0; n=Math.floor(n / 10)){
        let temp = n%10
        sum += temp
    }

    return sum
}

console.log(sumOfDigits(1234))
console.log(sumOfDigits(9))
console.log(sumOfDigits(1005))