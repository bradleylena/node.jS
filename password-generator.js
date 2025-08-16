const generator = require("generate-password");

function createPassword() {
  const password = generator.generate({
    length: 12,
    numbers: true,
    symbols: true,
    uppercase: true,
    lowercase: true,
  });
  console.log("Generated password:", password);
}

createPassword();
