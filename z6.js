function toWeirdCase(str) {
  let res = '';
  let index = 0;

  for (const char of str) {
    if (char === ' ') {
      res += ' ';
      index = 0; 
    } else {
      res += index % 2 === 0 ? char.toUpperCase() : char.toLowerCase();
      index++;
    }
  }

  return res;
}

let input = prompt("Введите строку:");
console.log(toWeirdCase(input));
