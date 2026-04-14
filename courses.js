document.addEventListener('DOMContentLoaded', () => {
    const progressBars = document.querySelectorAll('.progress');
    
    setTimeout(() => {
        progressBars.forEach(bar => {
            const width = bar.getAttribute('style').split(': ')[1];
            bar.style.width = width;
        });
    }, 300);

    const courseItems = document.querySelectorAll('.course-item:not(.disabled)');

    courseItems.forEach(item => {
    item.addEventListener('click', () => {
        const courseTitle = item.querySelector('h5').innerText;
        
        item.style.opacity = "0.7";
        console.log(`Navigating to math.html for course: ${courseTitle}`);

        window.location.href = "math.html";
        });
    });

    const btnContinue = document.querySelector('.btn-continue');
    btnContinue.addEventListener('click', () => {
        btnContinue.innerText = "Memuat...";
        setTimeout(() => {
            alert("Mengarahkan kamu ke materi terakhir: Bangun Datar");
            btnContinue.innerText = "Lanjut Belajar";
        }, 800);
    });

    const userProfile = document.querySelector('.user-profile');
    userProfile.addEventListener('click', () => {
        alert("Membuka menu profil Artn Xena...");
    });

    const cards = document.querySelectorAll('.course-item');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
    });
    
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }
    
});
