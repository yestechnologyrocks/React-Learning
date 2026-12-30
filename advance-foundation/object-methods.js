const projectStatusCounter = {
  planned: 2,
  "In Progress": 5,
  completed: 3,
};

// Object.keys() method returns an array of a given object's own enumerable property names
const projectStatusKeys = Object.keys(projectStatusCounter);
console.log(projectStatusKeys); // Output: ['planned', 'In Progress', 'completed']

// Object.values() method returns an array of a given object's own enumerable property values
const projectStatusValues = Object.values(projectStatusCounter);
console.log(projectStatusValues); // Output: [2, 5, 3]

// Object.entries() method returns an array of a given object's own enumerable string-keyed property [key, value] pairs
const projectStatusEntries = Object.entries(projectStatusCounter);
console.log(projectStatusEntries); // Output: [['planned', 2], ['In Progress', 5], ['completed', 3]]

// Object.fromEntries() method creates a new object from an array of key-value pairs
const projectStatus = Object.fromEntries(
  Object.entries(projectStatusCounter).map(([key, value]) => [
    key,
    `${value} projects`,
  ])
);
console.log(projectStatus); // Output: { planned: '2 projects', 'In Progress': '5 projects', completed: '3 projects' }

// Object.entries(object)       // object → pairs
// Object.fromEntries(pairs)    // pairs → object

// Computed property names allow you to use an expression in brackets [] as the property name when creating an object literal.

const fieldName = "email";
const formValues = {
  name: "John Doe",
  [fieldName]: "john@gmail.com",
};

console.log(formValues); // { name: 'John Doe', email: 'john@gmail.com' }

// ****************** Student homework *******************************

// Use Object.entries to render a simple settings table.

const settingTable = {
  theme: "Dark",
  notifications: true,
  language: "English",
  autoSave: false
}

const settingTableEntries = Object.entries(settingTable);
console.log(settingTableEntries);