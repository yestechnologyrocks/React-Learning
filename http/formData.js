const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  try {
    for (const [key, value] of formData.entries()) {
      console.log(`${key}: ${value}`);
    }
    const response = await fetch("/api/tasks", {
      method: "POST",
      body: formData,
    });

    form.reset();
  } catch (error) {
    console.error("Error submitting form data:", error);
  }
});
