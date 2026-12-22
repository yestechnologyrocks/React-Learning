const internalEmployeeId = Symbol("internalEmployeeId");
const internalEmployeeId1 = Symbol("internalEmployeeId");

const employee = {
  name: "John",
  role: "Software Engineer",
  [internalEmployeeId]: 12345,
};

console.log(employee.name); // Output: John
console.log(employee[internalEmployeeId]); // Output: 12345
const employee1 = {
  name: "John",
  role: "Tester",
  [internalEmployeeId1]: 12345,
};
console.log(employee1.name); // Output: John
console.log(employee1[internalEmployeeId]); // Output: 12345

if (employee[internalEmployeeId] === employee1[internalEmployeeId]) {
  console.log("Both employees have the same internal ID.");
}

// ----------------

const count = 10;

const transactionIdInUPI = 9007199254740993n;

const nextTransactionIdInUPI = transactionIdInUPI + 1n;
console.log(nextTransactionIdInUPI); // Output: 9007199254740994n

const number = BigInt(9007199254740993);
console.log(number); // Output: 9007199254740993n

const total = transactionIdInUPI + BigInt(count);
console.log(total); // Output: 9007199254741003n
