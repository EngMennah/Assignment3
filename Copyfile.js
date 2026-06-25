const fs = require("fs");

const readStream = fs.createReadStream("./source.txt");
const writeStream = fs.createWriteStream("./dest.txt");

readStream.pipe(writeStream);

writeStream.on("finish", () => {
    console.log("File copied using streams");
});

readStream.on("error", (err) => {
    console.error("Error reading file:", err.message);
});

writeStream.on("error", (err) => {
    console.error("Error writing file:", err.message);
});