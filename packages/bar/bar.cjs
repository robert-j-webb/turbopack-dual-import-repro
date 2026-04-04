const b = require("foo");

function runCode(append) {
  console.log("running bar.cjs ", append);
  b.runCode("from bar.cjs");
}

exports.runCode = runCode;
