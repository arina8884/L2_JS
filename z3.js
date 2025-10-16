function whatCentury(year) {
  let c = ((year - 1) / 100) + 1;
  let century = Math.floor(c);
  let suf = 'th';
  let last2 = century % 100;
  if (last2 < 11 || last2 > 13) {
    let last = century % 10;
    if (last === 1) suf = 'st';
    else if (last === 2) suf = 'nd';
    else if (last === 3) suf = 'rd';
  }
  return century + suf;
}

let year = parseInt(prompt("Введите год:"));
console.log(whatCentury(year));
