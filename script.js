document.getElementById('contactForm').addEventListener('submit', function(event) {

    // منع الإرسال التلقائي
    event.preventDefault();

    // جلب القيم
    let username = document.getElementById('username').value.trim();
    let email = document.getElementById('email').value.trim();
    let password = document.getElementById('password').value;

    let errorMessage = document.getElementById('error-message');
    let successMessage = document.getElementById('success-message');

    // تصفير الرسائل
    errorMessage.textContent = "";
    successMessage.textContent = "";

    // التحقق من الحقول الفارغة
    if (username === "" || email === "" || password === "") {
        errorMessage.textContent = "Error: All fields are required.";
        return;
    }

    // التحقق من الإيميل
    if (!email.endsWith("@azhar.edu.eg")) {
        errorMessage.textContent = "Error: Email must end with @azhar.edu.eg";
        return;
    }

    // التحقق من الباسورد
    if (password.length < 8) {
        errorMessage.textContent = "Error: Password must be at least 8 characters long.";
        return;
    }

    // نجاح
    successMessage.textContent = "Form submitted successfully! Welcome to BMW.";
});