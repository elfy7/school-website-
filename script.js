// Basic JavaScript for Website Shkolla
console.log("JavaScript is loaded!");

document.addEventListener('DOMContentLoaded', function() {
    const heading = document.querySelector('h1');
    heading.addEventListener('click', function() {
        alert('Hello from JavaScript!');
    });
});
function shfaqLajmin() {
  document.getElementById("lajmi").innerText =
    "Regjistrimet për vitin e ri shkollor janë hapur!";
}
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;
  const error = document.getElementById("error");

  // LOGIN DEMO
  if (user === "admin" && pass === "1234") {
    window.location.href = "index.html";
  } else {
    error.innerText = "Username ose password gabim!";
  }
}
