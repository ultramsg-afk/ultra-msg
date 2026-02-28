// Sidebar toggle for mobile
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.querySelector('.sidebar');

menuToggle.addEventListener('click', () => {
  sidebar.classList.toggle('open');
});

// Close sidebar when clicking outside on mobile
document.addEventListener('click', (e) => {
  if (window.innerWidth <= 768 && sidebar.classList.contains('open')) {
    if (!sidebar.contains(e.target) && e.target !== menuToggle) {
      sidebar.classList.remove('open');
    }
  }
});

// Highlight active nav item
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function (e) {
    document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
    this.closest('.nav-item').classList.add('active');
  });
});

// Extend Trial Button
document.querySelector('.btn-extend')?.addEventListener('click', () => {
  alert('Trial extension request sent!');
});

// Pay Button – redirect to pricing/payment page
document.querySelector('.btn-pay')?.addEventListener('click', (e) => {
  e.preventDefault();
  if (window.redirectWithLoader) {
    window.redirectWithLoader('pay.html');
  } else {
    window.location.href = 'pay.html';
  }
});

// Add Instance button
document.querySelector('.btn-add-instance')?.addEventListener('click', () => {
  alert('Add Instance feature coming soon!');
});
