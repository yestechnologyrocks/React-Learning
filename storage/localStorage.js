// LocalStorage is a convenient interface for storing and retrieving data in the browser's local storage.
// This will keep the data after the browser is closed.

const preferences = {
  theme: "light",
  showCompletedTasks: true,
};

localStorage.setItem("preferences", JSON.stringify(preferences));

const storedPreferences = localStorage.getItem("preferences");
if (storedPreferences) {
  const parsedPreferences = JSON.parse(storedPreferences);
  console.log(parsedPreferences); // Output: { theme: 'light', showCompletedTasks: true }
} else {
  console.log("No preferences found in local storage.");
}

localStorage.removeItem("preferences");
