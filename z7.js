function wave(str) {
  let res = [];

  for (let i = 0; i < str.length; i++) {
    if (str[i] === ' ') continue; 
    res.push(
      str.slice(0, i) + str[i].toUpperCase() + str.slice(i + 1)
    );
  }

  return res;
}

let input = prompt("Введите строку:");
console.log(wave(input));
