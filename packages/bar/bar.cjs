const b = require("foo");

function runCode() {
  console.log("running bar.cjs");
  b.runCode();
}
console.log("Bar got foo:", b);

exports.default = runCode;
