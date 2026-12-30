//A set() is a list-like collection where value only occure once.

const employeeSkills = new Set();
employeeSkills.add("JavaScript");
employeeSkills.add("React");
employeeSkills.add(10);
employeeSkills.add("JavaScript");
employeeSkills.add({
  name: "John",
  role: "Software Engineer",
});

// console.log(employeeSkills);

// console.log(employeeSkills.has("React")); // Output: true

const employees = [
  { name: "John", skills: ["JavaScript", "React"] },
  { name: "Jane", skills: ["Python", "Django"] },
  { name: "Bob", skills: ["JavaScript", "Spring"] },
];

const uniqueSkills = new Set();
employees.forEach((employee) => {
  employee.skills.forEach((skill) => uniqueSkills.add(skill));
});

// console.log(uniqueSkills); // Output: Set { 'JavaScript', 'React', 'Python', 'Django', 'Spring' }

const A = new Set();
A.add(1);
A.add(2);
A.add(3);
const B = new Set();
B.add(3);
B.add(4);
B.add(5);

// Union of A and B

console.log(A.union(B)); // Output: Set { 1, 2, 3, 4, 5 }

// Intersection of A and B
console.log(A.intersection(B));



// ***************** Student homework ***********************

// Remove duplicate skill names from an array using Set.

const students = [
  { name: "Neha", skills: ["JavaScript", "React"] },
  { name: "Snehal", skills: ["Python", "Node"] },
  { name: "divya", skills: ["React", "Spring"] },
];

const uniqueSkill = new Set();
students.forEach((students) => {
  students.skills.forEach((skill) => uniqueSkill.add(skill));
});

console.log(uniqueSkill);

// Write a two- to four-sentence explanation of the concept in your own words.

// Set is a built-in collection that stores unique values of any type.
// Automatically ignoring while preserving insertion order.

// Methods and Properties

// add(value): Appends new element to the Set and returns the Set object itself.

// has(value): Returns a boolean(true or false) indicating whether the value exists in the Set.

// delete(value): Removes the specified element and returns true if it existed.

// clear(): Removes all elements from the Set.

// size : A property (not a method) that returns the total count of unique items.


// students.add('Angular');     
// students.add('Javascript');      // Ignored, already exists
// students.has('React');     // true
// students.delete('Node');   // true
// console.log(students.size);