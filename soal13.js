const prompt = require("prompt-sync")({ sigint: true });

console.log('--------------------------------');
console.log("NILAI TERKECIL KE NILAI TERBESAR");
console.log('--------------------------------');

let a = Number(prompt("Masukkan nilai a : "));
let b = Number(prompt("Masukkan nilai b : "));
let c = Number(prompt("Masukkan nilai c : "));

let terbesar = a;
let terkecil = a;

