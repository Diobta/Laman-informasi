// ============================================================
//  SHARED COMPONENTS — navbar, footer, scroll-to-top
//  Dipanggil di setiap halaman via renderNav() & renderFooter()
// ============================================================

function getActivePage() {
  const p = location.pathname.split('/').pop() || 'index.html';
  return p;
}

function renderNav() {
  const active = getActivePage();
  const links = [
    { href: 'index.html',    label: 'Beranda'   },
    { href: 'profil.html',   label: 'Profil Desa' },
    { href: 'struktur.html', label: 'Struktur'  },
    { href: 'produk.html',   label: 'Produk & UMKM' },
    { href: 'berita.html',   label: 'Berita'    },
    { href: 'layanan.html',  label: 'Layanan'   },
  ];
  const navHTML = `
  <nav class="navbar">
    <div class="wrap nav-inner">
      <div class="nav-brand">
        <div class="nav-logo">${DATA.site.inisial}</div>
        <div class="nav-name">${DATA.site.singkat}<small>${DATA.site.sub}</small></div>
      </div>
      <div class="nav-links">
        ${links.map(l => `<a href="${l.href}" class="${active===l.href?'active':''}">${l.label}</a>`).join('')}
      </div>
      <button class="nav-burger" id="navBurger" aria-label="Menu">
        <i class="ti ti-menu-2"></i>
      </button>
    </div>
  </nav>
  <div class="nav-drawer" id="navDrawer">
    ${links.map(l => `<a href="${l.href}" class="${active===l.href?'active':''}">${l.label}</a>`).join('')}
  </div>`;
  document.body.insertAdjacentHTML('afterbegin', navHTML);

  document.getElementById('navBurger').addEventListener('click', () => {
    document.getElementById('navDrawer').classList.toggle('open');
  });
}

function renderFooter() {
  const s = DATA.site;
  const footerHTML = `
  <footer class="footer">
    <div class="footer-top">
      <div class="wrap">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="f-logo">
              <div class="circle">${s.inisial}</div>
              <div><strong>${s.singkat}</strong><span>Laman Informasi Desa</span></div>
            </div>
            <p>Gerbang informasi digital warga ${s.singkat}. Dikelola oleh Pemerintah Desa untuk transparansi dan pelayanan.</p>
          </div>
          <div>
            <h4>Jelajahi</h4>
            <ul>
              <li><a href="profil.html">Profil Desa</a></li>
              <li><a href="struktur.html">Struktur Organisasi</a></li>
              <li><a href="produk.html">Komoditas & Produk Desa</a></li>
              <li><a href="berita.html">Berita Desa</a></li>
            </ul>
          </div>
          <div>
            <h4>Layanan</h4>
            <ul>
              <li><a href="layanan.html#kependudukan">Kependudukan</a></li>
              <li><a href="layanan.html#pengumuman">Pengumuman</a></li>
              <li><a href="layanan.html#bansos">Bantuan Sosial</a></li>
              <li><a href="layanan.html">Semua Layanan</a></li>
            </ul>
          </div>
          <div>
            <h4>Kontak Desa</h4>
            <ul class="footer-contact">
              <li><i class="ti ti-map-pin"></i><span>${s.alamat}</span></li>
              <li><i class="ti ti-phone"></i><span>${s.telepon}</span></li>
              <li><i class="ti ti-mail"></i><span>${s.email}</span></li>
              <li><i class="ti ti-clock"></i><span>${s.jamKerja}</span></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="wrap">
        &copy; ${new Date().getFullYear()} ${s.singkat}. Semua hak dilindungi.
      </div>
    </div>
  </footer>
  <button class="scroll-top" id="scrollTop" aria-label="Ke atas">
    <i class="ti ti-chevron-up"></i>
  </button>`;
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  window.addEventListener('scroll', () => {
    document.getElementById('scrollTop').classList.toggle('show', window.scrollY > 380);
  });
  document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// badge helper
function badge(label) {
  const m = { Pengumuman:'b-pengumuman', Kegiatan:'b-kegiatan', Berita:'b-berita' };
  return `<span class="badge ${m[label]||'b-berita'}">${label}</span>`;
}

// format tanggal id
function fmtTgl(str) {
  if (!str) return '';
  return new Date(str).toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
}
