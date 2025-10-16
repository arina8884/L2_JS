function expandedForm(n) {
  let l = []; 
  let z = 1;
  while (n > 0) { 
    let d = n % 10;
    if (d != 0) { 
      l.unshift(d * z);
    } 
    n = Math.floor(n / 10);
    z *= 10; 
  } 
  return l.join(" + "); 
}

let n = parseInt(prompt("Введите число:"));
console.log(expandedForm(n));
