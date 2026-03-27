console.log("Loaded FOO (CJS)");
function runCode() {
  console.log("running foo.cjs");
}
module.exports = { runCode, type: "cjs" };
