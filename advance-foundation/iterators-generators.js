function* onboardingSteps(employeeName) {
  // If employee  onboarding to the company then he follows like
  // 1) Complete his profile
  // 2) Read company policies
  // 3) Meet his manager
  // 4) Start his first task

  yield `${employeeName} is completing his profile`;
  yield `${employeeName} is reading company policies`;
  yield `${employeeName} is meeting his manager`;
  yield `${employeeName} is starting his first task`;
}

// const steps = onboardingSteps("John Doe");

// console.log(steps.next().value);

// Why this is useful:
// - The application does not need to process every step immediately.
// - It remembers where the employee/ process currently is.
// - It can pause after each step.
// - It can continue later from the next step.

//  *******************  Student homework  ***************************

// Write a generator that yields three onboarding steps for students in school.

function* onboardingSteps (students) {
  // 1) pre-arrival setup
  // 2) orientation and social connection
  // 3) Early check-ins and handoffs

    yield `${students} Pre-arrival setup(paperwork, tech and expectations)`;
    yield `${students} Orientation and social connection`;
    yield `${students} Early check-ins and handoffs`;
}

const boardingsteps = onboardingSteps("Sheha");

console.log(boardingsteps.next().value);
console.log(boardingsteps.next().value);
console.log(boardingsteps.next().value);