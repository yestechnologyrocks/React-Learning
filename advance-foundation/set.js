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

// Student homework
// Remove duplicate skill names from an array using Set.
// Write a two- to four-sentence explanation of the concept in your own words.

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
