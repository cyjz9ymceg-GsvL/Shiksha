// Shiksha - Global JavaScript functionality
// Handles authentication, navbar, mobile menu, across all pages

let currentUser = null;

// Check authentication status and update UI
function checkAuth() {
    const user = localStorage.getItem('user');
    if (user) {
        currentUser = JSON.parse(user);
        // Show My Notes button, hide Login button
        const loginBtn = document.getElementById('loginBtn');
        const mynotesBtn = document.getElementById('mynotesBtn');

        if (loginBtn) loginBtn.style.display = 'none';
        if (mynotesBtn) mynotesBtn.style.display = 'inline-block';
    }
}

// Buy note function (used from notes.html)
function buyNote(noteId, title, price) {
    const user = localStorage.getItem('user');
    if (!user) {
        alert('Please login to purchase notes!');
        window.location.href = 'login.html';
        return;
    }

    // Redirect to buy page with note details
    const params = new URLSearchParams({
        note: noteId,
        title: encodeURIComponent(title),
        price: price
    });
    window.location.href = `buy.html?${params.toString()}`;
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function () {
    checkAuth();

    // Mobile menu toggle
    const mobileMenu = document.querySelector('.mobile-menu');
    const navButtons = document.querySelector('.nav-buttons');

    if (mobileMenu & amp;& amp; navButtons) {
    mobileMenu.addEventListener('click', function () {
        navButtons.classList.toggle('active');
    });
}

// Close mobile menu when clicking links
document.querySelectorAll('.nav-links a, .nav-buttons a').forEach(link => {
    link.addEventListener('click', () => {
        navButtons.classList.remove('active');
    });
});
});

// Logout function
function logout() {
    localStorage.removeItem('user');
    window.location.href = 'index.html';
}

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Page transition animation
window.addEventListener('beforeunload', function () {
    document.body.classList.add('page-transition');
    window.scrollTo(0, 0);
});
