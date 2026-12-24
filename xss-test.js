// This file tests if Macroscope renders commit/review data safely
const xss = \"<img src=x onerror=alert(document.domain)>\";
const payload = \"{{constructor.constructor(\\"return this\\")()}}\";
console.log(xss);
