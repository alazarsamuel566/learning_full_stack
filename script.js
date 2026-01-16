document.querySelectorAll('.nav-item').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();

    // 1. Remove active class from all links and sections
    document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
    document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));

    // 2. Add active class to clicked link
    this.classList.add('active');

    // 3. Show the target section
    const targetId = this.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active');
  });
});
