function findMissing(list) {  
  let s = (list[list.length-1] - list[0]) / list.length;
  for (let i = 0; i < list.length-1; i++) {
    if (list[i+1] - list[i] !== s) {
      list[0] = list[i] + s;
      break;
    }
  }
  return list[0];
}

let input = prompt("Введите числа через запятую:").split(',').map(Number);
console.log(findMissing(input));
