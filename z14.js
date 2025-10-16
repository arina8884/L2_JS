function isCircleSorted(arr) {
  let d = 0;
  for (let i = 0; i < arr.length; i++) {
    let n = arr[i + 1];
    if (i === arr.length - 1) n = arr[0];
    if (arr[i] > n) d++;
    if (d > 1) return false;
  }
  return true;
}

let input = prompt("Введите числа через запятую:").split(',').map(Number);
console.log(isCircleSorted(input));
