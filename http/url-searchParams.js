// URL: http //localhost:8080/about-us?search=tv&status=unsold&page=2
const url = new URL(
  "http://localhost:8080/about-us?search=tv&status=unsold&page=2",
);
console.log(url);
url.searchParams.set("search", "laptop");

const search = url.searchParams.get("search");
const status = url.searchParams.get("status");
const page = url.searchParams.get("page");

console.log(search); // Output: laptop
console.log(status); // Output: unsold
console.log(page); // Output: 2
