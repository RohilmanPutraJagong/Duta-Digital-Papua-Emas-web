document.addEventListener("DOMContentLoaded", function() {
    
    // 1. EFEK NAVBAR PINTAR (Warna selaras dengan tema Tech Blue)
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 60) {
            navbar.style.backgroundColor = "#0B1121"; // Biru Slate sangat gelap saat scroll
            navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.15)";
            navbar.style.height = "70px"; 
        } else {
            navbar.style.backgroundColor = "#0F172A"; // Warna asli navbar (Obsidian Dark)
            navbar.style.boxShadow = "none";
            navbar.style.height = "80px";
        }
    });

    // ==============================================================
    // 2. SISTEM HALAMAN TERPISAH (SPA ROUTING) DENGAN ANIMASI SMOOTH
    // ==============================================================
    
    // Kita anggap header (Hero) dan semua <section> adalah halaman terpisah
    const pages = document.querySelectorAll('header.hero, section');
    const footer = document.querySelector('footer');

    // Sembunyikan semua halaman KECUALI Beranda (id="home") saat web pertama dibuka
    pages.forEach(page => {
        if (page.id !== 'home') {
            page.style.display = 'none';
        } else {
            page.classList.add('fade-in-page');
            page.dataset.active = 'true';
        }
    });

    // Tangkap semua klik pada link navigasi (yang berawalan '#')
    const allLinks = document.querySelectorAll('a[href^="#"]');

    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href').substring(1); // Ambil nama ID
            if (!targetId) return;

            // Jika tombol 'Kontak' diklik, cukup scroll halus ke Footer paling bawah
            if (targetId === 'kontak') {
                e.preventDefault();
                footer.scrollIntoView({ behavior: 'smooth' });
                return;
            }

            const targetElement = document.getElementById(targetId);

            // Cek apakah yang diklik adalah halaman yang valid
            if (targetElement && (targetElement.tagName === 'SECTION' || targetElement.tagName === 'HEADER')) {
                e.preventDefault(); // Mencegah web melompat kasar

                const currentActive = document.querySelector('[data-active="true"]');
                
                // Jika halaman yang diklik sama dengan yang sedang dibuka, abaikan
                if (currentActive && currentActive.id === targetId) return;

                if (currentActive) {
                    // A. Berikan efek Fade Out pada halaman lama
                    currentActive.classList.remove('fade-in-page');
                    currentActive.classList.add('fade-out-page');

                    // B. Tunggu 0.4 detik (400ms) sampai animasi Fade Out selesai
                    setTimeout(() => {
                        currentActive.style.display = 'none'; // Sembunyikan halaman lama
                        currentActive.classList.remove('fade-out-page');
                        currentActive.removeAttribute('data-active');

                        // C. Munculkan halaman baru dan beri efek Fade In
                        targetElement.style.display = ''; // Mengembalikan display bawaan
                        targetElement.classList.add('fade-in-page');
                        targetElement.dataset.active = 'true';

                        // D. Kembalikan layar ke paling atas dengan mulus
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }, 400); // Durasi 400ms sinkron dengan CSS
                }
            }
        });
    });

    console.log("Sistem Navigasi Smooth Halaman Terpisah Aktif!");
});

/* =========================================================
   FUNGSIONALITAS LOGIKA: NAVBAR DROPDOWN COLUMN SYSTEM
   ========================================================= */

// Fungsi untuk membuka dan menutup jendela menu dropdown
function toggleNavMenu() {
    const dropdown = document.getElementById("myNavDropdown");
    dropdown.classList.toggle("show-menu");
}

// Fungsi otomatis menutup dropdown setelah pengguna memilih salah satu halaman
function closeNavMenu() {
    const dropdown = document.getElementById("myNavDropdown");
    dropdown.classList.remove("show-menu");
}

// Menutup menu secara otomatis jika pengguna mengklik area di luar tombol menu
window.onclick = function(event) {
    if (!event.target.matches('.nav-dropdown-btn')) {
        const dropdowns = document.getElementsByClassName("nav-dropdown-content");
        for (let i = 0; i < dropdowns.length; i++) {
            const openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show-menu')) {
                openDropdown.classList.remove('show-menu');
            }
        }
    }
}