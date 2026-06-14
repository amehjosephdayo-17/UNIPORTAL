const rules = {
  fullName: v => v.trim() ? '' : 'Full name is required',
  studentId: v => v.trim() ? '' : 'Student ID is required',
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Valid email is required',
  password: v => v.length >= 6 ? '' : 'Password must be at least 6 characters',
  confirmPassword: v => v === document.getElementById('password').value ? '' : 'Passwords do not match',
  dob: v => v ? '' : 'Date of birth is required',
  gender: v => v ? '' : 'Gender is required',
  nationality: v => v.trim() ? '' : 'Nationality is required',
  phone: v => v.trim() ? '' : 'Phone number is required',
  address: v => v.trim() ? '' : 'Address is required',
  program: v => v.trim() ? '' : 'Program is required',
  level: v => v ? '' : 'Level is required',
};

document.getElementById('registerForm').addEventListener('submit', function (e) {
  e.preventDefault();
  let valid = true;

  for (const [field, validate] of Object.entries(rules)) {
    const el = document.getElementById(field);
    const errEl = document.getElementById(field + 'Error');
    const msg = validate(el.value);
    if (msg) {
      el.classList.add('has-error');
      errEl.textContent = msg;
      errEl.classList.remove('hidden');
      valid = false;
    } else {
      el.classList.remove('has-error');
      errEl.classList.add('hidden');
    }
  }

  if (!valid) return;

  // TODO: Submit to backend
  // const formData = new FormData(this);
  // fetch('/api/register', { method: 'POST', body: formData })
  window.location.href = '/pages/dashboard.html';
});
