// A Map() is similar to a plain object, except its keys are not limited to string
// or symbols-Objects functions and Numbers can all be keys.

const employee = [
  { id: 1, name: "John", skills: ["JavaScript", "React"] },
  { id: 2, name: "Jane", skills: ["Python", "Django"] },
];

const employeeSkillsMap = new Map();

employeeSkillsMap.set(1, { name: "John", skills: ["JavaScript", "React"] });
employeeSkillsMap.set(2, { name: "Jane", skills: ["Python", "Django"] });
employeeSkillsMap.set(3, { name: "John", skills: ["JavaScript", "React"] });

// console.log(employee);
// console.log(employeeSkillsMap);

// console.log(employeeSkillsMap.get(1)); // Output: { name: 'John', skills: [ 'JavaScript', 'React' ] }

// console.log(employeeSkillsMap.has(6)); // Output: true

// console.log(employeeSkillsMap.size); // Output: 2

// employeeSkillsMap.delete(2);
// console.log(employeeSkillsMap.size); // Output: 2

// console.log(employeeSkillsMap);

// *********************** Student homework ***********************

// Group task titles by status using a Map.

const tasks = [
  { id: 1, title: "Set up repo", status: "done" },
  { id: 2, title: "Build form", status: "in-progress" },
  { id: 3, title: "Add validation", status: "todo" },
  { id: 4, title: "Write tests", status: "done" },
];

const taskTitleByStatus = new Map();

taskTitleByStatus.set(2, {  title: "Write tests", status: "done"  });
taskTitleByStatus.set(3, {  title: "Add validation", status: "todo"  });
taskTitleByStatus.set(1, {  title: "Set up repo", status: "done"  });

console.log(taskTitleByStatus);

// Write a two- to four-sentence explanation of the concept in your own words.

// Map refers to two distinct built-in fetures:
// 1. the Array.prototype.map() method for transforming arrays
// 2. the Map object for storing key-value pairs.

// Map allows keys of any data type (including objects, functions, and numbers) 
// & remember the original insertion order.

// Common Methods & Properties:• new Map() creates a new Map.
// .set(key, value) adds or updates an entry.
// .get(key) retrieves a value by its key.
// .has(key) returns true if the key exists.
// .delete(key) removes an entry.
// .size returns the total number of entries.