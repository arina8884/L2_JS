function solution(str){
   if (str.length % 2) str += "_";
   const res = [];
   for (let i = 0; i < str.length; i += 2){
      res.push(str[i] + str[i+1]);
   }
   return res;
}

let input = prompt("Введите строку:");
console.log(solution(input));
