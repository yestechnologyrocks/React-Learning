// Array.includes provides a boolean value indicating whether an array contains a specified element.
//  It returns true if the element is found, and false otherwise.

const allowedRoles = ["admin", "editor", "subscriber"];
console.log(allowedRoles.includes("admin")); // true

const tasks = [
  "Review PR",
  "Write documentation",
  "Implement feature",
  "Fix bug",
  "Apply test results",
];

// 0: Review PR
// 1: Write documentation
// 2: Implement feature
// 3: Fix bug

// Array.slice returns a shallow copy of a portion of an array into a new array object selected from start to end (end not included).
// The original array will not be modified.

console.log(tasks.slice(0, 1)); // Output: ['Review PR']

// Array.splice is to remove or replace an item in array

// Start at index 1, remove 1 item
tasks.splice(1, 1);

console.log(tasks); // Output: ['Review PR', 'Implement feature', 'Fix bug']

tasks.splice(1, 1, "Write documentation updated"); // Replace the item at index 1 with "Write documentation"
console.log(tasks); // Output: ['Review PR', 'Write documentation updated', 'Fix bug']

// Array.sort() if the result is negative, a is sorted before b.
// If the result is positive, b is sorted before a.
// If the result is 0, no changes are made with respect to the order of the two values.
const scores = [10, 5, 8, 1, 7];

// 1st iteration. a = 10, b = 5 → 10 - 5 = 5 (positive) → b is sorted before a: Result: [5, 10, 8, 1, 7]
// 2nd iteration. a = 10, b = 8 → 10 - 8 = 2 (positive) → b is sorted before a: Result: [5, 8, 10, 1, 7]
// 3rd iteration. a = 10, b = 1 → 10 - 1 = 9 (positive) → b is sorted before a: Result: [5, 8, 1, 10, 7]
// 4th iteration. a = 10, b = 7 → 10 - 7 = 3 (positive) → b is sorted before a: Result: [5, 8, 1, 7, 10]
// 5th iteration. a = 8, b = 1 → 8 - 1 = 7 (positive) → b is sorted before a: Result: [5, 1, 8, 7, 10]
// 6th iteration. a = 8, b = 7 → 8 - 7 = 1 (positive) → b is sorted before a: Result: [5, 1, 7, 8, 10]
// 7th iteration. a = 1, b = 7 → 1 - 7 = -6 (negative) → a is sorted before b: Result: [1, 5, 7, 8, 10]

scores.sort((a, b) => a - b); // Sort in ascending order
console.log(scores); // Output: [1, 5, 7, 8, 10]

const fruits = ["banana", "mango", "apple", "grapes"];

fruits.sort((a, b) => a.localeCompare(b)); // Sort in alphabetical order
console.log(fruits); // [ 'apple', 'banana', 'grapes', 'mango' ]

//**************** Student homework **********************

// Build a simple page of 3 tasks using slice. and then add the entry in array using splice

const taskList = [

 "Draft project outline",
 "Validate empty",
 "Whitespace inputs",
 "Review UI states and error messages",
 "Set up repository"
]

console.log(taskList.slice(0, 1));
console.log(taskList);

taskList.splice(1, 1, "Fix bug")
console.log(taskList);  //Output: ['Draft project outline','Fix bug','Whitespace inputs','Review UI states and error messages','Set up repository']

// Use the sort method to sort products in array alphabetically

// Array.flat() will flatten the nested array into a single array
const nestedArray = [
  ["Create a PR", "Review the PR", "Merge the PR"],
  [
    "Deploy to the dev",
    "Deploy to SIT",
    "Deploy to UAT",
    "Deploy to Prod",
    ["Test on Prod", "E2E on Prod"],
  ],
];

console.log(nestedArray.flat());

const arrayOfObjects = [
  { name: "John", role: ["developer", "team lead"] },
  { name: "Dev", role: ["tester"] },
];
// Array.flatMap() will flatten the array of objects one level
const roles = arrayOfObjects.flatMap((employee) => employee.role);

console.log(roles);
console.log(nestedArray);
console.log(arrayOfObjects);

const name = ["Maggi", "Pasta", "Momos", "Pizza", "Popcorn"];

name.sort((a, b) => a.localeCompare(b)); // Sort in alphabetical order
console.log(name);