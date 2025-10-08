import fs from "fs";
import { stdin } from "process";
import { Transform } from "stream";
// process.stdin.pipe(process.stdout)

// const filePath = './files/stdin-dump.txt'
// const writeStream = fs.createWriteStream(filePath)

// stdin.pipe(writeStream)

// const upperCaseStream = new stream.Transform({
const upperCaseStream = new Transform({
  transform: function (chunk, encoding, callback) {
    const uppercase = chunk.toString().toUpperCase()
    // console.log(uppercase);
    callback(null, uppercase);
  },
});

// transform revers sentence
const reverseStream = new Transform({
  transform(chuck, encoding, callback) {
    const arrayChars = chuck.toString().split("")
    const lastChar = arrayChars.pop()
    const reverse = arrayChars.reverse().concat(lastChar).join("");
    callback(null, reverse);
  },
});

stdin.pipe(upperCaseStream).pipe(reverseStream).pipe(process.stdout);
