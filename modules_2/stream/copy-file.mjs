import fs from "fs";

const fileName = "./files/second.txt";
const copyFile = "./files/second-copy.txt";

// CreateReadStrem => CreateWriteStream
const readStream = fs.createReadStream(fileName);
const writeStream = fs.createWriteStream(copyFile);

readStream.pipe(writeStream);

readStream.on("error", () => {
  console.log("Read file system error");
});
readStream.on("end", () => {
  console.log("Read file system ended");
});
writeStream.on("close", () => {
  console.log("File was copied");
});
writeStream.on("finish", () => {
  console.log("Write stream ended");
});
