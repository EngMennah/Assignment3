const fs = require("fs");
 
const readStream = fs.createReadStream("./big.txt");
 
readStream.on("data", (chunk) => {
  console.log("Chunk received:");
  console.log(chunk.toString());
});
 
readStream.on("end", () => {
  console.log("Finished reading file.");
});
 
readStream.on("error", (err) => {
  console.error("Error reading file:", err.message);
});