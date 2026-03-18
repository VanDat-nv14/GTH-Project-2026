/**
 * Green Tech Hub - Contact Form Validation
 * GTH-16: Form liên hệ với validation Email
 */

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const emailInput = document.getElementById('email');
    const formStatus = document.getElementById('formStatus');
    const emailError = document.getElementById('emailError');

    // Email validation regex
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    function validateEmail(email) {
        return emailRegex.test(email);
    }

    function showFormStatus(message, isSuccess) {
        formStatus.className = 'mb-3 ' + (isSuccess ? 'form-status-success' : 'form-status-error');
        formStatus.textContent = message;
        formStatus.classList.remove('d-none');
    }

    function hideFormStatus() {
        formStatus.classList.add('d-none');
    }

    emailInput.addEventListener('blur', function() {
        const value = this.value.trim();
        if (value && !validateEmail(value)) {
            this.classList.add('is-invalid');
            emailError.textContent = 'Email không đúng định dạng (ví dụ: name@domain.com)';
        } else if (value) {
            this.classList.remove('is-invalid');
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Reset states
        form.querySelectorAll('.form-control').forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
        hideFormStatus();

        const fullname = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        let isValid = true;

        // Validate fullname
        if (!fullname) {
            document.getElementById('fullname').classList.add('is-invalid');
            isValid = false;
        } else {
            document.getElementById('fullname').classList.add('is-valid');
        }

        // Validate email
        if (!email) {
            emailError.textContent = 'Vui lòng nhập email';
            emailInput.classList.add('is-invalid');
            isValid = false;
        } else if (!validateEmail(email)) {
            emailError.textContent = 'Email không đúng định dạng (ví dụ: name@domain.com)';
            emailInput.classList.add('is-invalid');
            isValid = false;
        } else {
            emailInput.classList.add('is-valid');
        }

        // Validate message
        if (!message) {
            document.getElementById('message').classList.add('is-invalid');
            isValid = false;
        } else {
            document.getElementById('message').classList.add('is-valid');
        }

        if (isValid) {
            showFormStatus('Cảm ơn bạn! Thông tin đã được gửi thành công. Chúng tôi sẽ liên hệ sớm.', true);
            form.reset();
            form.querySelectorAll('.form-control').forEach(input => {
                input.classList.remove('is-valid');
            });
        } else {
            showFormStatus('Vui lòng kiểm tra và điền đầy đủ thông tin.', false);
        }
    });
});
