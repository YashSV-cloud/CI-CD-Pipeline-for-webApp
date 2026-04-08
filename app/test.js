console.log("Running tests...");

// simple test
const result = 2 + 2;
if (result !== 4) {
  throw new Error("Test Failed");
}

console.log("All tests passed ✅");