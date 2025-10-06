function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

const myName = 'Elovset'

// Экспорт объекта с функциями
module.exports = {
  add,
  subtract,
  myName
};

// Или экспорт одной функции
// module.exports = add;


// module.exports.add = add
// module.exports.subtract = subtract
// module.exports.myName = myName




// module.exports = add
// module.exports = subtract
