const fs = require("fs");
const http = require("http");
const path = require('path');
const os = require('os');
const crypto = require('crypto')

// Создание fs (файловой системы)

// const data = fs.writeFileSync('./file.txt', 'utf-8');
// const data = fs.writeFile('./file.txt', 'utf-8');

// console.log('file read finished');

// console.log('continue');

// Создание HTTP сервера

// const server = http.createServer((req, res) => {
//   res.writeHead(200, { "Content-Type": "text/plain" });
//   res.end("Hello World!");
// });

// server.listen(3002, () => {
//   console.log("Server running on port 3002");
// });

// console.log(path);
// console.log(os);
console.log(crypto);


// Web APIs (setTimeout, fetch, DOM events)

// function first() {
//   console.log("Первая функция");
//   second();
// }

// function second() {
//   console.log("Вторая функция");
// }

// // Callback Queue (Очередь колбэков)
// setTimeout(() => {
//   first();
// }, 100);

// setTimeout(() => {
//   console.log("Из Web API");
// }, 0);

// console.log("1 - Синхронный код");

// // Macrotask (setTimeout)
// setTimeout(() => console.log("2 - Macrotask"), 0);

// console.log("4 - Синхронный код");

// // Microtask (Promise)
// Promise.resolve().then(() => console.log("3 - Microtask"));

// const myPromise = new Promise((res, rej) => {
//   if (res) {
//     console.log("succes");
//   } else {
//     console.log("error");
//   }
// });
// myPromise.then((data) => console.log(data));

// const fetchData = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     const success = Math.random() > 0.5;
//     if (success) {
//       resolve("Данные получены успешно!");
//     } else {
//       reject("Ошибка при получении данных");
//     }
//   }, 2000);
// });

// fetchData
//   .then((result) => console.log(result))
//   .catch((err) => console.log(err))
//   .finally((res) => console.log(res));

// console.log(global); // Глобальный объект

// console.log(process); // Объект процесса Node.js

// console.log(Buffer); // Буферы для работы с бинарными данными

// globalThis.setTimeout(() => {
//   console.log("hello");
// }, 2000);

console.log('hello guys');

