// GET, POST, PUT, PATCH and DELETE
// CRUD Create Read Update and Delete

// Method POST: Send a data to the endpoint(Create)

async function getPostsFromServer() {
  // Code API
  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: {
      key: "Testkey1234",
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      expenseTitle: "Dummy Expense",
      amount: 200,
      date: new Date(),
      category: "Food",
    }),
  });
  // JS will Wait till we get date
  const posts = await response.json();
  return posts;
}

// Method PATCH: Send the updated data to the endpoint(Update)

async function getPostsFromServer() {
  // Code API
  const response = await fetch("/api/tasks/101", {
    method: "PATCH",
    headers: {
      key: "Testkey1234",
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      id: 101,
      expenseTitle: "Updated Dummy Expense",
    }),
  });
  // JS will Wait till we get date
  const posts = await response.json();
  return posts;
}

// Method PUT: Replace all the data but with some id which will uniquely defines that row. You will have id and all the form data in this method
async function getPostsFromServer() {
  // Code API
  const response = await fetch("/api/tasks/101", {
    method: "PUT",
    headers: {
      key: "Testkey1234",
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      id: 101,
      expenseTitle: "New Dummy Expense",
      amount: 2000,
      date: new Date(),
      category: "Food",
    }),
  });
  // JS will Wait till we get date
  const posts = await response.json();
  return posts;
}

// Method DELETE: Delete the data of the endpoint(DELETE)

async function getPostsFromServer() {
  // Code API
  const response = await fetch("/api/tasks/101", {
    method: "DELETE",
    headers: {
      key: "Testkey1234",
      "Content-Type": "application/json",
    },
  });
  // JS will Wait till we get date
  const posts = await response.json();
  return posts;
}

// GET READ
async function getPostsFromServer() {
  // Code API
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/post?userId=10",
  );
  // JS will Wait till we get date
  const posts = await response.json();
  return posts;
}

// - method says what action the request performs. Here, POST creates a task.
// - headers provide information about the request.
// - Content-Type: application/json tells the server the request body is JSON.
// - body contains the data being sent.
// - JSON.stringify() converts the JavaScript object into JSON text for transmission.

// Dummy server swagger: https://petstore.swagger.io/#/pet/updatePetWithForm

// HomeWork
// Design a expense request.
// GET: /api/expenses/
// POST:
// PUT:
// DELETE
