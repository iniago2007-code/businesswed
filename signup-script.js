// Signup form handler
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;

        // Validate password match
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        // Set user as logged in
        localStorage.setItem('userLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', fullname);

        // Create signup email content
        const emailBody = `New Account Signup:\n\nFull Name: ${fullname}\nEmail: ${email}\n\nThis person has signed up for an account.`;

        // Create mailto link
        const mailtoLink = `mailto:iniago2007@gmail.com?subject=${encodeURIComponent('New User Signup - ' + fullname)}&body=${encodeURIComponent(emailBody)}`;

        // Open email client
        window.location.href = mailtoLink;

        // Show feedback and redirect
        const button = this.querySelector('.signup-button');
        const originalText = button.textContent;
        button.textContent = '✓ Account Created!';
        button.style.background = 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)';

        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    });
}

// Validate password strength on input
const passwordInput = document.getElementById('password');
if (passwordInput) {
    passwordInput.addEventListener('input', function () {
        // You can add password strength indicator here if needed
    });
}
