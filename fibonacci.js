

setTimeout(() => {
  console.log("start");
}, 100);

// 0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55 ....

// [23,2323,2323,2323,2323,[2323,23], [3232,323]] FlatMap()

const cashe = new Map();

function fib(n) {
  //   if (n <= 1) return n;
  //   return fib(n - 1) + fib(n - 2);

  return new Promise((resolve, reject) => {
    if (n <= 1) return resolve(n);
    // Promise.all([fib(n - 1), fib(n - 2)]).then(([fib1, fib2]) =>
    //   resolve(fib1 + fib2)
    // );
    // setImmediate(() =>
    //   Promise.all([fib(n - 1), fib(n - 2)]).then(([fib1, fib2]) =>
    //     resolve(fib1 + fib2)
    //   )
    // );
    setImmediate(() =>
      fib(n - 1).then((fib1) =>
        fib(n - 2).then((fib2) => {
          cashe.has(n, fib1 + fib2);
          resolve(fib1 + fib2);
        })
      )
    );
  });
}
// fib(30).then((res) => console.log(res));

function fibonacci(n){
    if (n<=1) return n
    let fib1 = 0
    let fib2 = 1
    let sum

    for(let i=1; i<n; i++){
        sum = fib1+fib2
        fib1=fib2
        fib2 = sum
    }
    return sum
}

console.log(fibonacci(50));


console.log("program end");
