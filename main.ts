import fs from "fs";
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
fs.writeFileSync("/output/" + file.replace(".in", ".out"), text.replace(/[^\n]+/g, (line) => [...line].reverse().join("")).replace(/([^\n])$/, "$1\n"));
