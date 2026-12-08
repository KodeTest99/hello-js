function helloWorld() {
  const message = "Hello, World!";
  console.log(message);
  return message;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = helloWorld;
}

if (typeof require !== "undefined" && require.main === module) {
  helloWorld();
}

if (typeof window !== "undefined") {
  window.addEventListener("DOMContentLoaded", () => {
    const heading = document.getElementById("message");
    if (heading) heading.textContent = helloWorld();
  });
}
