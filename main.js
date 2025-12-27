// EcoLearn Website JavaScript
// Main functionality for the sustainable energy education website

// Toggle mobile navigation menu
function toggleMobileMenu() {
    const navMenu = document.querySelector('nav ul');
    if (navMenu) {
        navMenu.classList.toggle('show');
    }
}

// Close modals when clicking outside the modal content
function setupModalClose() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });
        
        const closeButtons = modal.querySelectorAll('.close, .btn.close');
        closeButtons.forEach(button => {
            button.addEventListener('click', function() {
                modal.style.display = 'none';
            });
        });
    });
}

// Function to show error message
function showError(inputId, message) {
    const errorElement = document.getElementById(inputId + '-error');
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }
    
    const input = document.getElementById(inputId);
    if (input) {
        input.classList.add('error');
        input.classList.remove('success');
        
        // Add shake animation
        input.parentElement.classList.add('shake');
        setTimeout(() => {
            input.parentElement.classList.remove('shake');
        }, 500);
    }
}

// Function to clear error message
function clearError(inputId) {
    const errorElement = document.getElementById(inputId + '-error');
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.classList.remove('show');
    }
    
    const input = document.getElementById(inputId);
    if (input) {
        input.classList.remove('error');
        input.classList.add('success');
    }
}

// Validate email format
function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(email);
}

// Validate password strength
function validatePassword(password) {
    // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
    const strongPassword = new RegExp('^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.{8,})');
    return strongPassword.test(password);
}

// Password strength calculation
function calculatePasswordStrength(password) {
    let strength = 0;
    const checks = {
        length: password.length >= 8,
        lowercase: /[a-z]/.test(password),
        uppercase: /[A-Z]/.test(password),
        numbers: /[0-9]/.test(password),
        special: /[^A-Za-z0-9]/.test(password)
    };
    
    // Calculate strength based on passed checks
    Object.values(checks).forEach(check => {
        if (check) strength++;
    });
    
    let strengthLevel = 'weak';
    let strengthText = 'Weak';
    
    if (strength >= 4) {
        strengthLevel = 'strong';
        strengthText = 'Strong';
    } else if (strength >= 2) {
        strengthLevel = 'medium';
        strengthText = 'Medium';
    }
    
    return { level: strengthLevel, text: strengthText, score: strength };
}

// Update password strength indicator
function updatePasswordStrength(password) {
    const strengthFill = document.getElementById('strength-meter-fill');
    const strengthText = document.getElementById('strength-text');
    
    if (!strengthFill || !strengthText) return;
    
    const strength = calculatePasswordStrength(password);
    
    // Update strength meter
    const width = password.length === 0 ? 0 : (strength.score / 5) * 100;
    strengthFill.style.width = width + '%';
    
    // Update classes
    strengthFill.className = 'strength-meter-fill';
    if (strength.level === 'weak') {
        strengthFill.classList.add('strength-weak');
    } else if (strength.level === 'medium') {
        strengthFill.classList.add('strength-medium');
    } else if (strength.level === 'strong') {
        strengthFill.classList.add('strength-strong');
    }
    
    // Update text
    strengthText.textContent = strength.text;
    strengthText.className = 'strength-text';
    if (strength.level === 'weak') {
        strengthText.classList.add('strength-weak');
    } else if (strength.level === 'medium') {
        strengthText.classList.add('strength-medium');
    } else if (strength.level === 'strong') {
        strengthText.classList.add('strength-strong');
    }
}

// Toggle password visibility
function togglePassword(fieldId) {
    const passwordField = document.getElementById(fieldId);
    const toggleButton = passwordField.parentNode.querySelector('.password-toggle');
    
    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        toggleButton.textContent = '🙈';
    } else {
        passwordField.type = 'password';
        toggleButton.textContent = '👁️';
    }
}

// Setup login form validation
function setupLoginValidation() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            clearError('username');
            clearError('password');
            
            // Get form values
            const username = document.getElementById('username').value.trim();
            const password = document.getElementById('password').value;
            
            let isValid = true;
            
            // Validate username/email
            if (!username) {
                showError('username', 'Username or email is required');
                isValid = false;
            }
            
            // Validate password
            if (!password) {
                showError('password', 'Password is required');
                isValid = false;
            } else if (password.length < 6) {
                showError('password', 'Password must be at least 6 characters');
                isValid = false;
            }
            
            if (isValid) {
                // Form is valid, submit the form
                alert('Login successful! Redirecting...');
                loginForm.submit();
            }
        });
        
        // Add real-time validation
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        
        if (usernameInput) {
            usernameInput.addEventListener('blur', function() {
                if (this.value.trim()) {
                    if (this.value.includes('@')) {
                        // Email format validation
                        if (!validateEmail(this.value)) {
                            showError('username', 'Please enter a valid email address');
                        } else {
                            clearError('username');
                        }
                    } else {
                        clearError('username');
                    }
                }
            });
        }
        
        if (passwordInput) {
            passwordInput.addEventListener('blur', function() {
                if (this.value) {
                    if (this.value.length < 6) {
                        showError('password', 'Password must be at least 6 characters');
                    } else {
                        clearError('password');
                    }
                }
            });
            
            // Add real-time password strength for register page
            passwordInput.addEventListener('input', function() {
                updatePasswordStrength(this.value);
            });
        }
    }
}

// Setup register form validation
function setupRegisterValidation() {
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Clear previous errors
            clearError('name');
            clearError('email');
            clearError('password');
            clearError('confirmPassword');
            clearError('interests');
            clearError('experience');
            
            // Get form values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const interests = document.getElementById('interests').value;
            const experience = document.getElementById('experience').value;
            
            let isValid = true;
            
            // Validate name
            if (!name) {
                showError('name', 'Name is required');
                isValid = false;
            } else if (name.length < 2) {
                showError('name', 'Name must be at least 2 characters');
                isValid = false;
            }
            
            // Validate email
            if (!email) {
                showError('email', 'Email is required');
                isValid = false;
            } else if (!validateEmail(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Validate password
            if (!password) {
                showError('password', 'Password is required');
                isValid = false;
            } else if (password.length < 8) {
                showError('password', 'Password must be at least 8 characters');
                isValid = false;
            } else if (!validatePassword(password)) {
                showError('password', 'Password must contain uppercase, lowercase and number');
                isValid = false;
            }
            
            // Validate confirm password
            if (!confirmPassword) {
                showError('confirmPassword', 'Please confirm your password');
                isValid = false;
            } else if (password !== confirmPassword) {
                showError('confirmPassword', 'Passwords do not match');
                isValid = false;
            }
            
            // Validate interests
            if (!interests) {
                showError('interests', 'Please select your sustainability interests');
                isValid = false;
            }
            
            // Validate experience
            if (!experience) {
                showError('experience', 'Please select your experience level');
                isValid = false;
            }
            
            if (isValid) {
                // Form is valid, submit the form
                alert('Registration successful! Welcome to EcoLearn!');
                registerForm.submit();
            }
        });
        
        // Add real-time validation
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirmPassword');
        const interestsSelect = document.getElementById('interests');
        const experienceSelect = document.getElementById('experience');
        
        if (nameInput) {
            nameInput.addEventListener('blur', function() {
                if (this.value) {
                    if (this.value.length < 2) {
                        showError('name', 'Name must be at least 2 characters');
                    } else {
                        clearError('name');
                    }
                }
            });
        }
        
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                if (this.value) {
                    if (!validateEmail(this.value)) {
                        showError('email', 'Please enter a valid email address');
                    } else {
                        clearError('email');
                    }
                }
            });
        }
        
        if (passwordInput) {
            passwordInput.addEventListener('blur', function() {
                if (this.value) {
                    if (!validatePassword(this.value)) {
                        showError('password', 'Password should be at least 8 characters with uppercase, lowercase and number');
                    } else {
                        clearError('password');
                    }
                }
            });
            
            // Add real-time password strength for register page
            passwordInput.addEventListener('input', function() {
                updatePasswordStrength(this.value);
            });
        }
        
        if (confirmPasswordInput) {
            confirmPasswordInput.addEventListener('input', function() {
                const password = document.getElementById('password').value;
                if (this.value && password !== this.value) {
                    showError('confirmPassword', 'Passwords do not match');
                } else if (this.value && password === this.value) {
                    clearError('confirmPassword');
                }
            });
        }
        
        if (interestsSelect) {
            interestsSelect.addEventListener('change', function() {
                if (this.value) {
                    clearError('interests');
                }
            });
        }
        
        if (experienceSelect) {
            experienceSelect.addEventListener('change', function() {
                if (this.value) {
                    clearError('experience');
                }
            });
        }
    }
}

// Initialize the website when the DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setupModalClose();
    setupLoginValidation();
    setupRegisterValidation();
    
    // Add fade-in animation to form elements
    const formElements = document.querySelectorAll('input, select, button, .form-group');
    formElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 150 * index);
    });
    
    // Smooth page transitions
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute('href');
            
            // Add fade out effect
            document.body.style.opacity = 0.5;
            document.body.style.transition = 'opacity 0.3s ease';
            
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 300);
        });
    });
    
    // Add page load animation
    document.body.style.opacity = 0;
    setTimeout(() => {
        document.body.style.opacity = 1;
        document.body.style.transition = 'opacity 0.5s ease';
    }, 50);
    
    // Initialize animations for elements
    function initAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const animation = element.getAttribute('data-animate');
                    const delay = element.getAttribute('data-delay') || 0;
                    
                    setTimeout(() => {
                        element.style.opacity = 1;
                        element.style.transform = 'translateY(0)';
                        
                        if (animation === 'fadeInUp') {
                            element.style.animation = 'fadeInUp 0.8s ease-out forwards';
                        } else if (animation === 'fadeIn') {
                            element.style.animation = 'fadeIn 0.8s ease-out forwards';
                        } else if (animation === 'slideInLeft') {
                            element.style.animation = 'slideInLeft 0.8s ease-out forwards';
                        } else if (animation === 'slideInRight') {
                            element.style.animation = 'slideInRight 0.8s ease-out forwards';
                        } else if (animation === 'bounce') {
                            element.style.animation = 'bounce 0.8s ease-out forwards';
                        }
                    }, parseInt(delay));
                    
                    observer.unobserve(element);
                }
            });
        }, observerOptions);
        
        // Observe all elements with data-animate attribute
        document.querySelectorAll('[data-animate]').forEach(el => {
            observer.observe(el);
        });
    }
    
    // Add parallax effect for hero section
    function initParallax() {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero');
            
            parallaxElements.forEach(element => {
                const speed = element.getAttribute('data-parallax-speed') || 0.5;
                element.style.transform = `translateY(${scrolled * speed * -1}px)`;
            });
        });
    }
    
    // Add scroll progress indicator
    function initScrollProgress() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        
        let scrollProgress = document.querySelector('.scroll-progress');
        if (!scrollProgress) {
            scrollProgress = document.createElement('div');
            scrollProgress.className = 'scroll-progress';
            scrollProgress.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: ${scrolled}%;
                height: 4px;
                background: #2d9c6a;
                z-index: 9999;
                transition: width 0.3s ease;
            `;
            document.body.appendChild(scrollProgress);
        } else {
            scrollProgress.style.width = `${scrolled}%`;
        }
    }
    
    // Initialize smooth scrolling for anchor links
    function initSmoothScrolling() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // Add interactive effects to images
    function initInteractiveImages() {
        const interactiveImages = document.querySelectorAll('.interactive-image');
        
        interactiveImages.forEach(img => {
            // Add hover effect
            img.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.05)';
            });
            
            img.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
            
            // Add click effect
            img.addEventListener('click', function() {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 150);
                }, 150);
            });
        });
    }
    
    // Add enhanced animations for home page
    function initEnhancedAnimations() {
        // Add progress bar
        window.addEventListener('scroll', function() {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            document.getElementById('progress-bar').style.width = scrolled + '%';
        });
        
        // Add parallax effect to hero section
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const hero = document.querySelector('.hero');
            if (hero) {
                hero.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
            }
        });
        
        // Add hover effects to cards
        const cards = document.querySelectorAll('.card, .impact-card, .pathway-card, .resource-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 8px 20px rgba(0,0,0,0.08)';
            });
        });
        
        // Add click effects to buttons
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('click', function() {
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 150);
            });
        });
    }
    
    // Add typing effect for hero text
    function initTypingEffect() {
        const heroText = document.querySelector('.hero p');
        if (heroText) {
            const originalText = heroText.textContent;
            heroText.textContent = '';
            
            let i = 0;
            const typing = setInterval(() => {
                if (i < originalText.length) {
                    heroText.textContent += originalText.charAt(i);
                    i++;
                } else {
                    clearInterval(typing);
                }
            }, 50);
        }
    }
    
    // Run when DOM is loaded
    initAnimations();
    initParallax();
    initScrollProgress();
    initSmoothScrolling();
    initInteractiveImages();
    initEnhancedAnimations();
    initTypingEffect();
    
    // Add scroll progress indicator
    window.addEventListener('scroll', initScrollProgress);
    
    // Reinitialize animations on page transitions
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', function() {
            document.body.style.opacity = 0.5;
            document.body.style.transition = 'opacity 0.3s ease';
        });
    });
});

// Function to open modals by ID
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
    }
}

// Function to close modals by ID
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
    }
}