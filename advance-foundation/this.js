
const employee = {
  name: "John",
  introduce: function () {
    return `Hello, my name is ${this.name}`;
  },
};

// console.log(employee.introduce());

const employeeWithArrowFunction = {
  name: "John",
  introduce: function () {
    setTimeout(() => {
      // console.log(`Inside settimeout: Hello, my name is ${this.name}`);
    }, 1000);
  },
};

// Event loop has the global this when the SetTimeout will be executed. Then this will be the
// dom object(global scope) and it will not contain name property.
// console.log(employeeWithArrowFunction.introduce());

//** imprtant for interview perpose */
// for (var count = 1; count <= 5; count++) {
//   setTimeout(function () {
//     console.log(count);
//   }, 1000);
// }

// for (let count2 = 1; count2 <= 5; count2++) {
//   setTimeout(function () {
//     console.log(count2);
//   }, 1000);
// }

//**************** Student homework ******************

// Create a regular object method and an arrow callback inside it.

const student = {
  class: "Tenth",
  introduce: function () {
    return `Hello, my class is ${this.class}`;
  },
};

console.log(student.introduce());

const studentWithArrowFunction = {
  class: "Tenth",
  introduce: function () {
    setTimeout(() => {
      console.log(`Inside settimeout: Hello, my class is ${this.class}`);
    }, 1000);
  },
};

console.log(studentWithArrowFunction.introduce());
