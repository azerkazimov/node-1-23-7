import fs from 'fs'
import zlib from 'zlib'

const filePath = './files/third.txt'
const zipfile = './files/large-file.txt.gz'
const copyFile = './files/large-file-copy.txt'

// Сжатие файла
function compressFile(inputFile, outputFile) {
  const gzip = zlib.createGzip();
  const source = fs.createReadStream(inputFile);
  const destination = fs.createWriteStream(outputFile);

  source
    .pipe(gzip)
    .pipe(destination)
    .on('finish', () => {
      console.log('Файл успешно сжат');
    })
    .on('error', (err) => {
      console.error('Ошибка сжатия:', err);
    });
}

// Распаковка файла
function decompressFile(inputFile, outputFile) {
  const gunzip = zlib.createGunzip();
  const source = fs.createReadStream(inputFile);
  const destination = fs.createWriteStream(outputFile);

  source
    .pipe(gunzip)
    .pipe(destination)
    .on('finish', () => {
      console.log('Файл успешно распакован');
    });
}

// compressFile(filePath, zipfile);
decompressFile(zipfile, copyFile)