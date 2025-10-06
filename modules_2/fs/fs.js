// const fs = require('fs');

// sync

// const data = fs.readFileSync('file.txt', 'utf8');
// fs.writeFileSync('output.txt', 'Привет, мир!');


// async

// fs.readFile('./file.txt', 'utf8', (err, data) => {
//   if (err) {
//     console.error('Ошибка чтения:', err);
//     return;
//   }
//   console.log('Содержимое:', data);
// });

// // Запись файла асинхронно
// fs.writeFile('file.txt', 'Данные для записи', (err) => {
//   if (err) {
//     console.error('Ошибка записи:', err);
//     return;
//   }
//   console.log('Файл успешно записан');
// });


// fs.mkdirSync("newFolder")

// if (fs.existsSync('files.txt')) {
//   console.log('Файл существует');
// } else {
//   console.log('Файла нету');
// }

// fs.rmdirSync('newFolder');


// const stats = fs.statSync('file.txt');
// console.log('Размер:', stats.size);
// console.log('Это файл?', stats.isFile());
// console.log('Это директория?', stats.isDirectory());
// console.log('Время создания:', stats.birthtime);


// function log(message) {
//   const timestamp = performance.now()
//   const logMessage = `[${timestamp}] ${message}\n`;
  
//   fs.appendFile('app.txt', logMessage, (err) => {
//     if (err) console.error('Ошибка логирования:', err);
//   });
// }

// log('Приложение запущено');
// log('Пользователь вошел в систему');

const fs = require('fs').promises

async function copyFile(source, destination) {
  try {
    const data = await fs.readFile(source);
    await fs.appendFile(destination, data);
    console.log('Файл скопирован успешно');
  } catch (err) {
    console.error('Ошибка копирования:', err);
  }
}

copyFile('app.txt', 'destination.txt');

