const employee = [
  { id: 1, name: "John", skills: ["JavaScript", "React"] },
  { id: 2, name: "Jane", skills: ["Python", "Django"] },
];

const employeeSkillsMap = new Map();

employeeSkillsMap.set(1, { name: "John", skills: ["JavaScript", "React"] });
employeeSkillsMap.set(2, { name: "Jane", skills: ["Python", "Django"] });
employeeSkillsMap.set(3, { name: "John", skills: ["JavaScript", "React"] });

// console.log(employee);
console.log(employeeSkillsMap);

// console.log(employeeSkillsMap.get(1)); // Output: { name: 'John', skills: [ 'JavaScript', 'React' ] }

// console.log(employeeSkillsMap.has(6)); // Output: true

// console.log(employeeSkillsMap.size); // Output: 2

// employeeSkillsMap.delete(2);
// console.log(employeeSkillsMap.size); // Output: 2

// console.log(employeeSkillsMap);

// Student homework
// Group task titles by status using a Map.
// Write a two- to four-sentence explanation of the concept in your own words.
