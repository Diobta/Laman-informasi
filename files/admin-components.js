// ============================================================
//  ADMIN SHARED COMPONENTS — sidebar, topbar, toast
// ============================================================

function adminActivePage() {
  return location.pathname.split('/').pop() || 'admin-dashboard.html';
}

function renderAdminShell(pageTitle) {
  const active = adminActivePage();
  const nav = [
    { group: 'Utama', items: [
      { href: 'admin-dashboard.html', icon: 'ti-layout-dashboard', label: 'Dashboard' }
    ]},
    { group: 'Konten', items: [
      { href: 'admin-kepala.html',  icon: 'ti-user-star', label: 'Kepala Dukuh' },
      { href: 'admin-konten.html',  icon: 'ti-file-text', label: 'Konten Halaman' },
      { href: 'admin-statistik.html', icon: 'ti-chart-bar', label: 'Statistik' },
      { href: 'admin-batas.html',   icon: 'ti-map', label: 'Batas Wilayah' },
    ]},
    { group: 'Data', items: [
      { href: 'admin-struktur.html', icon: 'ti-sitemap', label: 'Struktur Organisasi' },
      { href: 'admin-produk.html',   icon: 'ti-shopping-bag', label: 'Produk & UMKM' },
      { href: 'admin-berita.html',   icon: 'ti-news', label: 'Berita & Kegiatan' },
      { href: 'admin-layanan.html',  icon: 'ti-file-certificate', label: 'Layanan Desa' },
    ]},
    { group: 'Sistem', items: [
      { href: 'admin-pengaturan.html', icon: 'ti-settings', label: 'Pengaturan' },
    ]}
  ];

  const sidebarHTML = `
  <aside class="admin-sidebar" id="sidebar">
    <div class="sidebar-brand">
      <h2>Panel Admin</h2>
      <small>${DATA.site.singkat}</small>
    </div>
    <nav class="sidebar-nav">
      ${nav.map(g => `
        <div class="sidebar-section">${g.group}</div>
        ${g.items.map(i => `<a href="${i.href}" class="${active===i.href?'active':''}"><i class="ti ${i.icon}"></i> ${i.label}</a>`).join('')}
      `).join('')}
      <a href="index.html" target="_blank"><i class="ti ti-external-link"></i> Lihat Halaman</a>
    </nav>
  </aside>
  <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>`;

  const topbarHTML = `
  <div class="admin-topbar">
    <div style="display:flex;align-items:center;gap:.75rem;">
      <button class="sidebar-toggle" onclick="openSidebar()"><i class="ti ti-menu-2"></i></button>
      <h1>${pageTitle}</h1>
    </div>
    <a href="index.html" target="_blank" style="font-size:.82rem;color:var(--h2);font-weight:600;display:flex;align-items:center;gap:.3rem;">
      <i class="ti ti-external-link"></i> Lihat Website
    </a>
  </div>`;

  document.body.insertAdjacentHTML('afterbegin', sidebarHTML);
  const main = document.getElementById('adminMain');
  main.insertAdjacentHTML('afterbegin', topbarHTML);

  document.body.insertAdjacentHTML('beforeend', `<div class="toast" id="toast"><i class="ti ti-check"></i> <span id="toastMsg"></span></div>`);
}

function openSidebar() {
  document.getElementById('sidebar').classList.add('open');
  document.getElementById('sidebarOverlay').classList.add('open');
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2600);
}

function badge(label) {
  const m = { Pengumuman:'b-pengumuman', Kegiatan:'b-kegiatan', Berita:'b-berita' };
  return `<span class="badge ${m[label]||'b-berita'}">${label}</span>`;
}
function fmtTgl(str) {
  if (!str) return '';
  return new Date(str).toLocaleDateString('id-ID', { day:'numeric', month:'long', year:'numeric' });
}

// ── EXPORT DATA.JS ───────────────────────────────────────────
function exportData() {
  const content = `// DATA ${DATA.site.singkat.toUpperCase()}\n// Digenerate dari panel admin – ${new Date().toLocaleString('id-ID')}\n\nconst DATA = ${JSON.stringify(DATA, null, 2)};\n`;
  const blob = new Blob([content], { type: 'text/javascript' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = 'data.js';
  a.click();
  URL.revokeObjectURL(url);
  showToast('data.js berhasil diexport — ganti file lama dengan ini');
}
