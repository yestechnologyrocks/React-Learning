// Create a parent class called as Animal and a child class called Dog.
// The Animal class should have properties like name and species, and a method called makeSound that returns a generic sound.
// The Dog class should inherit from the Animal class and o0verride the makeSound method to return a barking sound.
// Create a class called as Cat that also inherits from the Animal class and overrides the makeSound method to return a meowing sound.

class Animal {
  name;
  species;
  constructor(name, species) {
    this.name = name;
    this.species = species;
  }
  makeSound() {
    return "generic sound";
  }
}

class Dog extends Animal {
  constructor(name, species) {
    super(name, species);
  }
  makeSound() {
    return "barking sound";
  }
}
// Create Objects
const myDog = new Dog("Tommy", "Dog");

console.log(myDog.name);
console.log(myDog.species);
console.log(myDog.makeSound());

class Cat extends Animal {
  makeSound() {
    return "meowing sound";
  }
}
//Create Object
const myCat = new Cat("Kitty", "Cat");

console.log(myCat.name);
console.log(myCat.species);
console.log(myCat.makeSound());

// Write a two- to four-sentence explanation of the concept in your own words.

//1. class- Blueprint for creating objects
//2. extends- Links the child class to parent class.
//3. super- Calls the parents class's constructor
//4. Constuctor- Initializes object properties.
//5. Method Overriding- child class provides its own implementation of a parent method
//6. this- Refers to the current object
//7. new- Creates a new object from a class