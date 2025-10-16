function hasTwoCubeSums(n) {  
    let a = 1;
    let b = Math.floor(Math.cbrt(n));
    let count = 0;

    while (a < b) {
        let sum = a**3 + b**3;
        if (sum === n) {
            count++;
            a++;
            b--;
        } else if (sum > n) {
            b--;
        } else {
            a++;
        }
    }

    return count > 1;
}

let n = parseInt(prompt("Введите число:"));
console.log(hasTwoCubeSums(n));
