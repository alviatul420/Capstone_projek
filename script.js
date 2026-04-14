document.addEventListener('DOMContentLoaded', () => {
    // A. Ambil status tema dari memori browser
    const savedTheme = localStorage.getItem('theme');
    const body = document.body;

    if (savedTheme === 'dark') {
        body.classList.add('dark-mode');
    } else {
        body.classList.remove('dark-mode');
    }

    const savedName = localStorage.getItem('userName');
    const nameElements = document.querySelectorAll('#userName, #navName, #welcomeName');
    if (savedName) {
        nameElements.forEach(el => el.innerText = savedName);
    }
});