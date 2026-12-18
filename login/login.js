// Demo only: hard-coded credentials, not real authentication.
const DEMO_USER = { username: 'demo', password: 'password123' };

const form = document.getElementById('login-form');
const username = document.getElementById('username');
const password = document.getElementById('password');
const formError = document.getElementById('form-error');
const welcome = document.getElementById('welcome');

function showFieldError(input, message) {
  document.getElementById(input.id + '-error').hidden = !message;
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formError.hidden = true;

  const user = username.value.trim();
  const pass = password.value;
  showFieldError(username, !user);
  showFieldError(password, !pass);
  if (!user || !pass) return;

  if (user === DEMO_USER.username && pass === DEMO_USER.password) {
    form.hidden = true;
    welcome.textContent = 'Welcome, ' + user;
    welcome.hidden = false;
  } else {
    formError.hidden = false;
  }
});
