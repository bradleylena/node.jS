// file-system.js
const fs = require("fs");

// 1. Write a file
fs.writeFileSync("welcome.txt", "Hello Node");

// 2. Read the file
fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log("File content:", data);
});
