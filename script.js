// Navbar aktif & hamburger menu
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Tutup menu saat klik link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            // set active class
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    // Highlight active section saat scroll
    window.addEventListener('scroll', () => {
        let current = '';
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // FORM KONTAK HANDLER
    const contactForm = document.getElementById('contactForm');
    const feedbackDiv = document.getElementById('formFeedback');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('fullname').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            showFeedback('❌ Harap isi nama, email, dan pesan.', 'error');
            return;
        }
        if (!validateEmail(email)) {
            showFeedback('❌ Format email tidak valid.', 'error');
            return;
        }

        // Simulasi pengiriman sukses
        showFeedback('✅ Pesan berhasil dikirim! Tim kami akan menghubungi Anda segera.', 'success');
        contactForm.reset();
        setTimeout(() => {
            feedbackDiv.innerHTML = '';
        }, 5000);
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/;
        return re.test(email);
    }

    function showFeedback(msg, type) {
        feedbackDiv.innerHTML = `<div style="background:${type === 'success' ? '#dcfce7' : '#ffe6e6'}; color:${type === 'success' ? '#166534' : '#b91c1c'}; padding:12px; border-radius:40px;">${msg}</div>`;
    }
});

// INIT MAP LEAFLET (Koordinat Banjar, Jawa Barat - Referensi SMK)
document.addEventListener('DOMContentLoaded', function() {
    // Koordinat sekitar Banjar (lat: -7.371, lng: 108.532 adalah area Banjar, Jawa Barat)
    var map = L.map('map').setView([-7.371, 108.532], 15);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> & CartoDB',
        subdomains: 'abcd',
        maxZoom: 19
    }).addTo(map);
    // Marker SMKN 1 Banjar
    var marker = L.marker([-7.371, 108.532]).addTo(map)
        .bindPopup('<b>SMKN 1 Banjar</b><br>Jl. Raya Banjar No.123<br>Kota Banjar, Jawa Barat')
        .openPopup();
    // Optional: Adjust map view to fit marker
    map.setView([-7.371, 108.532], 16);
});