// TODO: Replace with actual backend fetch
// fetch('/api/student/me')
//   .then(res => res.json())
//   .then(user => populateDashboard(user));

function populateDashboard(user) {
  document.getElementById('firstName').textContent = user.fullName?.split(' ')[0] || 'Student';
  const fields = ['studentId', 'program', 'level', 'fullName', 'dob', 'gender', 'nationality', 'email', 'phone', 'address'];
  fields.forEach(field => {
    const el = document.getElementById('val-' + field);
    if (el) el.textContent = user[field] || '—';
  });
}
