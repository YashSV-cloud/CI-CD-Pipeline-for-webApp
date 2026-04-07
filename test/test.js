console.log("Running tests...");

// Simple test
const sum = (a, b) => a + b;

if (sum(2, 3) !== 5) {
    console.log("Test Failed ❌");
    process.exit(1);
}

console.log("All tests passed ✅");