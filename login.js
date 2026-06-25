document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegisterLink = document.getElementById('showRegister');
    const showLoginLink = document.getElementById('showLogin');
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');

    // Switch to Register Form
    showRegisterLink.addEventListener('click', function(e) {
        e.preventDefault();
        loginForm.classList.add('hidden');
        registerForm.classList.remove('hidden');
    });

    // Switch to Login Form
    showLoginLink.addEventListener('click', function(e) {
        e.preventDefault();
        registerForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
    });

    // Handle Register
    registerBtn.addEventListener('click', function() {
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;
        const errorMsg = document.getElementById('regError');

        // Simple validation
        if (!email || !password || !confirmPassword) {
            showError(errorMsg, 'Please fill in all fields.');
            return;
        }

        if (password !== confirmPassword) {
            showError(errorMsg, 'Passwords do not match.');
            return;
        }

        // Check if user already exists
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const userExists = users.some(u => u.email === email);

        if (userExists) {
            showError(errorMsg, 'User already exists.');
            return;
        }

        // Save new user
        users.push({ email: email, password: password });
        localStorage.setItem('users', JSON.stringify(users));

        // Auto login (save current session)
        localStorage.setItem('currentUser', JSON.stringify({ email: email }));

        alert('Registration successful! Redirecting to home page...');
        window.location.href = 'index.html';
    });

    // Handle Login
    loginBtn.addEventListener('click', function() {
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const errorMsg = document.getElementById('loginError');

        if (!email || !password) {
            showError(errorMsg, 'Please fill in all fields.');
            return;
        }

        const users = JSON.parse(localStorage.getItem('users')) || [];
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            // Login successful
            localStorage.setItem('currentUser', JSON.stringify({ email: email }));
            window.location.href = 'index.html';
        } else {
            showError(errorMsg, 'Invalid email or password.');
        }
    });

    function showError(element, message) {
        element.textContent = message;
        element.style.display = 'block';
        setTimeout(() => {
            element.style.display = 'none';
        }, 3000);
    }
});
