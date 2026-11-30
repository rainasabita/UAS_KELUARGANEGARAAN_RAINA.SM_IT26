/* =========================================================
   1. ANIMASI GESER KOTAK-KOTAK DI MY PROJECT
   ========================================================= */
const cards = document.querySelectorAll('.project-card');

cards.forEach((card, i) => {
    card.classList.add('slide');
    card.classList.add(i % 2 === 0 ? 'slide-left' : 'slide-right');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

cards.forEach((card) => observer.observe(card));


/* =========================================================
   2. HALAMAN CATATAN (satu file dengan index.html)
   Tombol "Buka Catatan" membuka index.html?halaman=catatan di tab baru.
   Di tab itu hanya bagian #halaman-catatan yang ditampilkan.
   ========================================================= */
if (new URLSearchParams(window.location.search).get('halaman') === 'catatan') {
    document.querySelectorAll('main > .container').forEach((box) => {
        box.hidden = box.id !== 'halaman-catatan';
    });
    document.title = 'Catatan';

    /* ---------------------------------------------------------
       Daftar Isi (tombol pertemuan) selalu menempel di atas layar.
       - Posisinya menyesuaikan tinggi header.
       - Saat tombol diklik, judul bab tidak tertutup header/daftar isi.
       - Tombol bab yang sedang dibaca ikut menyala.
       --------------------------------------------------------- */
    const root = document.documentElement;
    const header = document.querySelector('header');
    const daftarIsi = document.querySelector('.daftar-isi');
    const chips = daftarIsi.querySelectorAll('a');
    const bab = [...document.querySelectorAll('.pertemuan')];

    function hitungOffset() {
        const h = header.offsetHeight;
        root.style.setProperty('--header-h', h + 'px');
        root.style.setProperty('--scroll-offset', (h + daftarIsi.offsetHeight + 12) + 'px');
    }

    function tandaiBabAktif() {
        const batas = header.offsetHeight + daftarIsi.offsetHeight + 24;
        let aktif = bab[0];
        bab.forEach((b) => {
            if (b.getBoundingClientRect().top <= batas) aktif = b;
        });
        chips.forEach((c) => {
            c.classList.toggle('aktif', c.getAttribute('href') === '#' + aktif.id);
        });
    }

    let menunggu = false;
    window.addEventListener('scroll', () => {
        if (menunggu) return;
        menunggu = true;
        requestAnimationFrame(() => { tandaiBabAktif(); menunggu = false; });
    });
    window.addEventListener('resize', () => { hitungOffset(); tandaiBabAktif(); });
    window.addEventListener('load', () => { hitungOffset(); tandaiBabAktif(); });
    hitungOffset();
    tandaiBabAktif();
}