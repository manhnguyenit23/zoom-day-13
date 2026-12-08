function findGCD(a, b) {
    while(b!==0) {
        let r = a%b
        a=b
        b=r
    }
    return a
}

function findLCM(a, b) {
    return (a*b)/findGCD(a,b)
}

console.log(findGCD(12, 18))
console.log(findGCD(7, 13))
console.log(findLCM(4, 6))
console.log(findLCM(5, 7))
