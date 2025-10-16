function primeFactors(n){
  let res = "";
  let i = 2;
  while(n > 1){
    let countt = 0;
    while(n % i === 0){
      n = n / i;
      countt++;
    }
    if(countt > 0){
      if(countt === 1){
        res = res + "(" + i + ")";
      } else {
        res = res + "(" + i + "**" + countt + ")";
      }
    }
    i = i + 1;
  }
  return res;
}

let n = parseInt(prompt("Введите число:"));
console.log(primeFactors(n));
