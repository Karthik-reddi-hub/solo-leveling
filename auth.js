// Authentication Logic
// Uses localStorage for user management

const authForm = document.getElementById('authForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');
const loginBtn = document.getElementById('loginBtn');
const registerBtn = document.getElementById('registerBtn');

// Check if already logged in
if (localStorage.getItem('loggedInUser')) {
    window.location.href = 'dashboard.html';
}

// Handle login submission
authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleLogin();
});

// Handle register button click
registerBtn.addEventListener('click', () => {
    handleRegister();
});

function handleLogin() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (!username || !password) {
        showError('Please enter both username and password');
        return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || {};
    
    // Check if user exists and password matches
    if (users[username] && users[username].password === password) {
        // Login successful
        localStorage.setItem('loggedInUser', username);
        window.location.href = 'dashboard.html';
    } else {
        showError('Invalid username or password');
    }
}

function handleRegister() {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    
    if (!username || !password) {
        showError('Please enter both username and password');
        return;
    }
    
    // Validate username length
    if (username.length < 3) {
        showError('Username must be at least 3 characters long');
        return;
    }
    
    // Validate password length
    if (password.length < 4) {
        showError('Password must be at least 4 characters long');
        return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || {};
    
    // Check if user already exists
    if (users[username]) {
        showError('Username already exists. Please login or choose a different username.');
        return;
    }
    
    // Register new user
    users[username] = {
        password: password,
        createdAt: new Date().toISOString()
    };
    
    localStorage.setItem('users', JSON.stringify(users));
    
    // Show success message and redirect
    showSuccess('Registration successful! Redirecting...');
    
    setTimeout(() => {
        // Auto login after registration
        localStorage.setItem('loggedInUser', username);
        window.location.href = 'profile.html';
    }, 1000);
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.color = '#ff4a4a';
}

function showSuccess(message) {
    errorMessage.textContent = message;
    errorMessage.style.color = '#4a9eff';
}

// Clear error on input
usernameInput.addEventListener('input', () => {
    errorMessage.textContent = '';
});

passwordInput.addEventListener('input', () => {
    errorMessage.textContent = '';
});
