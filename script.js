/* ================================================================
   MPK SMK SMTI PADANG — script.js
   Berisi: Navigasi · SPA Router · Countdown · Profil Tabs
           Google Form · Scroll Reveal · Animasi Counter
   ================================================================ */

'use strict';

/* ────────────────────────────────────────────────
   ★ KONFIGURASI — DIBACA DARI config.js (window.SITE_CONFIG)
   Edit isi link / foto / data di file `config.js`.
   ──────────────────────────────────────────────── */
var CFG = (typeof window !== 'undefined' && window.SITE_CONFIG) ? window.SITE_CONFIG : {};

/** Link embed Google Form (viewform?embedded=true) */
var GFORM = (CFG.gform) || { caketos:'', cawaketos:'', osis:'' };

/** Link unduh formulir (Google Drive, Dropbox, dsb.) */
var UNDUH = (CFG.unduh) || { caketos:'', cawaketos:'' };
/** Link dokumen Google Docs/Drive yang akan ditampilkan preview-nya */
var DOKUMEN = (CFG.dokumen) || { caketos:'', cawaketos:'' };

/** Tanggal target hari pemilihan (format ISO) */
var TARGET_PEMILIHAN = CFG.targetPemilihan || '2025-10-01T08:00:00';

/* ────────────────────────────────────────────────
   NAVIGASI — TOGGLE DRAWER
   ──────────────────────────────────────────────── */
function toggleNav() {
  var drawer  = document.querySelector('.nav-drawer');
  var overlay = document.querySelector('.nav-overlay');
  if (!drawer) return;
  var open = drawer.classList.toggle('aktif');
  overlay.classList.toggle('aktif', open);
  document.body.style.overflow = open ? 'hidden' : '';
}

/* Tutup drawer saat link di-klik */
function initDrawerClose() {
  document.querySelectorAll('.nav-drawer a').forEach(function(a) {
    a.addEventListener('click', function() {
      var drawer  = document.querySelector('.nav-drawer');
      var overlay = document.querySelector('.nav-overlay');
      if (drawer)  drawer.classList.remove('aktif');
      if (overlay) overlay.classList.remove('aktif');
      document.body.style.overflow = '';
    });
  });
}

/* ────────────────────────────────────────────────
   SPA ROUTER — GANTI HALAMAN TANPA RELOAD
   ──────────────────────────────────────────────── */
var HALAMAN = ['beranda','tentang','struktur','pemiltos','rekrutmen','profil','keseruan','form-osis'];

function navigateTo(id, pushState) {
  var panel = document.getElementById('page-' + id);
  if (!panel) return;

  /* Sembunyikan semua */
  HALAMAN.forEach(function(h) {
    var el = document.getElementById('page-' + h);
    if (el) el.classList.remove('aktif');
  });

  /* Tampilkan target */
  panel.classList.add('aktif');

  /* URL hash */
  if (pushState !== false) history.pushState({ page: id }, '', '#' + id);

  /* Scroll ke atas */
  window.scrollTo({ top: 0, behavior: 'smooth' });

  /* Update link aktif */
  document.querySelectorAll('[data-page]').forEach(function(el) {
    el.classList.toggle('aktif', el.getAttribute('data-page') === id);
  });

  /* Inisialisasi fitur halaman */
  setTimeout(initReveal, 80);
  if (id === 'beranda')  { initCountdown('beranda'); initCounter(); }
  if (id === 'pemiltos') { initCountdown('pemiltos'); initGform(); }
  if (id === 'profil')   { if (!_bpInited) { initBpTabs(); _bpInited = true; } }
  if (id === 'form-osis'){ initGformOsis(); }
}
var _bpInited = false;

/* Tombol back/forward */
window.addEventListener('popstate', function(e) {
  navigateTo(e.state && e.state.page ? e.state.page : 'beranda', false);
});

/* ────────────────────────────────────────────────
   COUNTDOWN TIMER
   ──────────────────────────────────────────────── */
var _cdIntervals = {};

function initCountdown(scope) {
  var target = new Date(TARGET_PEMILIHAN);

  function tick() {
    var diff = target - new Date();
    if (diff <= 0) {
      clearInterval(_cdIntervals[scope]);
      ['hari','jam','menit','detik'].forEach(function(k) {
        var el = document.getElementById('cd-' + scope + '-' + k);
        if (el) el.textContent = '00';
      });
      return;
    }
    var d = Math.floor(diff / 86400000);
    var h = Math.floor((diff % 86400000) / 3600000);
    var m = Math.floor((diff % 3600000)  / 60000);
    var s = Math.floor((diff % 60000)    / 1000);
    function pad(n) { return String(n).padStart(2,'0'); }
    var el = function(k){ return document.getElementById('cd-' + scope + '-' + k); };
    if (el('hari'))   el('hari').textContent   = pad(d);
    if (el('jam'))    el('jam').textContent    = pad(h);
    if (el('menit'))  el('menit').textContent  = pad(m);
    if (el('detik'))  el('detik').textContent  = pad(s);
  }

  clearInterval(_cdIntervals[scope]);
  tick();
  _cdIntervals[scope] = setInterval(tick, 1000);
}

/* ────────────────────────────────────────────────
   ANIMASI COUNTER (stat numbers)
   ──────────────────────────────────────────────── */
function initCounter() {
  document.querySelectorAll('[data-count]').forEach(function(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    var dur = 1600, steps = 60, inc = target / steps, cur = 0;
    var sfx = el.getAttribute('data-suffix') || '';
    var t = setInterval(function() {
      cur += inc;
      if (cur >= target) { cur = target; clearInterval(t); }
      el.textContent = Math.floor(cur) + sfx;
    }, dur / steps);
  });
}

/* ────────────────────────────────────────────────
   PROFIL — TAB ANGKATAN (BP)
   ──────────────────────────────────────────────── */
function initBpTabs() {
  /* Default tab dari URL hash atau bp23 */
  var hash = window.location.hash.replace('#','');
  var def  = /^bp\d+$/.test(hash) ? hash : 'bp23';
  gantiTab(def);
}

function gantiTab(bp, e) {
  if (e) e.preventDefault();
  document.querySelectorAll('.bp-panel').forEach(function(p) { p.classList.remove('aktif'); });
  document.querySelectorAll('.bp-tab').forEach(function(t) { t.classList.remove('aktif'); });
  var panel = document.getElementById(bp);
  var tab   = document.querySelector('.bp-tab[data-bp="' + bp + '"]');
  if (panel) panel.classList.add('aktif');
  if (tab)   tab.classList.add('aktif');
  setTimeout(initReveal, 80);
}

/* ────────────────────────────────────────────────
   PEMILTOS — GOOGLE FORM EMBED & UNDUH
   ──────────────────────────────────────────────── */
function initGform() {
  _renderGform('caketos');
  _renderGform('cawaketos');

  /* Default tab */
  bukaFormulir('caketos');
}

/**
 * Konversi link share Google Docs/Drive menjadi URL preview yang
 * BOLEH di-embed dalam iframe. Mendukung:
 *   - https://docs.google.com/document/d/ID/edit       → /preview
 *   - https://docs.google.com/presentation/d/ID/edit   → /preview
 *   - https://docs.google.com/spreadsheets/d/ID/edit   → /preview
 *   - https://drive.google.com/file/d/ID/view          → /preview
 *   - https://drive.google.com/open?id=ID              → /file/d/ID/preview
 * URL lain dikembalikan apa adanya.
 */
function _toGooglePreview(url) {
  if (!url) return '';
  url = url.trim();
  // drive.google.com/open?id=ID
  var m = url.match(/drive\.google\.com\/open\?id=([\w-]+)/);
  if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
  // drive.google.com/file/d/ID/...
  m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (m) return 'https://drive.google.com/file/d/' + m[1] + '/preview';
  // docs.google.com/{document|presentation|spreadsheets}/d/ID/...
  m = url.match(/docs\.google\.com\/(document|presentation|spreadsheets)\/d\/([\w-]+)/);
  if (m) return 'https://docs.google.com/' + m[1] + '/d/' + m[2] + '/preview';
  return url;
}

function _renderGform(jenis) {
  var wrap = document.getElementById('gform-wrap-' + jenis);
  if (!wrap) return;

  var link    = (GFORM[jenis] || '').trim();
  var dokLink = (DOKUMEN[jenis] || '').trim();
  var label   = jenis === 'caketos' ? 'Calon Ketua OSIS' : 'Calon Wakil Ketua OSIS';
  var warna   = jenis === 'caketos' ? 'biru' : 'merah';
  var emoji   = jenis === 'caketos' ? '🔵' : '🔴';

  /* Link form bersih (tanpa parameter embed) untuk dibuka di tab baru */
  var openLink = link.replace('?embedded=true', '').replace('&embedded=true', '');

  /* Update tombol "Buka di Tab Baru" di bawah panel → arahkan ke DOKUMEN */
  var btn = document.getElementById('btn-buka-' + jenis);
  if (btn) btn.href = dokLink || openLink || '#';

  /* ── Tampilkan HANYA preview dokumen (tanpa card Google Form lagi) ── */
  if (dokLink) {
    var previewUrl = _toGooglePreview(dokLink);
    wrap.innerHTML =
      '<div class="gform-doc">' +
        '<div class="gform-doc-head">' +
          '<span>📄 Preview Dokumen Formulir ' + label + '</span>' +
          '<a href="' + dokLink + '" target="_blank" rel="noopener" class="gform-doc-open">↗ Buka di tab baru</a>' +
        '</div>' +
        '<iframe src="' + previewUrl + '" loading="lazy" allowfullscreen ' +
          'title="Dokumen ' + label + '"></iframe>' +
      '</div>';
    return;
  }

  /* Belum ada dokumen → placeholder */
  wrap.innerHTML =
    '<div class="form-placeholder">' +
      '<div class="ph-icon">📋</div>' +
      '<h4>Formulir ' + label + '</h4>' +
      '<p>Link dokumen belum diisi. Admin: isi <code>SITE_CONFIG.dokumen.' + jenis + '</code> ' +
        'di <strong>config.js</strong> dengan link Google Docs/Drive formulir.</p>' +
    '</div>';
}

function bukaFormulir(jenis) {
  document.querySelectorAll('.form-panel').forEach(function(p) { p.classList.remove('aktif'); });
  document.querySelectorAll('.formulir-tab').forEach(function(t) { t.classList.remove('aktif'); });
  var panel = document.getElementById('form-panel-' + jenis);
  var tab   = document.getElementById('ftab-' + jenis);
  if (panel) panel.classList.add('aktif');
  if (tab)   tab.classList.add('aktif', jenis);
  /* Scroll ke section formulir */
  var sec = document.getElementById('formulir-section');
  if (sec) setTimeout(function(){ sec.scrollIntoView({ behavior:'smooth', block:'start' }); }, 80);
}

/* Tombol "DAFTAR SEKARANG" pada kartu Caketos/Cawaketos
   → langsung buka Google Form di tab baru. Jika belum dikonfigurasi,
     fallback ke buka panel embed (perilaku lama). */
function daftarSekarang(jenis) {
  var link = (GFORM[jenis] || '').trim();
  if (link) {
    window.open(link.replace('?embedded=true', ''), '_blank', 'noopener');
    return;
  }
  alert(
    'Link Google Form ' + (jenis === 'caketos' ? 'Calon Ketua OSIS' : 'Calon Wakil Ketua OSIS') + ' belum dikonfigurasi.\n\n' +
    'Admin: isi variabel SITE_CONFIG.gform.' + jenis + ' di config.js dengan link Google Form pendaftaran.'
  );
  /* Fallback: buka tab embed agar admin tetap bisa melihat formulir */
  bukaFormulir(jenis);
}

function unduhFormulir(jenis) {
  /* Prioritas: dokumen formulir → link unduh → google form */
  var dok = (DOKUMEN[jenis] || '').trim();
  if (dok) {
    window.open(dok, '_blank', 'noopener');
    return;
  }
  var link = (UNDUH[jenis] || '').trim();
  if (link) {
    window.open(link, '_blank', 'noopener');
    return;
  }
  var glink = (GFORM[jenis] || '').trim();
  if (glink) {
    window.open(glink.replace('?embedded=true',''), '_blank', 'noopener');
  } else {
    alert(
      'Link dokumen formulir belum dikonfigurasi.\n\n' +
      'Admin: isi SITE_CONFIG.dokumen.' + jenis + ' di config.js.'
    );
  }
}

/* ────────────────────────────────────────────────
   FORM OSIS — GOOGLE FORM EMBED
   ──────────────────────────────────────────────── */
function initGformOsis() {
  var wrap = document.getElementById('gform-osis-wrap');
  if (!wrap) return;
  var link = GFORM.osis;
  if (link && link.trim()) {
    wrap.innerHTML = '<iframe src="' + link + '" allowfullscreen loading="lazy" title="Form Laporan OSIS"></iframe>';
  } else {
    wrap.innerHTML =
      '<div class="form-placeholder" style="min-height:300px;">' +
        '<div class="ph-icon">📝</div>' +
        '<h4>Form Laporan OSIS</h4>' +
        '<p>Link Google Form belum diisi. Admin: isi variabel <code>GFORM.osis</code> di <strong>script.js</strong>.</p>' +
        '<a href="https://forms.google.com" target="_blank" class="btn-outline" style="margin-top:.5rem;display:inline-flex;">Buat Google Form →</a>' +
      '</div>';
  }
}

/* Fallback: form manual jika Google Form belum dikonfigurasi */
function kirimFormManual(e) {
  e.preventDefault();
  var form = document.getElementById('form-laporan-manual');
  var msg  = document.getElementById('form-success-msg');
  if (form) form.style.display = 'none';
  if (msg)  msg.style.display  = 'block';
}

/* ────────────────────────────────────────────────
   SCROLL REVEAL (IntersectionObserver)
   ──────────────────────────────────────────────── */
function initReveal() {
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal,.reveal-left,.reveal-scale,.stagger')
    .forEach(function(el) { obs.observe(el); });
}

/* ────────────────────────────────────────────────
   PROGRESS BAR (scroll indicator)
   ──────────────────────────────────────────────── */
function initProgressBar() {
  var bar = document.querySelector('.progress-bar');
  if (!bar) return;
  window.addEventListener('scroll', function() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

/* ────────────────────────────────────────────────
   LINK NAVIGASI — tandai aktif berdasarkan data-page
   ──────────────────────────────────────────────── */
function initNavLinks() {
  document.querySelectorAll('[data-page]').forEach(function(el) {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      navigateTo(el.getAttribute('data-page'));
    });
  });
}

/* ────────────────────────────────────────────────
   INIT — jalankan saat DOM siap
   ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {
  /* ★ Render konten dinamis dari config.js DULU agar elemen tersedia */
  applyConfigToHTML();
  renderStrukturFromConfig();
  renderProfilFromConfig();
  renderKeseruanFromConfig();
  renderRekrutmenFromConfig();

  initDrawerClose();
  initNavLinks();
  initProgressBar();
  initReveal();

  /* Tentukan halaman awal dari hash URL */
  var hash  = window.location.hash.replace('#', '');
  var start = HALAMAN.indexOf(hash) !== -1 ? hash : 'beranda';
  navigateTo(start, false);

  /* Smooth scroll untuk anchor dalam halaman */
  document.addEventListener('click', function(e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    /* Jangan handle kalau itu nama halaman */
    if (HALAMAN.indexOf(id) !== -1) return;
    var el = document.getElementById(id);
    if (el) { e.preventDefault(); el.scrollIntoView({ behavior:'smooth', block:'start' }); }
  });
});

/* ================================================================
   ★ RENDER DARI config.js
   Fungsi-fungsi di bawah ini membuat konten HTML secara otomatis
   dari `window.SITE_CONFIG`. Tidak perlu mengubah index.html lagi.
   ================================================================ */

/** Escape HTML aman untuk teks yang dimasukkan ke template. */
function _esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

/** Ambil nilai bersarang dari objek via path "a.b.c". */
function _getCfgPath(path) {
  if (!path) return '';
  var parts = String(path).split('.');
  var cur = CFG;
  for (var i=0; i<parts.length; i++) {
    if (cur == null) return '';
    cur = cur[parts[i]];
  }
  return cur == null ? '' : cur;
}

/**
 * Sapu DOM untuk atribut data-cfg* dan isi nilainya dari SITE_CONFIG.
 *   data-cfg="path"        → set textContent
 *   data-cfg-src="path"    → set atribut src
 *   data-cfg-alt="path"    → set atribut alt
 *   data-cfg-href="path"   → set atribut href
 */
function applyConfigToHTML() {
  if (!CFG || !Object.keys(CFG).length) return;

  document.querySelectorAll('[data-cfg]').forEach(function(el){
    var v = _getCfgPath(el.getAttribute('data-cfg'));
    if (v !== '') el.textContent = v;
  });
  document.querySelectorAll('[data-cfg-src]').forEach(function(el){
    var v = _getCfgPath(el.getAttribute('data-cfg-src'));
    if (v) el.setAttribute('src', v);
  });
  document.querySelectorAll('[data-cfg-alt]').forEach(function(el){
    var v = _getCfgPath(el.getAttribute('data-cfg-alt'));
    if (v) el.setAttribute('alt', v);
  });
  document.querySelectorAll('[data-cfg-href]').forEach(function(el){
    var v = _getCfgPath(el.getAttribute('data-cfg-href'));
    if (v) el.setAttribute('href', v);
  });
}

/* ─────────── STRUKTUR ORGANISASI ─────────── */
function renderStrukturFromConfig() {
  var data = CFG.struktur || {};
  var wrap = document.getElementById('struktur-container');
  if (!wrap || !Object.keys(data).length) return;

  var inti = (data.pengurusInti || []).map(function(p){
    var ini = (p.nama || '?').charAt(0).toUpperCase();
    var img = p.foto
      ? '<img src="' + _esc(p.foto) + '" alt="' + _esc(p.nama) + '" loading="lazy">'
      : _esc(ini);
    return '<div class="inti-card' + (p.utama ? ' ketua' : '') + '">' +
             '<div class="jabatan-badge">' + _esc(p.jabatan || '') + '</div>' +
             '<div class="inti-avatar">' + img + '</div>' +
             '<div class="nama">' + _esc(p.nama || '') + '</div>' +
             '<div class="kelas">' + _esc(p.kelas || '') + '</div>' +
           '</div>';
  }).join('');

  var seksi = (data.seksi || []).map(function(s){
    var anggota = (s.anggota || []).map(function(a){
      var ini = (a.nama || '?').charAt(0).toUpperCase();
      var img = a.foto
        ? '<img src="' + _esc(a.foto) + '" alt="' + _esc(a.nama) + '" loading="lazy">'
        : _esc(ini);
      return '<div class="anggota-card">' +
               '<div class="anggota-avatar">' + img + '</div>' +
               '<div class="peran">' + _esc(a.peran || 'Anggota') + '</div>' +
               '<div class="nama">' + _esc(a.nama || '') + '</div>' +
               '<div class="kelas">' + _esc(a.kelas || '') + '</div>' +
             '</div>';
    }).join('');
    return '<div class="seksi-block reveal">' +
             '<div class="seksi-header"><h3>' + _esc(s.nama || '') + '</h3><p>' + _esc(s.deskripsi || '') + '</p></div>' +
             '<div class="seksi-anggota stagger">' + anggota + '</div>' +
           '</div>';
  }).join('');

  wrap.innerHTML =
    '<div class="periode-badge reveal">' + _esc(data.periode || '') + '</div>' +
    '<span class="section-tag reveal">Pengurus Inti</span>' +
    '<h2 class="section-judul reveal">' + _esc(data.judul || 'Susunan Pengurus Inti') + '</h2>' +
    '<p class="reveal" style="font-size:13px;color:var(--teks-abu);margin-bottom:1.5rem;"></code>.</p>' +
    '<div class="inti-grid stagger">' + inti + '</div>' + seksi;
}

/* ─────────── PROFIL ANGGOTA (BP 20–BP 25) ─────────── */
function renderProfilFromConfig() {
  var list = (CFG.profil) || [];
  var tabsWrap   = document.getElementById('bp-tabs-container');
  var panelsWrap = document.getElementById('bp-panels-container');
  if (!list.length || (!tabsWrap && !panelsWrap)) return;

  /* Tab */
  if (tabsWrap) {
    tabsWrap.innerHTML = list.map(function(g){
      return '<a class="bp-tab" data-bp="' + _esc(g.id) +
             '" onclick="gantiTab(\'' + _esc(g.id) + '\',event)">' +
             _esc(g.label || g.id.toUpperCase()) + '</a>';
    }).join('');
  }

  /* Panels */
  if (panelsWrap) {
    panelsWrap.innerHTML = list.map(function(g){
      var k = g.ketua || {};
      var firstChar = (k.nama || '?').charAt(0).toUpperCase();
      var anggotaHtml = (g.anggota || []).map(function(a){
        var ini = (a.nama || '?').charAt(0).toUpperCase();
        var jab = a.jabatan || 'Anggota';
        var imgHtml = a.foto
          ? '<img src="' + _esc(a.foto) + '" alt="' + _esc(a.nama) +
            '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">'
          : '';
        return '<div class="anggota-card-p" data-label="' + _esc(a.nama || '') + '">' +
                 '<div class="anggota-foto-wrap" data-init="' + _esc(ini) + '">' + imgHtml + '</div>' +
                 '<div class="anggota-info">' +
                   '<div class="jabatan">' + _esc(jab) + '</div>' +
                   '<div class="nama">' + _esc(a.nama) + '</div>' +
                   '<div class="kelas">' + _esc(g.label || '') + '</div>' +
                 '</div>' +
               '</div>';
      }).join('');

      var ketuaImg = k.foto
        ? '<img src="' + _esc(k.foto) + '" alt="' + _esc(k.nama) +
          '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">'
        : _esc(firstChar);

      return '<div class="bp-panel" id="' + _esc(g.id) + '">' +
               '<div class="group-banner reveal" data-bp="' + _esc((g.id||'').toUpperCase()) + '">' +
                 '<div class="tahun">' + _esc(g.tahun || '') + '</div>' +
                 '<h2>' + _esc(g.judul || '') + '</h2>' +
                 '<p>' + _esc(g.deskripsi || '') + '</p>' +
               '</div>' +
               '<div class="ketua-featured reveal">' +
                 '<div class="ketua-avatar">' + ketuaImg + '</div>' +
                 '<div>' +
                   '<div class="jabatan">⭐ Ketua MPK ' + _esc(g.label || '') + '</div>' +
                   '<h3>' + _esc(k.nama || '') + '</h3>' +
                   '<p>' + _esc(k.deskripsi || '') + '</p>' +
                 '</div>' +
               '</div>' +
               '<div class="anggota-grid stagger">' + anggotaHtml + '</div>' +
             '</div>';
    }).join('');
  }
}

/* ─────────── KESERUAN MPK (galeri kegiatan) ─────────── */
function renderKeseruanFromConfig() {
  var list = (CFG.keseruan) || [];
  var wrap = document.getElementById('keseruan-container');
  if (!wrap || !list.length) return;

  wrap.innerHTML = list.map(function(blok){
    var v = blok.variant || 'v1';
    var fotoHtml = (blok.foto || []).map(function(f){
      var imgHtml = f.src
        ? '<img src="' + _esc(f.src) + '" alt="' + _esc(f.label || blok.judul) +
          '" loading="lazy" style="width:100%;height:100%;object-fit:cover;display:block;">'
        : '';
      return '<div class="foto-card ' + _esc(v) + '" data-num="📸" data-label="' +
             _esc(f.label || '') + '">' + imgHtml + '</div>';
    }).join('');

    return '<div class="kegiatan-block reveal">' +
             '<div class="kegiatan-header">' +
               '<h3>' + _esc(blok.judul) + '</h3>' +
               '<span>' + _esc(blok.periode || '') + '</span>' +
             '</div>' +
             '<div class="foto-grid stagger">' + fotoHtml + '</div>' +
           '</div>';
  }).join('');

  /* Pasang ulang handler navigasi untuk anchor data-page yang baru dibuat */
  wrap.querySelectorAll('[data-page]').forEach(function(el){
    el.addEventListener('click', function(e){
      e.preventDefault();
      navigateTo(el.getAttribute('data-page'));
    });
  });
}

/* ─────────── OPEN REKRUTMEN MPK ─────────── */
function renderRekrutmenFromConfig() {
  var r = (CFG.rekrutmen) || {};
  var statusEl   = document.getElementById('rekrutmen-status-badge');
  var periodeEl  = document.getElementById('rekrutmen-periode');
  var angkatanEl = document.getElementById('rekrutmen-angkatan');
  var deadlineEl = document.getElementById('rekrutmen-deadline');
  var btn        = document.getElementById('rekrutmen-daftar-btn');
  var note       = document.getElementById('rekrutmen-cta-note');

  if (periodeEl  && r.periode)  periodeEl.textContent  = r.periode;
  if (angkatanEl && r.angkatan) angkatanEl.textContent = r.angkatan;
  if (deadlineEl && r.deadline) deadlineEl.textContent = r.deadline;

  var status = (r.status || 'open').toLowerCase();
  if (statusEl) {
    if (status === 'open')        { statusEl.textContent = 'OPEN';   statusEl.style.color = '#16a34a'; }
    else if (status === 'soon')   { statusEl.textContent = 'SEGERA'; statusEl.style.color = '#f59e0b'; }
    else                          { statusEl.textContent = 'CLOSED'; statusEl.style.color = '#dc2626'; }
  }

  if (btn) {
    var url = (r.gformUrl || '').trim();
    if (status !== 'open' || !url) {
      btn.removeAttribute('href');
      btn.style.opacity = '0.6';
      btn.style.pointerEvents = 'none';
      btn.textContent = status === 'open' ? '📨 Link Pendaftaran Belum Tersedia' : '🚫 Pendaftaran Ditutup';
      if (note) {
        note.textContent = status === 'open'
          ? 'Admin: isi link Google Form di config.js → SITE_CONFIG.rekrutmen.gformUrl.'
          : 'Periode pendaftaran sedang ditutup. Silakan pantau pengumuman berikutnya.';
      }
    } else {
      btn.setAttribute('href', url);
    }
  }
}
