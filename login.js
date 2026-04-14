document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.querySelector('form');
    const backBtn = document.querySelector('.back-btn');
    const loginNavBtn = document.querySelector('.login');
    const signupNavBtn = document.querySelector('.signup');

    backBtn.addEventListener('click', () => {
        window.location.href = 'index.html'; 
    });

    loginNavBtn.addEventListener('click', () => {
        window.location.href = 'login.html';
    });

    signupNavBtn.addEventListener('click', () => {
        window.location.href = 'sign.html'; 
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;

        if (email === "" || password === "") {
            alert("Harap isi semua bidang!");
        } else {
            const submitBtn = document.querySelector('.btn-submit');
            submitBtn.innerText = "Memproses...";
            submitBtn.disabled = true;

            setTimeout(() => {
                alert("Login Berhasil! Selamat datang di LearnSync.");
                window.location.href = 'dashboard.html'; 
            }, 1500);
        }
    });
});