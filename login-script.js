// Login form handler
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.querySelector('input[name="remember"]').checked;

        // Set user as logged in
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', email);

        // Create login email content
        const emailBody = `Login Attempt:\n\nEmail: ${email}\nRemember Me: ${rememberMe ? 'Yes' : 'No'}\n\nThis is a login request from your website.`;

        // Create mailto link
        const mailtoLink = `mailto:iniago2007@gmail.com?subject=${encodeURIComponent('User Login - ' + email)}&body=${encodeURIComponent(emailBody)}`;

        // Open email client
        window.location.href = mailtoLink;

        // Redirect to home page after a delay
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });
}

// Forgot password link handler
document.addEventListener('DOMContentLoaded', function () {
    const forgotLink = document.querySelector('a[href="#forgot"]');
    if (forgotLink) {
        forgotLink.addEventListener('click', function (e) {
            e.preventDefault();
            const email = document.getElementById('email').value || 'not provided';

            const emailBody = `Password Reset Request:\n\nEmail: ${email}\n\nPlease help me reset my password.`;
            const mailtoLink = `mailto:iniago2007@gmail.com?subject=${encodeURIComponent('Password Reset Request')}&body=${encodeURIComponent(emailBody)}`;

            window.location.href = mailtoLink;
        });
    }
});
