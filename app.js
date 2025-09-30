 document.addEventListener('DOMContentLoaded', function() {
            const passwordToggle = document.getElementById('passwordToggle');
            const passwordInput = document.getElementById('password');
            const loginForm = document.getElementById('loginForm');

         
            passwordToggle.addEventListener('click', function() {
                const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
                passwordInput.setAttribute('type', type);
                passwordToggle.textContent = type === 'password' ? '👁️' : '🔒';
            });

           loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
                
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
                
    if (!email || !password) {
        alert('Please fill in all fields');
        return;
    }

    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return;    
    }


    const savedEmail = localStorage.getItem('email');
    const savedPassword = localStorage.getItem('password');

    if (email === savedEmail && password === savedPassword) {
        alert('Login successful!');
        
    } else {
        alert('Invalid email or password!');
    }
});

            const inputs = document.querySelectorAll('.form-input');
            inputs.forEach(input => {
                input.addEventListener('blur', function() {
                    if (this.value && this.checkValidity()) {
                        this.style.borderColor = 'var(--success-color)';
                    } else if (this.value) {
                        this.style.borderColor = 'var(--error-color)';
                    } else {
                        this.style.borderColor = 'var(--border-color)';
                    }
                });
            });
        });
        const signupForm = document.getElementById('signupForm');
const signupContainer = document.querySelector('.signup-container');
const loginContainer = document.querySelector('.login-container');

document.querySelector('.signup-link a').addEventListener('click', function(e) {
    e.preventDefault();
    loginContainer.style.display = "none";
    signupContainer.style.display = "block";
});

//  login form
document.getElementById('showLogin').addEventListener('click', function(e) {
    e.preventDefault();
    signupContainer.style.display = "none";
    loginContainer.style.display = "block";
});

//  form submit
signupForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const signupEmail = document.getElementById('signupEmail').value.trim();
    const signupPassword = document.getElementById('signupPassword').value.trim();

    localStorage.setItem('email', signupEmail);
    localStorage.setItem('password', signupPassword);

    alert('Account created successfully!');
    signupContainer.style.display = "none";
    loginContainer.style.display = "block";
});