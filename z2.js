function ipv4Parser(ip, mask){
  ip = ip.split('.'); 
  mask = mask.split('.');
  var m = mask.map((x, i) => x & ip[i]),
      h = m.map((x, i) => x ^ ip[i]);
  
  
  return [m.join('.'), h.join('.')];
}
let ip = prompt("Введите IP-адрес:");
let mask = prompt("Введите маску:");
console.log(ipv4Parser(ip, mask));
