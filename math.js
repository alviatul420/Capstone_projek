const data = {
    SD: {
      desc: '"Kumpulan latihan soal dan pembahasan materi Matematika untuk SD kelas 1–6. Materi disusun secara bertahap untuk membantu memahami konsep dasar hingga lanjutan. Saat ini, konten yang tersedia masih terus dikembangkan dan belum mencakup seluruh topik. Kami akan terus menambahkan materi secara berkala."',
      kelas: [
        { name: 'Kelas 1', bab: ['BAB 1 - Bilangan dan Menghitung', 'BAB 2 - Penjumlahan dan Pengurangan', 'BAB 3 - Perbandingan Angka'] },
        { name: 'Kelas 2', bab: ['BAB 1 - Perkalian Dasar', 'BAB 2 - Pembagian Sederhana', 'BAB 3 - Geometri Dasar'] },
        { name: 'Kelas 3', bab: ['BAB 1 - Bilangan Ribuan', 'BAB 2 - Pecahan Sederhana', 'BAB 3 - Pengukuran'] },
        { name: 'Kelas 4', bab: ['BAB 1 - Operasi Hitung Campuran', 'BAB 2 - Pecahan dan Desimal', 'BAB 3 - Luas dan Keliling'] },
        { name: 'Kelas 5', bab: ['BAB 1 - Bilangan Bulat', 'BAB 2 - Pangkat dan Akar', 'BAB 3 - Statistika Dasar'] },
        { name: 'Kelas 6', bab: ['BAB 1 - Bilangan Bulat Lanjutan', 'BAB 2 - Rasio dan Proporsi', 'BAB 3 - Volume dan Kapasitas'] },
      ]
    },
    SMP: {
      desc: '"Materi Matematika SMP mencakup aljabar, geometri, dan statistika dasar. Disusun untuk mendukung kurikulum kelas 7–9."',
      kelas: [
        { name: 'Kelas 7', bab: ['BAB 1 - Bilangan Bulat', 'BAB 2 - Himpunan', 'BAB 3 - Persamaan Linear'] },
        { name: 'Kelas 8', bab: ['BAB 1 - Sistem Persamaan', 'BAB 2 - Fungsi', 'BAB 3 - Teorema Pythagoras'] },
        { name: 'Kelas 9', bab: ['BAB 1 - Perpangkatan', 'BAB 2 - Bangun Ruang', 'BAB 3 - Statistika'] },
      ]
    },
    SMA: {
      desc: '"Materi Matematika SMA mencakup kalkulus, trigonometri, dan matriks untuk kelas 10–12."',
      kelas: [
        { name: 'Kelas 10', bab: ['BAB 1 - Fungsi dan Grafik', 'BAB 2 - Trigonometri', 'BAB 3 - Logika Matematika'] },
        { name: 'Kelas 11', bab: ['BAB 1 - Program Linear', 'BAB 2 - Matriks', 'BAB 3 - Limit Fungsi'] },
        { name: 'Kelas 12', bab: ['BAB 1 - Turunan', 'BAB 2 - Integral', 'BAB 3 - Peluang'] },
      ]
    }
  };

  let currentTab = 'SD';
  let selectedKelas = null;
  let selectedBab = null;

  function folderSVG() {
    return `<svg class="folder-icon" viewBox="0 0 16 16" fill="currentColor" width="13" height="13"><path d="M1 3a1 1 0 011-1h4.586a1 1 0 01.707.293L8.707 3.707A1 1 0 009.414 4H14a1 1 0 011 1v8a1 1 0 01-1 1H2a1 1 0 01-1-1V3z"/></svg>`;
  }

  function fileSVG() {
    return `<svg viewBox="0 0 16 16" width="13" height="13" fill="#1D9E75"><path d="M4 1h8a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V3a2 2 0 012-2zm1 3v1h6V4H5zm0 2v1h6V6H5zm0 2v1h4V8H5z"/></svg>`;
  }

  function renderSidebar() {
    const list = document.getElementById('sidebarList');
    list.innerHTML = '';
    data[currentTab].kelas.forEach((k, i) => {
      const div = document.createElement('div');
      div.className = 'sidebar-item' + (selectedKelas === i ? ' active' : '');
      div.innerHTML = `
        <div class="sidebar-item-left">${folderSVG()}<span>${k.name}</span></div>
        <span class="chevron ${selectedKelas === i ? 'open' : ''}">▼</span>
      `;
      div.onclick = () => selectKelas(i);
      list.appendChild(div);

      if (selectedKelas === i) {
        k.bab.forEach((b, j) => {
          const bDiv = document.createElement('div');
          bDiv.className = 'sidebar-bab' + (selectedBab === j ? ' active' : '');
          bDiv.innerHTML = `${fileSVG()} ${b}`;
          bDiv.onclick = (e) => { e.stopPropagation(); selectBab(j); };
          list.appendChild(bDiv);
        });
      }
    });
  }

  function renderKelas() {
    const list = document.getElementById('kelasList');
    list.innerHTML = '';
    data[currentTab].kelas.forEach((k, i) => {
      const div = document.createElement('div');
      div.className = 'kelas-row' + (selectedKelas === i ? ' active' : '');
      div.innerHTML = `
        <div class="kelas-row-left">${folderSVG()} ${k.name}</div>
        <span style="font-size:10px;color:#999">▼</span>
      `;
      div.onclick = () => selectKelas(i);
      list.appendChild(div);
    });
  }

const data2 = {
    SD: {
        desc: '"Kumpulan latihan soal..."', 
        kelas: [
            { 
                name: 'Kelas 1', 
                bab: [
                    { 
                        title: 'BAB 1 - Bilangan dan Menghitung',
                        content: `
                            <h3>BAB 1 - Bilangan Dan Menghitung</h3>
                            <div class="materi-grid">
                                <div>
                                    <h4>1. Pengertian Bilangan</h4>
                                    <p>Bilangan adalah angka yang digunakan untuk menyatakan jumlah atau urutan, seperti 1, 2, 3, dan seterusnya.</p>
                                    <h4>2. Jenis-jenis Bilangan</h4>
                                    <ul>
                                        <li>Bilangan cacah: 0, 1, 2, 3, ...</li>
                                        <li>Bilangan bulat: ..., -2, -1, 0, 1, 2, ...</li>
                                        <li>Bilangan genap & ganjil</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4>3. Operasi Hitung Dasar</h4>
                                    <ul>
                                        <li>Penjumlahan (+) → 2 + 3 = 5</li>
                                        <li>Pengurangan (-) → 5 - 2 = 3</li>
                                        <li>Perkalian (x) → 3 x 4 = 12</li>
                                        <li>Pembagian (÷) → 12 ÷ 3 = 4</li>
                                    </ul>
                                    <h4>4. Contoh dalam Kehidupan</h4>
                                    <ul>
                                        <li>Menghitung uang</li>
                                        <li>Menghitung jumlah barang</li>
                                        <li>Mengatur waktu</li>
                                    </ul>
                                </div>
                            </div>
                            <p style="margin-top:20px; font-weight:bold;">Setelah selesai, mari kita kerjakan soal untuk menguji pemahamanmu!</p>
                            <button class="btn-soal">Lihat Soal</button>
                        `
                    },
                    { title: 'BAB 2 - Penjumlahan dan Pengurangan', content: 'Konten BAB 2 di sini...' },
                    { title: 'BAB 3 - Perbandingan Angka', content: 'Konten BAB 3 di sini...' }
                ] 
            },
        ]
    },
};

  function renderRight() {
    const panel = document.getElementById('rightPanel');
    // tampilan awal
    if (selectedKelas === null) {
        const kelas = data2[currentTab].kelas;
        panel.innerHTML = `
            <div class="desc-box">
                <div class="desc-title">${currentTab}</div>
                <p class="desc-text">${data[currentTab].desc}</p>
                <div class="kelas-grid">
                    ${kelas.map((k, i) => `
                        <div class="kelas-card" onclick="selectKelas(${i})">
                            ${folderSVG()} <span>${k.name}</span>
                        </div>
                    `).join('')}
                </div>
            </div>`;
    } 
    // isi materi
    else if (selectedBab !== null) {
        const materi = data2[currentTab].kelas[selectedKelas].bab[selectedBab];
        panel.innerHTML = `
            <div class="detail-panel content-materi">
                <div class="detail-header">
                    <div class="back-btn" onclick="selectedBab = null; renderAll();">←</div>
                    <div class="detail-title">SD > ${data2[currentTab].kelas[selectedKelas].name} > ${materi.title}</div>
                </div>
                <div class="materi-body">
                    ${materi.content}
                </div>
            </div>`;
    }
    // daftar bab
    else {
        const k = data2[currentTab].kelas[selectedKelas];
        panel.innerHTML = `
            <div class="detail-panel">
                <div class="detail-header">
                    <div class="back-btn" onclick="goBack()">←</div>
                    <div class="detail-title">${k.name}</div>
                </div>
                <p class="desc-text">Pelajaran Matematika ${k.name} mencakup materi dasar untuk membangun kemampuan berhitung.</p>
                <div class="bab-list">
                    ${k.bab.map((b, j) => `
                        <div class="bab-item" onclick="selectBab(${j})">
                            <span class="file-icon">📁</span> ${b.title}
                        </div>
                    `).join('')}
                </div>
            </div>`;
    }
}

  function selectKelas(i) {
    selectedKelas = selectedKelas === i ? null : i;
    selectedBab = null;
    renderAll();
  }

  function selectBab(j) {
    selectedBab = j;
    renderAll();
  }

  function goBack() {
    selectedKelas = null;
    selectedBab = null;
    renderAll();
  }

  function switchTab(tab, el) {
    currentTab = tab;
    selectedKelas = null;
    selectedBab = null;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    document.getElementById('sectionLabel').textContent = tab;
    renderAll();
  }

  function renderAll() {
    renderSidebar();
    renderKelas();
    renderRight();
  }

  renderAll();
  