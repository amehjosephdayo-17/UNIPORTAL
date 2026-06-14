document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const errorBox = document.getElementById('loginError');

  if (!email || !password) {
    errorBox.textContent = 'Please enter both email and password.';
    errorBox.classList.remove('hidden');
    return;
  }

  errorBox.classList.add('hidden');
  // TODO: Submit to backend
  // fetch('/api/login', { method: 'POST', body: JSON.stringify({ email, password }) })
  //   .then(res => res.json())
  //   .then(data => { if (data.success) window.location.href = 'dashboard.html'; })
  window.location.href = '/pages/dashboard.html';
});
