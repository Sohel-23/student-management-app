const test = require("node:test");
const assert = require("node:assert/strict");

const { validateStudent } = require("../src/validation");

test("Valid student details should pass", () => {
    assert.equal(
        validateStudent(
            "Rahul Sharma",
            "rahul@example.com",
            "AWS"
        ),
        true
    );
});

test("Invalid email should fail", () => {
    assert.equal(
        validateStudent(
            "Rahul Sharma",
            "invalid-email",
            "AWS"
        ),
        false
    );
});

test("Empty student name should fail", () => {
    assert.equal(
        validateStudent(
            "",
            "rahul@example.com",
            "AWS"
        ),
        false
    );
});
