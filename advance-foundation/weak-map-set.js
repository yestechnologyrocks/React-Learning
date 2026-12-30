// Weak map mark temporary stores the UI metadata for an employee object.
// The employee object is used as the key in the weak map, and the UI metadata is stored as the value.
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

// **************** Student homework ******************

// Write a Weak set and WeakMap for 3 students onboarding in school.
// WeakSet to track onboarding status
// WeakMap to store private metadata 

let student1 = {id:1001, name: "Siddhi"};
let student2 = {id:1002, name: "Riddhi"};
let student3 = {id:1003, name: "Sneha"};

const onboardedStudents = new WeakSet();

onboardedStudents.add(student1);
onboardedStudents.add(student2);

const onboardingDetails = new WeakMap();

onboardingDetails.set(student1, { step: "Completed", assignedClass: "10-A" });
onboardingDetails.set(student2, { step: "Completed", assignedClass: "10-B" });
onboardingDetails.set(student3, { step: "Document Verification", assignedClass: "Pending" })

console.log(onboardedStudents.has(student1));
console.log(onboardedStudents.has(student3));

console.log(onboardingDetails.get(student2));
console.log(onboardingDetails.get(student3));


student1 = null;


// WeakSet: Acts like a checklist. It only stores the student objects themselves to 
// answer a simple boolean question: "Is this student onboarded?" (.has()).

// WeakMap: Acts like a hidden profile folder. It maps each student object to an extra 
// data object containing their current onboarding step and assigned class (.get()).
