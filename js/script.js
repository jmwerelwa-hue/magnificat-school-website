// 1. Mobile Navigation Toggle
function toggleMenu() {
  document.getElementById('nav-list').classList.toggle('show');
}

// 2. Rotating Parent & Student Attraction Notices
const notices = [
  "📢 Form I & Pre-Form One Admissions Open! Quality O-Level Education in Sanya Juu.",
  "🏆 Proven NECTA CSEE Excellence (Centre S2180) — Strong Discipline & Moral Formation.",
  "🔬 Modern Science & Computer Labs + Safe Co-Ed Boarding Environment on the Slopes of Kilimanjaro."
];

let noticeIndex = 0;
setInterval(() => {
  const banner = document.getElementById('notice-banner');
  if (banner) {
    noticeIndex = (noticeIndex + 1) % notices.length;
    banner.textContent = notices[noticeIndex];
  }
}, 4500);

// 3. Gallery Category Filter (Buildings, Labs, Boarding)
function filterGallery(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.gallery-item').forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

// 4. Front-End Form Confirmation (No Database Needed)
function handleFormSubmit(event, messageBoxId) {
  event.preventDefault();
  const box = document.getElementById(messageBoxId);
  box.style.display = 'block';
  event.target.reset();
}
