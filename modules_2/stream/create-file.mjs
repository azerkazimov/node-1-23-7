import fs from "fs";
import path from "path";

// console.log(process.argv)

if (!process.argv[2] || !process.argv[3]) {
  console.log("Filename and lines quantity must be supplied in arguments");
  process.exit(0);
}

console.log("Continue...");

const fileName = process.argv[2];
const lineqty = parseInt(process.argv[3]);

if (isNaN(lineqty)) {
  console.log("line quantity must be a number");
  process.exit(0);
}

const writeFile = fs.createWriteStream(path.join("./files", fileName));
console.log("start", performance.now().toFixed(2));

for (let i = 1; i <= lineqty; i++) {
  writeFile.write(
    `This is a line number ${i} in automatically generated stream \n`
  );
}

console.log("File created", performance.now().toFixed(2));

setTimeout(() => {
  console.log("timeout", performance.now().toFixed(2));
}, 0);

writeFile.end(() => {
  console.log(
    `Automatically generated file ${fileName} was created succesfully`
  );
});
