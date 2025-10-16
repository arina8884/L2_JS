function bingo(ticket, win) {
    let count = 0;
    for (let i = 0; i < ticket.length; i++) {
        let w = ticket[i][0];
        let n = ticket[i][1];
        for (let j = 0; j < w.length; j++) {
            if (w[j].charCodeAt() === n) {
                count++;
                break; 
            }
        }
    }
    return count >= win ? 'Winner!' : 'Loser!';
}

let ticket = [
    [prompt("Введите буквы для первого ряда:"), parseInt(prompt("Введите число для первого ряда:"))],
    [prompt("Введите буквы для второго ряда:"), parseInt(prompt("Введите число для второго ряда:"))]
];
let win = parseInt(prompt("Введите количество выигрышей для победы:"));

console.log(bingo(ticket, win));
