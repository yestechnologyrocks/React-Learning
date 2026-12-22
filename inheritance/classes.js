class Employee {
  #salary;
  name;
  role;
  constructor(name, salary, role) {
    this.name = name;
    this.role = role;
  }

  getSummary() {
    return `Employee Name: ${this.name} and I am ${this.role}`;
  }

  canAccessDashboard() {
    return this.role === "Manager";
  }
}

class Manager extends Employee {
  constructor(name, salary, role) {
    super(name, salary, "Manager");
  }

  canAccessDashboard() {
    return `Employee Name: ${this.name} and I am ${this.role}`;
  }
}

const manager = new Manager("John Doe", 50000);

console.log(manager.getSummary()); // Employee Name: John Doe and I am Manager

const manager1 = new Manager("Jane Smith", 60000);
console.log(manager1.getSummary()); // Employee Name: Jane Smith and I am Manager

const manager2 = new Manager("Alice Johnson", 70000);
console.log(manager2.getSummary()); // Employee Name: Alice Johnson and I am Manager

// Prototype in classes
// manager
//    ↓
// Manager.prototype
//    ├── canAccessDashboard()
//    ↓
// Employee.prototype
//    ├── name
//    ├── role
//    ├── getSummary()
//    ↓
// Object.prototype

console.log(manager instanceof null); // true

// Student homework
// Create a parent class called as Animal and a child class called Dog.
// The Animal class should have properties like name and species, and a method called makeSound that returns a generic sound.
// The Dog class should inherit from the Animal class and override the makeSound method to return a barking sound.
// Create a class called as Cat that also inherits from the Animal class and overrides the makeSound method to return a meowing sound.
// Write a two- to four-sentence explanation of the concept in your own words.
