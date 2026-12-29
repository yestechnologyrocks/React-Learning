const john = {
  name: "John",
};
const anita = {
  name: "Anita",
};
function introduce(role, punctuation) {
  console.log(`Hello, my name is ${this.name} and I am ${role}${punctuation}`);
}
introduce();
// call() is the function which will call/execute the named function immediately along with the custom object(this) and multiple arguments
// can be passed along
introduce.call(john, "Developer", "&");
introduce.call(anita, "Tester", "!");

// apply() is the function which will call/execute the named function immediately along with the custom object(this) and multiple arguments
// can be passed along as an array

introduce.apply(john, ["Developer", "&"]);
introduce.apply(anita, ["Tester", "!"]);

// bind() it will create a function and calls it later

const introduceJohn = introduce.bind(john, "Developer");

introduceJohn("!");

// Student homework
// Write a sentence distinguishing real life example in JS where the call, apply and bind in used.
