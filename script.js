/* --- FILE JAVASCRIPT UTAMA (script.js) --- */

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Mengatur tahun otomatis di bagian Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Fitur Deteksi Status Buka / Tutup Otomatis Berdasarkan Jam Operasional
    function checkOpenStatus() {
        const currentHour = new Date().getHours();
        const statusBox = document.getElementById('status-buka');
        
        if (!statusBox) return;

        // Tentukan jam buka dan jam tutup di sini (Format 24 Jam)
        const openTime = 8;   // Buka jam 08:00 Pagi
        const closeTime = 20; // Tutup jam 20:00 (8 Malam)

        if (currentHour >= openTime && currentHour < closeTime) {
            statusBox.innerHTML = "🟢 WE ARE OPEN!";
            statusBox.style.backgroundColor = "#10b981"; // Warna Hijau Sukses
        } else {
            statusBox.innerHTML = "🔴 CLOSED. SEE YOU TOMORROW!";
            statusBox.style.backgroundColor = "#5c0f1c"; // Warna Cokelat/Gelap sesuai tema
        }
    }

    // Jalankan pengecekan status saat halaman selesai dimuat
    checkOpenStatus();


    // 3. Sistem Scroll Halus (Smooth Scroll) untuk Navigasi Halaman
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Mencegah lompatan langsung instant bawaan browser jika link dimulai dengan '#'
            if (this.getAttribute('href').startsWith('#')) {
                event.preventDefault(); 
                
                const targetId = this.getAttribute('href').substring(1);
                const targetSection = document.getElementById(targetId);
                
                if (targetSection) {
                    // Menghitung tinggi navbar agar posisi scroll pas dan tidak tertutup navbar
                    const navHeight = document.querySelector('nav').offsetHeight;
                    const targetPosition = targetSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth' // Membuat transisi pergerakan menjadi halus
                    });
                }
            }
        });
    });

});