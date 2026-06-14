document.getElementById('forgotForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const errorBox = document.getElementById('emailError');

  if (!email) {
    errorBox.textContent = 'Please enter your email address.';
    errorBox.classList.remove('hidden');
    return;
  }

  errorBox.classList.add('hidden');

  // TODO: Submit to backend
  // fetch('/api/forgot-password', { method: 'POST', body: JSON.stringify({ email }) })

  document.getElementById('emailGroup').classList.add('hidden');
  document.getElementById('submitBtn').classList.add('hidden');
  document.getElementById('footerLinks').classList.add('hidden');
  document.getElementById('successMsg').textContent =
    `If an account exists for ${email}, you will receive a password reset email shortly.`;
  document.getElementById('successMsg').classList.remove('hidden');
  document.getElementById('backBtn').classList.remove('hidden');
});
