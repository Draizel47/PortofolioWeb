/**
 * Portfolio Interactive Script
 * Author: Bintang Jonika Putra Melayu
 * Stack: Vanilla JavaScript (ES6+)
 */

 document.addEventListener('DOMContentLoaded', () => {
  // ========================================================================
  // 1. DATA DETAIL PROYEK (Single Source of Truth untuk Modal)
  // ========================================================================
  const projectDetails = {
    echoes: {
      title: 'ECHOES OF VENGEANCE — DETAIL TEKNIS',
      role: 'Project Manager, Game Developer & Game Designer (MSIB Batch 6 Celerates)',
      overview:
        'Game indie 2D side-scrolling action/hack-and-slash yang dikembangkan secara kolaboratif menggunakan Unity Engine dan bahasa pemrograman C#, serta telah dipublikasikan di platform itch.io.',
      highlights: [
        'Mengimplementasikan sistem pergerakan karakter (movement, jumping, dan combat state) berbasis C#.',
        'Membangun efek kedalaman visual menggunakan teknik Parallax Scrolling pada latar belakang multi-layer.',
        'Merancang mekanik gameplay serta elemen interaktif lingkungan agar responsif terhadap input pemain.',
        'Memimpin koordinasi tugas tim sebagai Project Manager, melakukan debugging, dan iterasi desain hingga rilis.'
      ],
      techStack: ['Unity Engine', 'C#', '2D Physics', 'Parallax Scrolling', 'Git']
    },
    ar: {
      title: 'INDOOR AR NAVIGATION — DETAIL TEKNIS',
      role: 'Peneliti & Pengembang Utama (Skripsi S1 Teknik Informatika ITPLN)',
      overview:
        'Prototipe sistem navigasi dalam ruangan berbasis Android yang memanfaatkan teknologi Augmented Reality dan algoritma Simultaneous Localization and Mapping (SLAM) untuk memandu pengguna tanpa bergantung pada sinyal GPS.',
      highlights: [
        'Dibangun menggunakan Unity 2022.3 LTS, AR Foundation 5.2.0, ARCore Extensions, dan Google Cloud Anchors untuk penyimpanan rute serta relokalisasi spasial.',
        'Menguji perbandingan performa metode With SLAM dan Non-SLAM pada lintasan lurus (21 meter), belokan L, dan putaran U.',
        'Mengevaluasi akurasi navigasi menggunakan metrik Root Mean Square Error (RMSE) dan End Position Error (EPE).',
        'Hasil pengujian lintasan lurus 21 meter menunjukkan penurunan RMSE dari 15,87 meter (Non-SLAM) menjadi 0,15 meter (With SLAM), atau penurunan error sekitar 99,1%.'
      ],
      techStack: ['Unity 2022.3 LTS', 'C#', 'AR Foundation 5.2.0', 'ARCore', 'Google Cloud Anchors', 'SLAM']
    },
    ml: {
      title: 'MACHINE LEARNING MODELING — DETAIL TEKNIS',
      role: 'Pengembang Model & Analisis Data (Proyek Akademik)',
      overview:
        'Eksplorasi data dan implementasi tiga pendekatan algoritma pembelajaran mesin menggunakan Python untuk menyelesaikan studi kasus segmentasi, klasifikasi, dan prediksi numerik.',
      highlights: [
        'Pra-pemrosesan data (pembersihan data, seleksi fitur, dan normalisasi) menggunakan pustaka Pandas dan NumPy.',
        'K-Means Clustering: Mengelompokkan data tidak berlabel berdasarkan kemiripan karakteristik fitur.',
        'Decision Tree: Membangun model klasifikasi berbasis aturan keputusan yang mudah diinterpretasikan.',
        'Linear Regression: Memodelkan hubungan antarvariabel untuk melakukan estimasi dan prediksi nilai kontinu.'
      ],
      techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'Jupyter Notebook']
    }
  };

  // ========================================================================
  // 2. NAVIGASI MOBILE (HAMBURGER MENU)
  // ========================================================================
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  function closeMobileMenu() {
    if (!navMenu || !navToggle) return;
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Tutup menu otomatis saat link navigasi diklik
    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    // Tutup menu jika pengguna mengklik area di luar navbar
    document.addEventListener('click', (event) => {
      const isClickInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
      if (!isClickInsideNav && navMenu.classList.contains('active')) {
        closeMobileMenu();
      }
    });
  }

  // ========================================================================
  // 3. ACTIVE NAVIGATION HIGHLIGHT ON SCROLL (SCROLLSPY)
  // ========================================================================
  const sections = document.querySelectorAll('main section[id]');

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  // ========================================================================
  // 4. MODAL DETAIL TEKNIS PROYEK
  // ========================================================================
  const modal = document.getElementById('project-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close');
  const detailButtons = document.querySelectorAll('.btn-detail');

  function openProjectModal(projectKey) {
    const data = projectDetails[projectKey];
    if (!data || !modal) return;

    modalTitle.textContent = data.title;

    const highlightsHTML = data.highlights.map((item) => `<li>${item}</li>`).join('');
    const tagsHTML = data.techStack.map((tech) => `<li class="tag">${tech}</li>`).join('');

    modalBody.innerHTML = `
      <p><strong>Peran:</strong> ${data.role}</p>
      <p>${data.overview}</p>
      <p><strong>Poin Implementasi &amp; Hasil:</strong></p>
      <ul>${highlightsHTML}</ul>
      <p><strong>Teknologi yang Digunakan:</strong></p>
      <ul class="tag-list">${tagsHTML}</ul>
    `;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  detailButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const projectKey = button.getAttribute('data-project');
      openProjectModal(projectKey);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  // Dukungan tombol Escape untuk menutup modal atau menu mobile
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modal && modal.classList.contains('active')) {
        closeProjectModal();
      }
      if (navMenu && navMenu.classList.contains('active')) {
        closeMobileMenu();
      }
    }
  });

  // ========================================================================
  // 5. SALIN EMAIL SEKALI KLIK (CLIPBOARD API + FALLBACK)
  // ========================================================================
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const emailTextEl = document.getElementById('email-text');
  const copyFeedbackEl = document.getElementById('copy-feedback');

  function showCopySuccess() {
    copyFeedbackEl.textContent = 'Alamat email berhasil disalin ke clipboard!';
    copyEmailBtn.textContent = 'TERSALIN ✓';

    setTimeout(() => {
      copyFeedbackEl.textContent = '';
      copyEmailBtn.textContent = 'SALIN EMAIL';
    }, 2500);
  }

  if (copyEmailBtn && emailTextEl && copyFeedbackEl) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = emailTextEl.textContent.trim();

      try {
        await navigator.clipboard.writeText(email);
        showCopySuccess();
      } catch (err) {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        showCopySuccess();
      }
    });
  }
});