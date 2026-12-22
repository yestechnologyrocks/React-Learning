// const employee1 = {
//   name: "John Doe",
//   introduce() {
//     return `Hello, my name is ${this.name}`;
//   },
// };
// const employee2 = {
//   name: "Jane Smith",
//   introduce() {
//     return `Hello, my name is ${this.name}`;
//   },
// };

const employeeMethods = {
  salary: 0,
  introduce() {
    return `Hello, my name is ${this.name}`;
  },
  canViewDashboard() {
    return this.role === "Manager";
  },
};

const employee1 = Object.create(employeeMethods);
employee1.name = "John Doe";
employee1.role = "Developer";

console.log(employee1.introduce()); // Hello, my name is John Doe
console.log(employee1.salary);

console.log(employee1.hasOwnProperty("name")); // false
console.log(Object.hasOwn(employee1, "name")); // false
// employee
// ├── name: "John Doe"
// ├── role: "Developer"
// └── prototype ─────► employeeMethods
//                      ├── introduce()
//                      └── canViewDashboard()

//  Hello my name is John, and I am a developer
employee1.introduce = function () {
  return `Hello, my name is ${this.name}, and I am a ${this.role}`;
};
console.log(employee1.introduce()); // Hello, my name is John Doe, and I am a Developer
// employee
// ├── name: "John Doe"
// ├── role: "Developer"
// ├── introduce()
// └── prototype ─────► employeeMethods
//                      ├── introduce()
//                      └── canViewDashboard()
