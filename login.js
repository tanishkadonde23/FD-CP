const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');
const signupForm = document.getElementById('signupForm');
const loginForm = document.getElementById('loginForm');

// Toggle between Sign In and Sign Up
registerBtn.addEventListener('click', () => {
  container.classList.add("active");
  animateFormInputs('loginForm');
});

loginBtn.addEventListener('click', () => {
  container.classList.remove("active");
  animateFormInputs('signupForm');
});

// Lottie animations for the logo
lottie.loadAnimation({
  container: document.getElementById('lottie-logo-signup'),
  renderer: 'svg',
  loop: true,
  autoplay: true,
  path: 'https://lottie.host/9c927c95-b286-4f40-8488-9f20e5c94d03/0d4oUfUoYV.json'
});

lottie.loadAnimation({
  container: document.getElementById('lottie-logo-login'),
  renderer: 'svg',
  loop: true,
  autoplay: true,
  path: 'https://lottie.host/9c927c95-b286-4f40-8488-9f20e5c94d03/0d4oUfUoYV.json'
});

// Handle signup
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;

  let users = JSON.parse(localStorage.getItem('users')) || [];
  const existingUser = users.find(user => user.email === email);

  if (existingUser) {
    alert("You have already registered. Please sign in.");
    container.classList.remove("active");
  } else {
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify({ name, email }));
    alert("Registration successful! Welcome to AgriAI.");
    window.location.href = 'roles.html';
  }
});

// Handle login
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  let users = JSON.parse(localStorage.getItem('users')) || [];
  const validUser = users.find(user => user.email === email && user.password === password);

  if (validUser) {
    localStorage.setItem('currentUser', JSON.stringify({ name: validUser.name, email: validUser.email }));
    alert("Login successful! Welcome back to AgriAI.");
    window.location.href = 'role.html';
  } else {
    alert("Invalid email or password. Please try again.");
  }
});

// Animate form inputs
function animateFormInputs(formId) {
  const inputs = document.querySelectorAll(`#${formId} input`);
  inputs.forEach((input, index) => {
    input.style.opacity = '0';
    input.style.transform = 'translateY(20px)';
    setTimeout(() => {
      input.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      input.style.opacity = '1';
      input.style.transform = 'translateY(0)';
    }, 100 * index + 300);
  });
}

// Initial animation for the sign-up form
document.addEventListener('DOMContentLoaded', () => {
  animateFormInputs('signupForm');
});
