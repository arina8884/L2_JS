function longest(arr, n) {
  const it = [];
  for (let i = 0; i < arr.length; i++) {
    it.push([arr[i], i]);
  }

  it.sort((a, b) => {
    if (b[0].length !== a[0].length)
      return b[0].length - a[0].length;
    return a[1] - b[1];
  });

  return it[n - 1][0];
}

let input = prompt("Введите слова через запятую:").split(',');
let n = parseInt(prompt("Введите номер n:"));
console.log(longest(input, n));
