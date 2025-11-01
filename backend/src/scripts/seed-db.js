const argon2 = require("argon2");

(async () => {
  const pwd = process.argv[2];
  if (!pwd) {
    console.error("Err");
    process.exit(1);
  }
  const hash = await argon2.hash(pwd, { type: argon2.argon2id });
  console.log(hash);
})();
