// Demo only: hard-coded sample user, not real authentication.
const SAMPLE_USER = { username: 'demo', password: 'password123' };

const form = document.getElementById('login-form');
const success = document.getElementById('success');

function setError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const username = form.username.value.trim();
  const password = form.password.value;

  setError('username-error', username ? '' : 'Enter your username');
  setError('password-error', password ? '' : 'Enter your password');
  setError('form-error', '');
  if (!username || !password) return;

  if (username === SAMPLE_USER.username && password === SAMPLE_USER.password) {
    document.getElementById('welcome').textContent = 'Welcome, ' + username;
    form.hidden = true;
    success.hidden = false;
  } else {
    setError('form-error', 'Invalid username or password');
  }
});
