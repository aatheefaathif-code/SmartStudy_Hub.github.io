            // ====== LOGIN & SIGNUP MODAL FUNCTIONALITY ======
            const loginModal = document.getElementById('login-modal');
            const signupModal = document.getElementById('signup-modal');
            
            const loginBtns = document.querySelectorAll('.btn-login');
            const signupBtns = document.querySelectorAll('.btn-signup');
            
            const closeLoginBtn = document.getElementById('close-login');
            const closeSignupBtn = document.getElementById('close-signup');
            
            const openSignupLink = document.getElementById('open-signup');
            const openLoginLink = document.getElementById('open-login');
            
            console.log("Auth Script Loaded for Login & Signup");

            function transformModal(modal) {
                if (modal) {
                     modal.classList.add('active');
                     document.body.style.overflow = 'hidden'; 
                }
            }

            function closeModal(modal) {
                if(modal) {
                    modal.classList.remove('active');
                    setTimeout(() => {
                        if (!document.querySelector('.modal-overlay.active')) {
                            document.body.style.overflow = '';
                        }
                    }, 50);
                }
            }

            // Open Login
            loginBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    closeModal(signupModal);
                    transformModal(loginModal);
                });
            });

            // Open Signup from Nav
            signupBtns.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    closeModal(loginModal);
                    transformModal(signupModal);
                });
            });

            // Switch to Signup
            if (openSignupLink) {
                 openSignupLink.addEventListener('click', (e) => {
                     e.preventDefault();
                     closeModal(loginModal);
                     setTimeout(() => transformModal(signupModal), 300);
                 });
            }

            // Switch to Login
            if (openLoginLink) {
                 openLoginLink.addEventListener('click', (e) => {
                     e.preventDefault();
                     closeModal(signupModal);
                     setTimeout(() => transformModal(loginModal), 300);
                 });
            }
            
            // Close buttons
            if (closeLoginBtn) closeLoginBtn.addEventListener('click', () => closeModal(loginModal));
            if (closeSignupBtn) closeSignupBtn.addEventListener('click', () => closeModal(signupModal));
            
            // Click outside
            window.addEventListener('click', (e) => {
                if (e.target === loginModal) closeModal(loginModal);
                if (e.target === signupModal) closeModal(signupModal);
            });

            // Login Submission
            const loginForm = document.querySelector('.login-form');
            if (loginForm && !loginForm.classList.contains('signup-form')) {
                loginForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const emailInput = document.getElementById('login-email');
                    const btn = loginForm.querySelector('.login-submit');
                    const originalText = btn.innerHTML;
                    
                    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
                    btn.style.opacity = '0.8';
                    btn.style.pointerEvents = 'none';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.opacity = '1';
                        btn.style.pointerEvents = 'auto';
                        alert(`Successfully logged in as ${emailInput.value}!`);
                        closeModal(loginModal);
                        
                        // Update UI
                        const allAuthBtns = document.querySelectorAll('.btn-login, .btn-signup');
                        allAuthBtns.forEach(b => b.style.display = 'none');
                    }, 1500);
                });
            }

            // Signup Submission
            const signupForm = document.querySelector('.signup-form');
            if (signupForm) {
                signupForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const nameInput = document.getElementById('signup-name');
                    const pass = document.getElementById('signup-password').value;
                    const confirm = document.getElementById('signup-confirm').value;
                    const btn = signupForm.querySelector('.login-submit');
                    
                    if (pass !== confirm) {
                        alert("Passwords do not match!");
                        return;
                    }

                    const originalText = btn.innerHTML;
                    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
                    btn.style.opacity = '0.8';
                    btn.style.pointerEvents = 'none';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.opacity = '1';
                        btn.style.pointerEvents = 'auto';
                        alert(`Welcome to SmartStudy Hub, ${nameInput.value}! Your account has been created.`);
                        closeModal(signupModal);
                        
                        // Update UI
                        const allAuthBtns = document.querySelectorAll('.btn-login, .btn-signup');
                        allAuthBtns.forEach(b => b.style.display = 'none');
                    }, 1500);
                });
            }
