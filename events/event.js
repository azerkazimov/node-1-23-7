const fs = require("fs");
const path = require("path");
const dns = require("dns");

process.env.UV_THREADPOOL_SIZE = 16;

// process.nextTick(()=>{})

// process.env.UV_THREADPOOL_SIZE = 16;

// 10 одновременных операций чтения
// for (let i = 0; i < 10; i++) {
//   fs.readFile(`file${i}.txt`, (err, data) => {
//     console.log(`Файл ${i} прочитан`);
//   });
// }

// function fibonacci(n) {
//     if (n <= 1) return n;
//     return fibonacci(n - 1) + fibonacci(n - 2);
// }
// console.log(fibonacci(40));

// console.log('1. Start');

// setTimeout(() => {
//     console.log('4. setTimeout');
// }, 0);

// Promise.resolve().then(()=>console.log('5. promise'))

// process.nextTick(() => {
//     console.log('2. nextTick');
// });

// console.log('3. End');

function timestemp() {
  return performance.now().toFixed(2);
}

// console.log('1. Start', timestemp());

// setTimeout(() => console.log('5. timeout', timestemp()), 0);
// setImmediate(() => console.log('6. immediate', timestemp()));

// Promise.resolve().then(() => console.log('3. promise', timestemp()));

// process.nextTick(() => console.log('2. nextTick', timestemp()));

// process.nextTick(() => {
//     console.log('4');
//     process.nextTick(() => console.log('nested nextTick', timestemp()));
// });

// console.log('7. End', timestemp());

// function dangerous() {
//     process.nextTick(dangerous);
// }
// dangerous();

// // Event Loop НИКОГДА не перейдет к следующей фазе!
// // setTimeout, setImmediate, I/O - ничего не выполнится!

// setTimeout(() => {
//     console.log('Я никогда не выполнюсь!');
// }, 0);

// console.log('1: Sync start', timestemp());

// setTimeout(() => {
//     console.log('6: setTimeout', timestemp());

//     process.nextTick(() => {
//         console.log('7: nextTick in setTimeout', timestemp());
//     });

//     Promise.resolve().then(() => {
//         console.log('8: Promise in setTimeout', timestemp());
//     });
// }, 0);

// setImmediate(() => {
//     console.log('9: setImmediate', timestemp());
// });

// Promise.resolve()
//     .then(() => {
//         console.log('3: Promise 1', timestemp());
//         return Promise.resolve();
//     })
//     .then(() => {
//         console.log('4: Promise 2', timestemp());
//     });

// process.nextTick(() => {
//     console.log('2: nextTick 1', timestemp());

//     process.nextTick(() => {
//         console.log('5: nextTick nested', timestemp());
//     });
// });

// console.log('10: Sync end', timestemp());

// setImmediate(() => {
//     console.log('Immediate 1', timestemp());

//     setImmediate(() => {
//         console.log('Immediate 3 (next iteration)', timestemp());
//     });
// });

// setImmediate(() => {
//     console.log('Immediate 2', timestemp());
// });



console.log("start", timestemp());

setTimeout(() => {
  console.log("6: setTimeout", timestemp());

  process.nextTick(() => {
    console.log("7: nextTick in setTimeout", timestemp());
  });

  Promise.resolve().then(() => {
    console.log("8: Promise in setTimeout", timestemp());
  });
}, 0);

setImmediate(() => {
  console.log("9: setImmediate", timestemp());
});

Promise.resolve()
  .then(() => {
    console.log("3: Promise 1", timestemp());
    return Promise.resolve();
  })
  .then(() => {
    console.log("4: Promise 2", timestemp());
  });

process.nextTick(() => {
  console.log("2: nextTick 1", timestemp());

  process.nextTick(() => {
    console.log("5: nextTick nested", timestemp());
  });
});

fs.writeFile("./test.txt", "node.js for my dear guys from 1-23-7 group", () => {
  console.log("file are created");
});

console.log("10: Sync end", timestemp());

setImmediate(() => {
  console.log("Immediate 1", timestemp());

  setImmediate(() => {
    console.log("Immediate 3 (next iteration)", timestemp());
  });
});

setImmediate(() => {
  console.log("Immediate 2", timestemp());
});

dns.lookup("google.com", (err, adress, family) => {
  console.log("dns google:", adress, timestemp());
  Promise.resolve().then(() => console.log("promise dns", timestemp()));
});
