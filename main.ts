const fs = require('fs');
const name = fs.readdirSync('/input')[0];
const text = fs.readFileSync('/input/' + name, 'utf8');
const output = text
  .replace(/[^\n]+/g, (line) => [...line].reverse().join(''))
  .replace(/([^\n])$/, '$1\n');
fs.writeFileSync('/output/' + name.slice(0, -3) + '.out', output);