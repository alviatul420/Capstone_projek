document.addEventListener('DOMContentLoaded', () => {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const body = document.body;

    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        darkModeToggle.checked = true;
    }

    darkModeToggle.addEventListener('change', () => {
        if (darkModeToggle.checked) {
            body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light');
        }
    });

    const progressFill = document.getElementById('mainProgress');
    const progressText = document.getElementById('progressText');
    
    setTimeout(() => {
        progressFill.style.width = '75%';
        let count = 0;
        let counter = setInterval(() => {
            if (count >= 75) clearInterval(counter);
            progressText.innerText = count + '%';
            count++;
        }, 20);
    }, 500);

    document.getElementById('editProfileBtn').addEventListener('click', () => {
        const newName = prompt("Masukkan Nama Baru:", document.getElementById('userName').innerText);
        if (newName) {
            document.getElementById('userName').innerText = newName;
            localStorage.setItem('userName', newName); 
        }
    });
});

function confirmLogout() {
    if (confirm("Yakin ingin keluar?")) {
        window.location.href = 'login.html';
    }
}