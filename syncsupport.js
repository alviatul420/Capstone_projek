document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
    }

    const savedName = localStorage.getItem('userName');
    if (savedName) {
        if(document.getElementById('welcomeName')) document.getElementById('welcomeName').innerText = savedName;
        if(document.getElementById('navName')) document.getElementById('navName').innerText = savedName;
    }

    const searchBtn = document.getElementById('searchBtn');
    const searchInput = document.getElementById('searchInput');

    if(searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if(query === "") {
                alert("Ketikkan sesuatu dulu bos!");
            } else {
                alert("Mencari bantuan untuk: " + query);
            }
        });
    }

    document.querySelectorAll('.tag').forEach(tag => {
        tag.addEventListener('click', () => {
            searchInput.value = tag.innerText;
            searchBtn.click();
        });
    });
});

function openTicket() {
    alert("Tiket Bantuan Berhasil Dibuat! Cek email kamu ya.");
}

function startChat() {
    const jam = new Date().getHours();
    if (jam >= 8 && jam <= 20) {
        alert("Menghubungkan ke Agen Live Chat...");
    } else {
        alert("Maaf, Live Chat tutup. Kami buka jam 08.00 - 20.00 WIB.");
    }
}