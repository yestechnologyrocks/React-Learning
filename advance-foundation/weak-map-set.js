// Weak map mark temporary stores the UI metadata for an employee object.
//  The employee object is used as the key in the weak map, and the UI metadata is stored as the value.
// This allows the UI metadata to be garbage(clean) collected when the employee object is no longer referenced elsewhere in the code.
const employee = {
  name: "John",
  role: "Software Engineer",
};

const employeeUiMetadata = new WeakMap();
employeeUiMetadata.set(employee, {
  isSelected: true,
  lastOpenedAt: new Date(),
});

console.log(employee);
console.log(employeeUiMetadata.get(employee)); // Output: { isSelected: true, lastOpenedAt: ... }

//  Weak Set

const processedTasks = new WeakSet();

function processedTask(task) {
  if (processedTasks.has(task)) {
    console.log(`Task with id ${task.id} has already been processed.`);
  } else {
    processedTasks.add(task);
    console.log(`Processing task with id ${task.id}: ${task.description}`);
  }
}

const task = {
  id: 1,
  description: "Complete onboarding",
};

const task1 = {
  id: 2,
  description: "Start the assignment",
};

processedTask(task); // Output: Processing task with id 1: Complete onboarding
processedTask(task);

// Student homework
// Write a Weak set and WeakMap for 3 students onboarding in school.
