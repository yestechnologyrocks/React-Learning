// sessionStorage is a convenient interface for storing and retrieving data in the browser's session storage.
// This will keep the data only for the duration of the page session (until the browser is closed).

const sessionData = {
  userId: "12345",
  isLoggedIn: true,
};

sessionStorage.setItem("sessionData", JSON.stringify(sessionData));

const storedSessionData = sessionStorage.getItem("sessionData");
if (storedSessionData) {
  const parsedSessionData = JSON.parse(storedSessionData);
  console.log(parsedSessionData); // Output: { userId: '12345', isLoggedIn: true }
} else {
  console.log("No session data found in session storage.");
}
