// console.log("salom");
// console.log("salom");
// console.log("salom");
// console.log("salom");
// console.log("salom");

// for (let i = 0; i <= 6; i++) {
//   console.log(i);
// }

// let cars = ["tiko", "nexia", "matiz", "damas", "jiguli"];

// for (let i = 0; i < cars.length; i++) {
//   console.log(cars[i] + ` ${i + 1} - mashina`);
// }

let numbers = [10, 20, 15, 13, 17, 101, 100]; // [100, 400, 225, 169, ]

let pupils = [
  { firstName: "Ali", age: 20 },
  { firstName: "Vali", age: 10 },
  { firstName: "Salim", age: 18 },
  { firstName: "G'ani", age: 16 },
  { firstName: "Toshmat", age: 15 },
];

let kattalar = [];   // 18 yosh va undan kattalar uchun
let kichiklar = [];  // 18 yoshdan kichiklar uchun

for (let i = 0; i < pupils.length; i++) {
  if (pupils[i].age >= 18) {
    kattalar.push(pupils[i]);
  } else {
    kichiklar.push(pupils[i]);
  }
}

console.log("18 va undan kattalar:", kattalar);
console.log("18 dan kichiklar:", kichiklar);

// let ismlar = ["Ziyod", "Firdavs", "Xurshid", "Gulchapchap"];
// console.log(ismlar)

// let yangiIsmlar = []

// for (let i = 0; i < ismlar.length; i++) {
//   yangiIsmlar.push(ismlar[i] + "jon")
// }

// console.log(yangiIsmlar)

// ["ZIyodjon","Firdavsjon"]

// 1 - mashina tiko
// 2 - mashina nexia
// 3-mashina matiz